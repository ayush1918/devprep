import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  FileText,
  FileUp,
  Save,
  Search,
  Trash2,
  UploadCloud
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  deleteStudyFile,
  listUserStudyFiles,
  saveStudyFile,
  updateStudyFile
} from '../../services/studyFilesDb';
import { extractTextFromPdf } from '../../services/pdfExtractor';
import Badge from '../../components/common/Badge';
import CodeBlock from '../../components/common/CodeBlock';
import { LoadingSpinner } from '../../components/common/LoadingState';
import { EmptyState } from '../../components/common/ErrorState';

const CODE_EXTENSIONS = new Set([
  'java', 'js', 'jsx', 'ts', 'tsx', 'sql', 'py', 'html', 'css', 'json', 'xml', 'yml', 'yaml'
]);
const DOC_EXTENSIONS = new Set(['md', 'txt', 'csv', 'log']);
const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB

const CATEGORY_OPTIONS = [
  'Core Java',
  'Advanced Java',
  'Spring Boot',
  'Databases & SQL',
  'Frontend / React',
  'DSA & Interview',
  'Personal Notes'
];

function getExtension(fileName = '') {
  const parts = fileName.toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

function classifyFile(file) {
  const ext = getExtension(file.name);
  if (file.type === 'application/pdf' || ext === 'pdf') {
    return { kind: 'pdf', ext: 'pdf' };
  }
  if (CODE_EXTENSIONS.has(ext)) {
    return { kind: 'code', ext };
  }
  if (DOC_EXTENSIONS.has(ext) || file.type.startsWith('text/')) {
    return { kind: ext === 'md' ? 'markdown' : 'text', ext: ext || 'txt' };
  }
  return null;
}

function formatFileSize(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderFormattedDoc(text, searchTerm) {
  const lines = String(text || '').split('\n');
  const query = searchTerm.trim().toLowerCase();

  return lines.map((line, index) => {
    const matches = query && line.toLowerCase().includes(query);
    const highlightStyle = matches
      ? { background: 'rgba(249, 115, 22, 0.16)', borderRadius: 4, padding: '2px 4px' }
      : undefined;

    if (line.startsWith('### ')) {
      return (
        <h3 key={index} style={{ fontSize: 15, marginTop: 14, marginBottom: 6, ...highlightStyle }}>
          {line.slice(4)}
        </h3>
      );
    }
    if (line.startsWith('## ')) {
      return (
        <h2 key={index} style={{ fontSize: 17, marginTop: 18, marginBottom: 8, ...highlightStyle }}>
          {line.slice(3)}
        </h2>
      );
    }
    if (line.startsWith('# ')) {
      return (
        <h1 key={index} style={{ fontSize: 20, marginTop: 18, marginBottom: 10, ...highlightStyle }}>
          {line.slice(2)}
        </h1>
      );
    }
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      return (
        <div
          key={index}
          style={{ paddingLeft: 14, marginBottom: 4, fontSize: 13.5, lineHeight: 1.65, ...highlightStyle }}
        >
          • {line.trim().slice(2)}
        </div>
      );
    }
    if (!line.trim()) {
      return <div key={index} style={{ height: 8 }} />;
    }
    return (
      <p
        key={index}
        style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 4, ...highlightStyle }}
      >
        {line}
      </p>
    );
  });
}

