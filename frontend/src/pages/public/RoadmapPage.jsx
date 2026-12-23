import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  GitBranch,
  GitMerge,
  Globe,
  HelpCircle,
  Layers,
  Layout,
  Lock,
  MessageSquareCode,
  Network,
  Plug,
  Search,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
  Zap
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import { JAVA_FULLSTACK_ROADMAP_STAGES, ROADMAP_PHASES } from '../../data/roadmapData';

const STAGE_ICONS = {
  terminal: Terminal,
  code: Code2,
  cpu: Cpu,
  gitbranch: GitBranch,
  database: Database,
  layout: Layout,
  sparkles: Sparkles,
  atom: Code2,
  plug: Plug,
  layers: Layers,
  workflow: Workflow,
  zap: Zap,
  globe: Globe,
  shield: Shield,
  network: Network,
  gitmerge: GitMerge,
  cloud: Cloud,
  folder: FolderGit2,
  briefcase: Briefcase
};

function getPrimaryTargetRoute(stage, stageLessons, completedIds, isAuthenticated) {
  if (!isAuthenticated) return '/login';
  const nextIncomplete = stageLessons.find((l) => !completedIds.has(l.id));
  if (nextIncomplete && stage.linkedCourseIds.length > 0) {
    const courseId = stage.linkedCourseIds[0];
    return `/student/courses/${courseId}/lessons/${nextIncomplete.id}`;
  }
  if (stage.linkedCourseIds.length > 0) {
    return `/student/courses/${stage.linkedCourseIds[0]}`;
  }
  return stage.resources.find((r) => r.type === 'internal')?.route || '/student/learning';
}

