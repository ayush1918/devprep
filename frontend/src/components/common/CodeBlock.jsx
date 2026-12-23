import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';

const KEYWORDS = new Set([
  'public', 'private', 'protected', 'class', 'interface', 'record', 'extends', 'implements',
  'static', 'final', 'void', 'return', 'new', 'if', 'else', 'try', 'catch', 'throw', 'throws',
  'import', 'package', 'default', 'true', 'false', 'null', 'const', 'let', 'var', 'function',
  'async', 'await', 'export', 'from', 'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'INNER',
  'ON', 'GROUP', 'BY', 'HAVING', 'ORDER', 'DESC', 'CREATE', 'INDEX', 'OVER', 'AS', 'AND', 'OR'
]);

const TYPES = new Set([
  'String', 'int', 'long', 'double', 'boolean', 'Object', 'List', 'Map', 'HashMap', 'Stream',
  'Course', 'User', 'Lesson', 'Connection', 'PreparedStatement', 'ResultSet', 'SQLException',
  'ExecutorService', 'CompletableFuture', 'HttpServlet', 'HttpServletRequest', 'HttpServletResponse',
  'ResponseEntity', 'SecurityFilterChain', 'HttpSecurity', 'SessionCreationPolicy', 'Page', 'Pageable',
  'ProceedingJoinPoint', 'TypedQuery', 'Session', 'Transaction', 'Executors', 'System', 'Promise'
]);

function highlightLine(line) {
  const tokenRegex =
    /(\/\/.*$|--.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?L?\b|\b[A-Za-z_]\w*\b)/g;

  const parts = [];
  let lastIdx = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(line.slice(lastIdx, match.index));
    }
    const tok = match[0];
    let cls = null;

    if (tok.startsWith('//') || tok.startsWith('--')) {
      cls = 'tok-cmt';
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      cls = 'tok-str';
    } else if (tok.startsWith('@')) {
      cls = 'tok-ann';
    } else if (/^\d/.test(tok)) {
      cls = 'tok-num';
    } else if (KEYWORDS.has(tok)) {
      cls = 'tok-kw';
    } else if (TYPES.has(tok)) {
      cls = 'tok-type';
    }

    if (cls) {
      parts.push(
        <span key={`${match.index}-${tok}`} className={cls}>
          {tok}
        </span>
      );
    } else {
      parts.push(tok);
    }
    lastIdx = tokenRegex.lastIndex;
  }

  if (lastIdx < line.length) {
    parts.push(line.slice(lastIdx));
  }
  return parts.length > 0 ? parts : ' ';
}

export default function CodeBlock({ code, language = 'java', filename }) {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => (code ? code.split('\n') : []), [code]);
  if (!code) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="code-block-wrap">
      <div className="code-block-header">
        <span>{filename ? `${filename} · ${language.toLowerCase()}` : language.toLowerCase()}</span>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          style={{ padding: '2px 8px', fontSize: 11.5 }}
          onClick={handleCopy}
        >
          {copied ? <Check size={12} color="var(--success)" /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="code-block-pre">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 14 }}>
              <span
                style={{
                  userSelect: 'none',
                  color: 'var(--text-dim)',
                  minWidth: 22,
                  textAlign: 'right',
                  fontSize: 11.5
                }}
              >
                {idx + 1}
              </span>
              <span style={{ flex: 1 }}>{highlightLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