export default function StudyFilesPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const activeUserId = user?.id || 999;

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Core Java');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState('READER');
  const [docSearch, setDocSearch] = useState('');
  const [notesDraft, setNotesDraft] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    listUserStudyFiles(activeUserId)
      .then((items) => {
        if (!active) return;
        setFiles(items);
        if (items.length > 0) {
          setSelectedId((prev) => (prev && items.some((i) => i.id === prev) ? prev : items[0].id));
        }
      })
      .catch((err) => {
        if (!active) return;
        showToast({ title: 'Could not load study files', message: err.message, type: 'error' });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeUserId, showToast]);

  const selectedFile = useMemo(
    () => files.find((f) => f.id === selectedId) || null,
    [files, selectedId]
  );

  useEffect(() => {
    setNotesDraft(selectedFile?.notes || '');
    setDocSearch('');
    setViewMode('READER');
  }, [selectedFile?.id]);

  useEffect(() => {
    if (!selectedFile || selectedFile.kind !== 'pdf' || !selectedFile.blob) {
      setPdfUrl('');
      return undefined;
    }
    const objectUrl = URL.createObjectURL(selectedFile.blob);
    setPdfUrl(objectUrl);
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return files.filter((item) => {
      const matchesType =
        typeFilter === 'ALL' ||
        (typeFilter === 'PDF' && item.kind === 'pdf') ||
        (typeFilter === 'DOCS' && item.kind !== 'pdf') ||
        (typeFilter === 'COMPLETED' && item.status === 'COMPLETED');
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.fileName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [files, searchQuery, typeFilter]);

  const completedCount = useMemo(
    () => files.filter((f) => f.status === 'COMPLETED').length,
    [files]
  );

  const handleIncomingFiles = async (fileList) => {
    const picked = Array.from(fileList || []);
    if (picked.length === 0) return;

    setUploading(true);
    let addedCount = 0;
    let firstAddedId = null;

    try {
      for (const file of picked) {
        const meta = classifyFile(file);
        if (!meta) {
          showToast({
            title: `Unsupported file: ${file.name}`,
            message: 'Upload PDF, Markdown (.md), TXT, Java, SQL, JS, HTML, CSS, or JSON files.',
            type: 'error'
          });
          continue;
        }
        if (file.size > MAX_FILE_SIZE_BYTES) {
          showToast({
            title: `File too large: ${file.name}`,
            message: 'Please choose files smaller than 50 MB.',
            type: 'error'
          });
          continue;
        }

        const isPdf = meta.kind === 'pdf';
        let textContent = '';
        let pageCount = 0;

        if (isPdf) {
          try {
            const pdfResult = await extractTextFromPdf(file);
            textContent = pdfResult.text;
            pageCount = pdfResult.pageCount;
          } catch {
            textContent = '';
          }
        } else {
          textContent = await file.text();
        }

        const record = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          userId: Number(activeUserId),
          title: file.name.replace(/\.[^.]+$/, ''),
          fileName: file.name,
          mimeType: file.type || (isPdf ? 'application/pdf' : 'text/plain'),
          kind: meta.kind,
          ext: meta.ext,
          sizeBytes: file.size,
          pageCount,
          category: selectedCategory,
          blob: isPdf ? file : null,
          textContent,
          notes: '',
          status: 'READING',
          createdAt: new Date().toISOString()
        };

        await saveStudyFile(record);
        setFiles((prev) => [record, ...prev]);
        if (!firstAddedId) firstAddedId = record.id;
        addedCount += 1;
      }

      if (firstAddedId) {
        setSelectedId(firstAddedId);
      }
      if (addedCount > 0) {
        showToast({
          title: `${addedCount} study ${addedCount === 1 ? 'file' : 'files'} added`,
          message: 'Saved locally in your browser library.',
          type: 'success'
        });
      }
    } catch (err) {
      showToast({ title: 'Upload failed', message: err.message, type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleToggleStatus = async (file) => {
    const nextStatus = file.status === 'COMPLETED' ? 'READING' : 'COMPLETED';
    try {
      const updated = await updateStudyFile(file.id, { status: nextStatus });
      setFiles((prev) => prev.map((f) => (f.id === file.id ? updated : f)));
      showToast({
        title: nextStatus === 'COMPLETED' ? 'Marked as completed' : 'Marked as reading',
        message: file.title,
        type: 'success'
      });
    } catch (err) {
      showToast({ title: 'Update failed', message: err.message, type: 'error' });
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedFile) return;
    setSavingNotes(true);
    try {
      const updated = await updateStudyFile(selectedFile.id, { notes: notesDraft });
      setFiles((prev) => prev.map((f) => (f.id === selectedFile.id ? updated : f)));
      showToast({ title: 'Study notes saved', message: selectedFile.title, type: 'success' });
    } catch (err) {
      showToast({ title: 'Could not save notes', message: err.message, type: 'error' });
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDeleteFile = async (file) => {
    try {
      await deleteStudyFile(file.id);
      const remaining = files.filter((f) => f.id !== file.id);
      setFiles(remaining);
      if (selectedId === file.id) {
        setSelectedId(remaining[0]?.id || null);
      }
      showToast({ title: 'File removed', message: file.fileName, type: 'info' });
    } catch (err) {
      showToast({ title: 'Delete failed', message: err.message, type: 'error' });
    }
  };

  const handleDownloadSelected = () => {
    if (!selectedFile) return;
    if (selectedFile.kind === 'pdf' && pdfUrl) {
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = selectedFile.fileName;
      link.click();
      return;
    }
    const blob = new Blob([selectedFile.textContent || ''], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = selectedFile.fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <LoadingSpinner label="Loading your study files..." />;
  }

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <div className="flex" style={{ alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h1 className="page-title">My Study Files &amp; PDF Reader</h1>
            <span className="badge badge-accent mono">
              {completedCount}/{files.length} completed
            </span>
          </div>
          <p className="page-subtitle">
            Upload your own PDFs, Java code files, SQL scripts, or notes to read, take notes, and track completion inside DevPrep.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          <FileUp size={14} />
          {uploading ? 'Uploading...' : 'Upload PDF / File'}
        </button>
      </div>

      {/* Upload Dropzone */}
      <div
        className="panel"
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleIncomingFiles(e.dataTransfer.files);
        }}
        style={{
          padding: 16,
          marginBottom: 16,
          borderStyle: 'dashed',
          borderColor: dragActive ? 'var(--accent)' : 'var(--border-medium)',
          background: dragActive ? 'rgba(249, 115, 22, 0.08)' : 'var(--bg-surface)'
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.md,.java,.sql,.js,.jsx,.ts,.tsx,.html,.css,.json,.xml,.yml,.yaml,.csv"
          onChange={(e) => {
            handleIncomingFiles(e.target.files);
            e.target.value = '';
          }}
          style={{ display: 'none' }}
        />

        <div className="flex-between" style={{ gap: 14, flexWrap: 'wrap' }}>
          <div className="flex" style={{ alignItems: 'center', gap: 12 }}>
            <div
              className="flex-center"
              style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--accent)',
                flexShrink: 0
              }}
            >
              <UploadCloud size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>
                Drag &amp; drop PDF or study files here, or click Upload
              </div>
              <div className="text-muted" style={{ fontSize: 12 }}>
                Supports PDF up to 50 MB, plus .java, .sql, .md, .txt, .js, .html, .css — stored privately in your browser.
              </div>
            </div>
          </div>

          <div className="flex" style={{ alignItems: 'center', gap: 8 }}>
            <label className="text-muted" style={{ fontSize: 12 }} htmlFor="study-file-category">
              Topic:
            </label>
            <select
              id="study-file-category"
              className="form-select"
              style={{ width: 'auto', minWidth: 145, padding: '6px 10px', fontSize: 12.5 }}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              Browse Files
            </button>
          </div>
        </div>
      </div>

      {files.length === 0 ? (
        <EmptyState
          title="No study files uploaded yet"
          message="Upload a Java PDF, lecture notes, SQL sheet, or source file to read and manage it inside DevPrep."
          action={
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <FileUp size={14} /> Upload Your First File
            </button>
          }
        />
      ) : (
        <div className="study-files-grid">
          {/* Left Library List */}
          <aside className="panel" style={{ padding: 14 }}>
            <div style={{ position: 'relative', marginBottom: 10 }}>
              <Search
                size={14}
                style={{
                  position: 'absolute',
                  left: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: 30, fontSize: 12.5 }}
                placeholder="Search uploaded files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex gap-2" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
              {[
                { key: 'ALL', label: `All (${files.length})` },
                { key: 'PDF', label: 'PDF' },
                { key: 'DOCS', label: 'Code & Text' },
                { key: 'COMPLETED', label: 'Done' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`btn btn-sm ${typeFilter === tab.key ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ fontSize: 11.5, padding: '4px 8px' }}
                  onClick={() => setTypeFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filteredFiles.length === 0 ? (
              <p className="text-muted text-sm" style={{ padding: '12px 4px' }}>
                No uploaded files match your filter.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 600, overflowY: 'auto' }}>
                {filteredFiles.map((item) => {
                  const isActive = selectedFile?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedId(item.id);
                      }}
                      style={{
                        padding: '10px 11px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-subtle)'}`,
                        background: isActive ? 'var(--bg-elevated)' : 'var(--bg-app)',
                        cursor: 'pointer'
                      }}
                    >
                      <div className="flex-between" style={{ gap: 6, alignItems: 'flex-start' }}>
                        <div className="flex" style={{ alignItems: 'center', gap: 7, minWidth: 0 }}>
                          {item.kind === 'code' ? (
                            <FileCode2 size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                          ) : (
                            <FileText size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                          )}
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 600,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap'
                            }}
                            title={item.fileName}
                          >
                            {item.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: 24, height: 24, border: 'none' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteFile(item);
                          }}
                          title="Delete file"
                          aria-label={`Delete ${item.title}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="flex-between" style={{ marginTop: 6, gap: 6 }}>
                        <span className="mono text-muted" style={{ fontSize: 11 }}>
                          {item.ext.toUpperCase()} · {formatFileSize(item.sizeBytes)}
                        </span>
                        <Badge variant={item.status === 'COMPLETED' ? 'success' : 'neutral'}>
                          {item.status === 'COMPLETED' ? 'Done' : item.category}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </aside>

          {/* Right Reader Panel */}
          <section className="panel" style={{ padding: 18, minWidth: 0 }}>
            {selectedFile ? (
              <div>
                <div
                  className="flex-between"
                  style={{
                    paddingBottom: 12,
                    marginBottom: 14,
                    borderBottom: '1px solid var(--border-subtle)',
                    gap: 10,
                    flexWrap: 'wrap'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div className="flex" style={{ alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <h2 style={{ fontSize: 16 }}>{selectedFile.title}</h2>
                      <Badge>{selectedFile.category}</Badge>
                      <span className="mono text-muted" style={{ fontSize: 11.5 }}>
                        {selectedFile.ext.toUpperCase()} · {formatFileSize(selectedFile.sizeBytes)}
                        {selectedFile.pageCount ? ` · ${selectedFile.pageCount} pages` : ''}
                      </span>
                    </div>
                    <div className="mono text-muted" style={{ fontSize: 11.5, marginTop: 3 }}>
                      Uploaded {new Date(selectedFile.createdAt).toLocaleDateString()} · {selectedFile.fileName}
                    </div>
                  </div>

                  <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        selectedFile.status === 'COMPLETED' ? 'btn-secondary' : 'btn-primary'
                      }`}
                      onClick={() => handleToggleStatus(selectedFile)}
                    >
                      {selectedFile.status === 'COMPLETED' ? (
                        <CheckCircle2 size={14} color="var(--success)" />
                      ) : (
                        <Circle size={14} />
                      )}
                      {selectedFile.status === 'COMPLETED' ? 'Completed' : 'Mark as Completed'}
                    </button>

                    {selectedFile.kind === 'pdf' && pdfUrl && (
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <ExternalLink size={13} /> Open Tab
                      </a>
                    )}

                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleDownloadSelected}
                    >
                      <Download size={13} /> Download
                    </button>
                  </div>
                </div>

                {selectedFile.kind === 'pdf' && selectedFile.textContent && (
                  <div className="flex gap-2" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${viewMode === 'READER' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setViewMode('READER')}
                    >
                      <Eye size={14} /> PDF Viewer
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${viewMode === 'TEXT' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setViewMode('TEXT')}
                    >
                      <FileText size={14} /> Extracted Text
                    </button>
                  </div>
                )}

                {selectedFile.kind === 'pdf' ? (
                  viewMode === 'TEXT' && selectedFile.textContent ? (
                    <div>
                      <div style={{ marginBottom: 10 }}>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search text inside this PDF..."
                          value={docSearch}
                          onChange={(e) => setDocSearch(e.target.value)}
                        />
                      </div>
                      <div
                        style={{
                          padding: 16,
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-subtle)',
                          background: 'var(--bg-app)',
                          maxHeight: 540,
                          overflowY: 'auto'
                        }}
                      >
                        {renderFormattedDoc(selectedFile.textContent, docSearch)}
                      </div>
                    </div>
                  ) : pdfUrl ? (
                    <div
                      style={{
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden',
                        background: 'var(--bg-app)'
                      }}
                    >
                      <iframe
                        src={pdfUrl}
                        title={selectedFile.title}
                        style={{ width: '100%', height: 560, border: 'none', display: 'block' }}
                      />
                    </div>
                  ) : (
                    <p className="text-muted text-sm">Preparing PDF viewer...</p>
                  )
                ) : selectedFile.kind === 'code' ? (
                  <CodeBlock
                    code={selectedFile.textContent}
                    language={selectedFile.ext}
                    filename={selectedFile.fileName}
                  />
                ) : (
                  <div>
                    <div style={{ marginBottom: 10 }}>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Highlight / find text inside this document..."
                        value={docSearch}
                        onChange={(e) => setDocSearch(e.target.value)}
                      />
                    </div>
                    <div
                      style={{
                        padding: 16,
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-subtle)',
                        background: 'var(--bg-app)',
                        maxHeight: 520,
                        overflowY: 'auto'
                      }}
                    >
                      {renderFormattedDoc(selectedFile.textContent, docSearch)}
                    </div>
                  </div>
                )}

                {/* Personal Study Notes Panel */}
                <div
                  style={{
                    marginTop: 16,
                    padding: 14,
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-app)'
                  }}
                >
                  <div className="flex-between" style={{ marginBottom: 8 }}>
                    <label className="form-label" htmlFor="study-file-notes" style={{ marginBottom: 0 }}>
                      Personal Study Notes &amp; Key Takeaways
                    </label>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleSaveNotes}
                      disabled={savingNotes}
                    >
                      <Save size={13} /> {savingNotes ? 'Saving...' : 'Save Notes'}
                    </button>
                  </div>
                  <textarea
                    id="study-file-notes"
                    className="form-textarea"
                    rows={3}
                    placeholder="Write summary points, interview questions, or formulas from this file..."
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                  />
                </div>
              </div>
            ) : (
              <p className="text-muted text-sm">Select a study file from the left library to start reading.</p>
            )}
          </section>
        </div>
      )}

      <style>{`
        .study-files-grid {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 16px;
          align-items: start;
        }
        @media (max-width: 960px) {
          .study-files-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