export default function RoadmapPage() {
  const {
    courses,
    modules,
    lessons,
    quizzes,
    quizAttempts,
    interviewQuestions,
    completedLessonIds,
    completedExerciseIds,
    toggleRoadmapExercise,
    isEnrolled
  } = useAppData();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [selectedPhase, setSelectedPhase] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('map');
  const [selectedStageId, setSelectedStageId] = useState(JAVA_FULLSTACK_ROADMAP_STAGES[0].id);
  const [expandedIqMap, setExpandedIqMap] = useState({});

  const moduleCourseMap = useMemo(() => {
    const map = new Map();
    modules.forEach((m) => map.set(m.id, m.courseId));
    return map;
  }, [modules]);

  const passedQuizIds = useMemo(() => {
    if (!isAuthenticated) return new Set();
    return new Set(quizAttempts.filter((a) => a.passed).map((a) => a.quizId));
  }, [isAuthenticated, quizAttempts]);

  const enrichedStages = useMemo(() => {
    const stageById = new Map();

    const computed = JAVA_FULLSTACK_ROADMAP_STAGES.map((stage) => {
      const stageLessons = stage.linkedLessonIds
        .map((id) => lessons.find((l) => l.id === id))
        .filter(Boolean);

      const stageQuizzes = stage.linkedQuizIds
        .map((id) => quizzes.find((q) => q.id === id))
        .filter(Boolean);

      const stageCourses = stage.linkedCourseIds
        .map((id) => courses.find((c) => c.id === id))
        .filter(Boolean);

      const matchedBankQuestions =
        stage.interviewTechs.length > 0
          ? interviewQuestions.filter((iq) => stage.interviewTechs.includes(iq.technology)).slice(0, 4)
          : [];

      const lessonsDone = isAuthenticated
        ? stageLessons.filter((l) => completedLessonIds.has(l.id)).length
        : 0;
      const quizzesDone = isAuthenticated
        ? stageQuizzes.filter((q) => passedQuizIds.has(q.id)).length
        : 0;
      const exercisesDone = isAuthenticated
        ? stage.exercises.filter((ex) => completedExerciseIds.has(ex.id)).length
        : 0;

      const completedUnits = lessonsDone + quizzesDone + exercisesDone;
      const totalUnits = stageLessons.length + stageQuizzes.length + stage.exercises.length;
      const progressPercent = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

      const hasEnrollment = isAuthenticated && stage.linkedCourseIds.some((cid) => isEnrolled(cid));

      const item = {
        ...stage,
        stageLessons,
        stageQuizzes,
        stageCourses,
        matchedBankQuestions,
        completedUnits,
        totalUnits,
        progressPercent,
        hasEnrollment,
        status: 'LOCKED'
      };
      stageById.set(stage.id, item);
      return item;
    });

    // Determine sequential state: COMPLETED / IN_PROGRESS / LOCKED
    computed.forEach((stage) => {
      const prerequisitesDone =
        stage.prerequisiteStageIds.length === 0 ||
        stage.prerequisiteStageIds.every((pid) => stageById.get(pid)?.status === 'COMPLETED');

      if (isAuthenticated && stage.totalUnits > 0 && stage.completedUnits === stage.totalUnits) {
        stage.status = 'COMPLETED';
      } else if (
        stage.stageNumber === 1 ||
        (isAuthenticated && (stage.completedUnits > 0 || stage.hasEnrollment || prerequisitesDone))
      ) {
        stage.status = 'IN_PROGRESS';
      } else {
        stage.status = 'LOCKED';
      }
    });

    return computed;
  }, [
    courses,
    lessons,
    quizzes,
    interviewQuestions,
    isAuthenticated,
    completedLessonIds,
    passedQuizIds,
    completedExerciseIds,
    isEnrolled
  ]);

  const filteredStages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrichedStages.filter((stage) => {
      if (selectedPhase !== 'All' && stage.phase !== selectedPhase) return false;
      if (statusFilter !== 'All' && stage.status !== statusFilter) return false;
      if (!q) return true;
      const text = `${stage.title} ${stage.shortExplanation} ${stage.topics
        .map((t) => `${t.title} ${t.subtopics.join(' ')}`)
        .join(' ')}`.toLowerCase();
      return text.includes(q);
    });
  }, [enrichedStages, selectedPhase, statusFilter, search]);

  const activeStage =
    enrichedStages.find((s) => s.id === selectedStageId) ||
    filteredStages[0] ||
    enrichedStages[0];

  const activeIndex = enrichedStages.findIndex((s) => s.id === activeStage.id);
  const prevStage = activeIndex > 0 ? enrichedStages[activeIndex - 1] : null;
  const nextStage = activeIndex < enrichedStages.length - 1 ? enrichedStages[activeIndex + 1] : null;

  const overallSummary = useMemo(() => {
    const completedStages = enrichedStages.filter((s) => s.status === 'COMPLETED').length;
    const totalStages = enrichedStages.length;
    const totalTopics = enrichedStages.reduce((sum, s) => sum + s.topics.length, 0);
    const completedUnits = enrichedStages.reduce((sum, s) => sum + s.completedUnits, 0);
    const totalUnits = enrichedStages.reduce((sum, s) => sum + s.totalUnits, 0);
    const percent = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;
    const nextActionStage =
      enrichedStages.find((s) => s.status === 'IN_PROGRESS') || enrichedStages[0];
    const phaseChartData = ROADMAP_PHASES.filter((p) => p !== 'All').map((phaseName, idx) => {
      const stagesInPhase = enrichedStages.filter((s) => s.phase === phaseName);
      const completed = stagesInPhase.reduce((sum, s) => sum + s.completedUnits, 0);
      const total = stagesInPhase.reduce((sum, s) => sum + s.totalUnits, 0);
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
      return {
        phase: `P${idx + 1}: ${phaseName.replace(/^Phase \d+:\s*/, '')}`,
        shortLabel: `Phase ${idx + 1}`,
        progress: pct,
        completed,
        total
      };
    });
    return {
      completedStages,
      totalStages,
      totalTopics,
      completedUnits,
      totalUnits,
      percent,
      nextActionStage,
      phaseChartData
    };
  }, [enrichedStages]);

  const handleToggleExercise = (exerciseId, exerciseTitle) => {
    if (!isAuthenticated) {
      showToast({
        title: 'Sign in to track progress',
        message: 'Create a free student account or sign in to save exercise completion.',
        type: 'info'
      });
      return;
    }
    const done = toggleRoadmapExercise(exerciseId);
    showToast({
      title: done ? 'Exercise completed' : 'Exercise unmarked',
      message: exerciseTitle,
      type: done ? 'success' : 'info'
    });
  };

  const renderStatusBadge = (status) => {
    if (status === 'COMPLETED') return <Badge variant="success">Completed</Badge>;
    if (status === 'IN_PROGRESS') return <Badge variant="accent">In Progress</Badge>;
    return <Badge>Locked</Badge>;
  };

  const ActiveIcon = STAGE_ICONS[activeStage.iconKey] || Terminal;
  const primaryRoute = getPrimaryTargetRoute(
    activeStage,
    activeStage.stageLessons,
    completedLessonIds,
    isAuthenticated
  );

  return (
    <div className="container" style={{ padding: '32px 24px 64px' }}>
      {/* Roadmap Header */}
      <div className="page-header" style={{ alignItems: 'flex-end' }}>
        <div style={{ maxWidth: 720 }}>
          <div className="flex" style={{ alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span className="badge badge-accent">Structured Career Path</span>
            <span className="mono text-muted" style={{ fontSize: 12 }}>
              19 sequential stages · Beginner to Job Ready
            </span>
          </div>
          <h1 className="page-title" style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}>
            Java Full Stack Developer Roadmap
          </h1>
          <p className="page-subtitle">
            Structured 19-stage path from programming fundamentals to Java backends, React, cloud DevOps, real projects, and technical interviews.
          </p>
        </div>

        <div className="flex" style={{ gap: 10, flexWrap: 'wrap' }}>
          <Link to="/courses" className="btn btn-secondary btn-sm">
            <BookOpen size={14} /> Browse Curriculum
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setSelectedStageId(overallSummary.nextActionStage.id);
              const route = getPrimaryTargetRoute(
                overallSummary.nextActionStage,
                overallSummary.nextActionStage.stageLessons,
                completedLessonIds,
                isAuthenticated
              );
              navigate(route);
            }}
          >
            {isAuthenticated ? 'Continue Roadmap' : 'Start Learning'} <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Overall Real Progress Summary Strip */}
      <div className="panel mb-4" style={{ padding: '16px 20px' }}>
        <div className="flex-between" style={{ gap: 16, flexWrap: 'wrap', marginBottom: 10 }}>
          <div className="flex" style={{ gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <div>
              <div className="text-muted" style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Stages Completed
              </div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>
                {overallSummary.completedStages} / {overallSummary.totalStages}
              </div>
            </div>
            <div>
              <div className="text-muted" style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Tracked Milestones
              </div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>
                {overallSummary.completedUnits} / {overallSummary.totalUnits}
              </div>
            </div>
            <div>
              <div className="text-muted" style={{ fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Roadmap Coverage
              </div>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>
                {overallSummary.totalTopics} topics
              </div>
            </div>
          </div>

          <div style={{ minWidth: 220, flex: '0 1 280px' }}>
            <div className="flex-between" style={{ fontSize: 12, marginBottom: 6 }}>
              <span className="text-muted">Overall Readiness</span>
              <span className="mono" style={{ fontWeight: 600, color: 'var(--accent)' }}>
                {overallSummary.percent}%
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${overallSummary.percent}%` }} />
            </div>
            {!isAuthenticated && (
              <div className="text-muted" style={{ fontSize: 11.5, marginTop: 6 }}>
                Sign in to persist lesson &amp; exercise completion.
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex-between" style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Phase Progress Report Graph (%)</span>
            <span className="mono text-muted" style={{ fontSize: 11.5 }}>Across all 5 phases</span>
          </div>
          <div style={{ width: '100%', height: 155 }}>
            <ResponsiveContainer>
              <BarChart data={overallSummary.phaseChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="shortLabel" stroke="var(--text-muted)" fontSize={11.5} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11.5} domain={[0, 100]} tickLine={false} width={32} />
                <Tooltip
                  formatter={(value, _name, item) => [
                    `${value}% (${item.payload.completed}/${item.payload.total} milestones)`,
                    item.payload.phase
                  ]}
                  contentStyle={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 6,
                    color: 'var(--text-primary)',
                    fontSize: 12
                  }}
                />
                <Bar dataKey="progress" radius={[3, 3, 0, 0]}>
                  {overallSummary.phaseChartData.map((entry) => (
                    <Cell
                      key={entry.shortLabel}
                      fill={entry.progress === 100 ? 'var(--success)' : 'var(--accent)'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="panel mb-4" style={{ padding: 12 }}>
        <div className="grid grid-3" style={{ gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              placeholder="Search stages or topics (e.g. Spring Boot, Docker, DSA)..."
              style={{ paddingLeft: 32 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value)}
          >
            {ROADMAP_PHASES.map((phase) => (
              <option key={phase} value={phase}>
                {phase === 'All' ? 'All 5 Learning Phases' : phase}
              </option>
            ))}
          </select>

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Stage States</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
            <option value="LOCKED">Locked</option>
          </select>
        </div>

        <div className="flex-between" style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap', gap: 10 }}>
          <span className="text-muted" style={{ fontSize: 12 }}>
            Showing {filteredStages.length} of 19 stages · Click any stage to study topics, exercises &amp; interview prep
          </span>
          <div className="tab-bar">
            <button
              type="button"
              className={`tab-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              Visual Map
            </button>
            <button
              type="button"
              className={`tab-btn ${viewMode === 'sequence' ? 'active' : ''}`}
              onClick={() => setViewMode('sequence')}
            >
              Stage Details
            </button>
          </div>
        </div>
      </div>

      {/* Connected 5-Phase Visual Progress Map */}
      {viewMode === 'map' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
          {ROADMAP_PHASES.filter((p) => p !== 'All').map((phaseName, pIdx) => {
            const phaseStages = filteredStages.filter((s) => s.phase === phaseName);
            if (phaseStages.length === 0) return null;
            const phaseCompleted = phaseStages.reduce((sum, s) => sum + s.completedUnits, 0);
            const phaseTotal = phaseStages.reduce((sum, s) => sum + s.totalUnits, 0);
            const phasePct = phaseTotal > 0 ? Math.round((phaseCompleted / phaseTotal) * 100) : 0;

            return (
              <section key={phaseName} className="panel" style={{ padding: 18 }}>
                <div className="flex-between" style={{ gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
                  <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
                    <span className="badge badge-accent mono">0{pIdx + 1}</span>
                    <div>
                      <h2 style={{ fontSize: 16 }}>{phaseName.replace(/^Phase \d+:\s*/, '')}</h2>
                      <div className="mono text-muted" style={{ fontSize: 11.5 }}>
                        {phaseStages.length} stages · {phaseCompleted}/{phaseTotal} milestones completed
                      </div>
                    </div>
                  </div>
                  <div style={{ minWidth: 160 }}>
                    <div className="flex-between mono" style={{ fontSize: 11.5, marginBottom: 4 }}>
                      <span className="text-muted">Phase Progress</span>
                      <span style={{ color: phasePct === 100 ? 'var(--success)' : 'var(--accent)', fontWeight: 600 }}>
                        {phasePct}%
                      </span>
                    </div>
                    <div className="progress-track" style={{ height: 5 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${phasePct}%`,
                          background: phasePct === 100 ? 'var(--success)' : 'var(--accent)'
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="roadmap-visual-nodes">
                  {phaseStages.map((stage) => {
                    const NodeIcon = STAGE_ICONS[stage.iconKey] || Terminal;
                    const isSelected = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => {
                          setSelectedStageId(stage.id);
                          setViewMode('sequence');
                        }}
                        className={`roadmap-node-card ${isSelected ? 'selected' : ''} ${stage.status.toLowerCase()}`}
                      >
                        <div className="flex-between" style={{ width: '100%', gap: 8 }}>
                          <span className="mono" style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>
                            STAGE {String(stage.stageNumber).padStart(2, '0')}
                          </span>
                          {stage.status === 'COMPLETED' ? (
                            <CheckCircle2 size={14} color="var(--success)" />
                          ) : stage.status === 'LOCKED' ? (
                            <Lock size={13} color="var(--text-dim)" />
                          ) : (
                            <NodeIcon size={14} color="var(--accent)" />
                          )}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)', marginTop: 6, textAlign: 'left' }}>
                          {stage.title}
                        </div>
                        <div className="text-muted" style={{ fontSize: 12, marginTop: 3, textAlign: 'left' }}>
                          {stage.topics.length} topics · {stage.estimatedHours}h
                        </div>
                        <div style={{ marginTop: 10, width: '100%' }}>
                          <div className="flex-between mono" style={{ fontSize: 11, marginBottom: 4 }}>
                            <span className="text-muted">{stage.completedUnits}/{stage.totalUnits}</span>
                            <span
                              style={{
                                color:
                                  stage.status === 'COMPLETED'
                                    ? 'var(--success)'
                                    : stage.progressPercent > 0
                                    ? 'var(--accent)'
                                    : 'var(--text-muted)'
                              }}
                            >
                              {stage.progressPercent}%
                            </span>
                          </div>
                          <div className="progress-track" style={{ height: 4 }}>
                            <div
                              className="progress-fill"
                              style={{
                                width: `${stage.progressPercent}%`,
                                background: stage.status === 'COMPLETED' ? 'var(--success)' : 'var(--accent)'
                              }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Master-Detail Timeline & Stage Workspace */}
      {viewMode === 'sequence' && (
      <div className="roadmap-grid">
        {/* Left: Connected Vertical Stage Sequence */}
        <div className="panel" style={{ padding: 12 }}>
          <div
            className="flex-between"
            style={{ padding: '6px 8px 10px', borderBottom: '1px solid var(--border-subtle)', marginBottom: 8 }}
          >
            <span className="text-muted" style={{ fontSize: 11.5, fontWeight: 600, textTransform: 'uppercase' }}>
              Learning Sequence ({filteredStages.length})
            </span>
            <span className="mono text-muted" style={{ fontSize: 11 }}>
              01 → 19
            </span>
          </div>

          {filteredStages.length === 0 ? (
            <div className="text-muted text-sm" style={{ padding: 20, textAlign: 'center' }}>
              No stages match your filter.
            </div>
          ) : (
            <div className="roadmap-timeline-list">
              {filteredStages.map((stage) => {
                const Icon = STAGE_ICONS[stage.iconKey] || Terminal;
                const isSelected = stage.id === activeStage.id;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`roadmap-stage-btn ${isSelected ? 'active' : ''} ${stage.status === 'LOCKED' ? 'locked' : ''}`}
                  >
                    <div className="roadmap-stage-marker">
                      {stage.status === 'COMPLETED' ? (
                        <CheckCircle2 size={15} color="var(--success)" />
                      ) : stage.status === 'LOCKED' ? (
                        <Lock size={14} color="var(--text-muted)" />
                      ) : (
                        <Icon size={14} color="var(--accent)" />
                      )}
                    </div>

                    <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                      <div className="flex-between" style={{ gap: 8 }}>
                        <span className="mono" style={{ fontSize: 11, color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}>
                          STAGE {String(stage.stageNumber).padStart(2, '0')}
                        </span>
                        <span className="mono text-muted" style={{ fontSize: 11 }}>
                          {stage.completedUnits}/{stage.totalUnits}
                        </span>
                      </div>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: 13.5,
                          color: 'var(--text-primary)',
                          marginTop: 2,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {stage.title}
                      </div>
                      <div className="flex-between" style={{ marginTop: 4, gap: 6 }}>
                        <span className="text-muted" style={{ fontSize: 11.5 }}>
                          {stage.topics.length} topics · {stage.estimatedHours}h
                        </span>
                        <span
                          className="mono"
                          style={{
                            fontSize: 10.5,
                            color:
                              stage.status === 'COMPLETED'
                                ? 'var(--success)'
                                : stage.status === 'IN_PROGRESS'
                                ? 'var(--accent)'
                                : 'var(--text-dim)'
                          }}
                        >
                          {stage.progressPercent}% ·{' '}
                          {stage.status === 'COMPLETED'
                            ? 'DONE'
                            : stage.status === 'IN_PROGRESS'
                            ? 'ACTIVE'
                            : 'LOCKED'}
                        </span>
                      </div>
                      <div className="progress-track" style={{ height: 4, marginTop: 6 }}>
                        <div
                          className="progress-fill"
                          style={{
                            width: `${stage.progressPercent}%`,
                            background: stage.status === 'COMPLETED' ? 'var(--success)' : 'var(--accent)'
                          }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Active Stage Deep-Dive Panel */}
        <div className="panel" style={{ padding: 24 }}>
          {/* Stage Top Bar */}
          <div
            className="flex-between"
            style={{
              gap: 12,
              flexWrap: 'wrap',
              paddingBottom: 16,
              marginBottom: 18,
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            <div className="flex" style={{ alignItems: 'center', gap: 12 }}>
              <div
                className="flex-center"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-medium)',
                  color: 'var(--accent)',
                  flexShrink: 0
                }}
              >
                <ActiveIcon size={18} />
              </div>
              <div>
                <div className="flex" style={{ alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent)', fontWeight: 600 }}>
                    STAGE {String(activeStage.stageNumber).padStart(2, '0')} OF 19
                  </span>
                  <span className="text-muted" style={{ fontSize: 12 }}>· {activeStage.phase}</span>
                  {renderStatusBadge(activeStage.status)}
                </div>
                <h2 style={{ fontSize: 22, marginTop: 4 }}>{activeStage.title}</h2>
              </div>
            </div>

            <div className="flex" style={{ gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!prevStage}
                onClick={() => prevStage && setSelectedStageId(prevStage.id)}
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!nextStage}
                onClick={() => nextStage && setSelectedStageId(nextStage.id)}
              >
                Next <ChevronRight size={14} />
              </button>
              <Link to={primaryRoute} className="btn btn-primary btn-sm">
                {activeStage.completedUnits > 0 ? 'Continue Learning' : 'Start Learning'}{' '}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Short Explanation + Stage Progress */}
          <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {activeStage.shortExplanation}
          </p>

          <div
            style={{
              marginTop: 16,
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <div className="flex-between" style={{ fontSize: 12.5, marginBottom: 6 }}>
              <span>
                Stage Progress:{' '}
                <strong className="mono">
                  {activeStage.completedUnits}/{activeStage.totalUnits} milestones
                </strong>
              </span>
              <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                {activeStage.progressPercent}%
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${activeStage.progressPercent}%` }} />
            </div>
            {activeStage.prerequisiteStageIds.length > 0 && (
              <div className="flex" style={{ gap: 6, flexWrap: 'wrap', marginTop: 10, alignItems: 'center' }}>
                <span className="text-muted" style={{ fontSize: 12 }}>Prerequisites:</span>
                {activeStage.prerequisiteStageIds.map((pid) => {
                  const pre = enrichedStages.find((s) => s.id === pid);
                  if (!pre) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{
                        padding: '2px 8px',
                        fontSize: 11.5,
                        border: '1px solid var(--border-subtle)',
                        background: 'var(--bg-surface)'
                      }}
                      onClick={() => setSelectedStageId(pre.id)}
                    >
                      Stage {String(pre.stageNumber).padStart(2, '0')}: {pre.title}
                    </button>
                  );
                })}
                {nextStage && (
                  <span className="text-muted" style={{ fontSize: 12, marginLeft: 'auto' }}>
                    Next →{' '}
                    <button
                      type="button"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--accent)',
                        fontWeight: 600,
                        fontSize: 12,
                        padding: 0
                      }}
                      onClick={() => setSelectedStageId(nextStage.id)}
                    >
                      {nextStage.title}
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* 1. Topics & Subtopics */}
          <div style={{ marginTop: 22 }}>
            <h3 style={{ fontSize: 15, marginBottom: 10 }}>
              Topics &amp; Subtopics ({activeStage.topics.length})
            </h3>
            <div className="grid grid-2" style={{ gap: 10 }}>
              {activeStage.topics.map((topic) => (
                <div
                  key={topic.title}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-app)'
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 8 }}>{topic.title}</div>
                  <div className="flex" style={{ flexWrap: 'wrap', gap: 6 }}>
                    {topic.subtopics.map((sub) => (
                      <span
                        key={sub}
                        style={{
                          fontSize: 11.5,
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-xs)',
                          border: '1px solid var(--border-subtle)',
                          background: 'var(--bg-surface)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Connected Curriculum Lessons, Quizzes & Learning Resources */}
          <div style={{ marginTop: 22 }}>
            <h3 style={{ fontSize: 15, marginBottom: 10 }}>
              Curriculum Lessons &amp; Learning Resources
            </h3>

            {activeStage.stageLessons.length > 0 && (
              <div className="list-panel mb-3">
                {activeStage.stageLessons.map((lesson) => {
                  const done = isAuthenticated && completedLessonIds.has(lesson.id);
                  const courseId = moduleCourseMap.get(lesson.moduleId) || activeStage.linkedCourseIds[0];
                  const target = isAuthenticated
                    ? `/student/courses/${courseId}/lessons/${lesson.id}`
                    : '/login';
                  return (
                    <Link key={lesson.id} to={target} className="list-row">
                      <div className="flex" style={{ alignItems: 'center', gap: 10, minWidth: 0 }}>
                        {done ? (
                          <CheckCircle2 size={15} color="var(--success)" style={{ flexShrink: 0 }} />
                        ) : (
                          <Circle size={15} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                        )}
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>
                            {lesson.title}
                          </div>
                          <div className="mono text-muted" style={{ fontSize: 11.5 }}>
                            DevPrep Lesson · {lesson.durationMinutes} min read
                          </div>
                        </div>
                      </div>
                      <span className="text-sm" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                        {done ? 'Review →' : 'Read →'}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}

            {activeStage.stageQuizzes.length > 0 && (
              <div className="list-panel mb-3">
                {activeStage.stageQuizzes.map((quiz) => {
                  const passed = passedQuizIds.has(quiz.id);
                  return (
                    <Link
                      key={quiz.id}
                      to={isAuthenticated ? `/student/quizzes/${quiz.id}/take` : '/login'}
                      className="list-row"
                    >
                      <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
                        <HelpCircle size={15} color={passed ? 'var(--success)' : 'var(--accent)'} />
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 500 }}>{quiz.title}</div>
                          <div className="mono text-muted" style={{ fontSize: 11.5 }}>
                            Timed Quiz · {quiz.difficulty} · {quiz.timeLimitMinutes}m
                          </div>
                        </div>
                      </div>
                      <Badge variant={passed ? 'success' : 'accent'}>
                        {passed ? 'Passed' : 'Take Quiz'}
                      </Badge>
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="flex" style={{ flexWrap: 'wrap', gap: 8 }}>
              {activeStage.resources.map((res) =>
                res.type === 'external' ? (
                  <a
                    key={res.label}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    {res.label} <ExternalLink size={12} />
                  </a>
                ) : (
                  <Link
                    key={res.label}
                    to={isAuthenticated ? res.route : '/courses'}
                    className="btn btn-secondary btn-sm"
                  >
                    <BookOpen size={13} /> {res.label}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* 3. Practical Coding Exercises */}
          <div style={{ marginTop: 22 }}>
            <h3 style={{ fontSize: 15, marginBottom: 10 }}>Practical Coding Exercises</h3>
            <div className="list-panel">
              {activeStage.exercises.map((ex) => {
                const done = isAuthenticated && completedExerciseIds.has(ex.id);
                return (
                  <div key={ex.id} className="list-row" style={{ alignItems: 'flex-start', gap: 12 }}>
                    <button
                      type="button"
                      onClick={() => handleToggleExercise(ex.id, ex.title)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '2px 0',
                        display: 'flex',
                        alignItems: 'center',
                        color: done ? 'var(--success)' : 'var(--text-muted)'
                      }}
                      aria-label={`Mark ${ex.title} as ${done ? 'incomplete' : 'completed'}`}
                      title={done ? 'Completed (click to undo)' : 'Mark exercise completed'}
                    >
                      {done ? <CheckCircle2 size={17} /> : <Circle size={17} />}
                    </button>
                    <div style={{ flex: 1 }}>
                      <div className="flex" style={{ alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontWeight: 600,
                            fontSize: 13.5,
                            textDecoration: done ? 'line-through' : 'none',
                            color: done ? 'var(--text-muted)' : 'var(--text-primary)'
                          }}
                        >
                          {ex.title}
                        </span>
                        <Badge>{ex.difficulty}</Badge>
                      </div>
                      <p className="text-muted text-sm" style={{ marginTop: 4 }}>
                        {ex.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. Stage Interview Questions */}
          <div style={{ marginTop: 22 }}>
            <div className="flex-between mb-3" style={{ flexWrap: 'wrap', gap: 8 }}>
              <h3 style={{ fontSize: 15 }}>Interview Questions</h3>
              <Link
                to={isAuthenticated ? '/student/interview-prep' : '/login'}
                className="text-sm"
                style={{ color: 'var(--accent)', fontWeight: 500 }}
              >
                Open full Interview Library →
              </Link>
            </div>

            <div className="list-panel">
              {[
                ...activeStage.matchedBankQuestions.map((iq) => ({
                  key: `bank-${iq.id}`,
                  question: iq.question,
                  answer: iq.answer,
                  tag: `${iq.technology} · ${iq.difficulty}`
                })),
                ...activeStage.stageInterviewQuestions.map((sq, idx) => ({
                  key: `stage-${activeStage.id}-${idx}`,
                  question: sq.question,
                  answer: sq.answer,
                  tag: activeStage.title
                }))
              ].map((item) => {
                const isOpen = !!expandedIqMap[item.key];
                return (
                  <div key={item.key} className="list-row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIqMap((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                      }
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        textAlign: 'left',
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12
                      }}
                    >
                      <div className="flex" style={{ alignItems: 'center', gap: 8 }}>
                        <MessageSquareCode size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
                        <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>
                          {item.question}
                        </span>
                      </div>
                      <span className="mono text-muted" style={{ fontSize: 11, flexShrink: 0 }}>
                        {isOpen ? 'Hide' : 'Answer'}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-xs)',
                          background: 'var(--bg-app)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: 13,
                          color: 'var(--text-secondary)',
                          lineHeight: 1.6
                        }}
                      >
                        <div className="mono text-muted" style={{ fontSize: 11, marginBottom: 4 }}>
                          {item.tag}
                        </div>
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      )}

      <style>{`
        .roadmap-visual-nodes {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 12px;
        }
        .roadmap-node-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 13px 14px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-subtle);
          background: var(--bg-app);
          transition: border-color var(--transition-fast), background-color var(--transition-fast);
        }
        .roadmap-node-card:hover {
          background: var(--bg-elevated);
          border-color: var(--accent-border);
        }
        .roadmap-node-card.completed {
          border-color: var(--success-border);
        }
        .roadmap-node-card.in_progress {
          border-color: var(--accent-border);
        }
        .roadmap-node-card.locked {
          opacity: 0.8;
        }
        .roadmap-grid {
          display: grid;
          grid-template-columns: 320px minmax(0, 1fr);
          gap: 18px;
          align-items: start;
        }
        .roadmap-timeline-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
          max-height: 760px;
          overflow-y: auto;
        }
        .roadmap-stage-btn {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          width: 100%;
          padding: 10px 10px;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          background: transparent;
          transition: background-color var(--transition-fast), border-color var(--transition-fast);
        }
        .roadmap-stage-btn:hover {
          background: var(--bg-elevated);
          border-color: var(--border-subtle);
        }
        .roadmap-stage-btn.active {
          background: var(--bg-elevated);
          border-color: var(--accent-border);
        }
        .roadmap-stage-btn.locked {
          opacity: 0.78;
        }
        .roadmap-stage-btn.locked.active {
          opacity: 1;
        }
        .roadmap-stage-marker {
          width: 24px;
          height: 24px;
          border-radius: var(--radius-xs);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }
        @media (max-width: 960px) {
          .roadmap-grid {
            grid-template-columns: 1fr;
          }
          .roadmap-timeline-list {
            max-height: 360px;
          }
        }
      `}</style>
    </div>
  );
}
