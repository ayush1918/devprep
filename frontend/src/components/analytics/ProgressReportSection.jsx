import React, { useMemo } from 'react';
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

const DEFAULT_TOOLTIP_STYLE = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-medium)',
  borderRadius: 6,
  color: 'var(--text-primary)',
  fontSize: 12
};

export default function ProgressReportSection({
  courses,
  getCourseProgress,
  chartHeight = 230,
  marginTop = 18
}) {
  const courseMasteryData = useMemo(() => {
    return [...courses]
      .sort((a, b) => a.roadmapOrder - b.roadmapOrder)
      .map((c) => {
        const p = getCourseProgress(c.id);
        return {
          name: c.title
            .replace('Spring Framework', 'Spring')
            .replace('Spring Boot', 'Boot')
            .replace('Spring Security', 'Security')
            .replace('MySQL and SQL', 'MySQL')
            .replace('Advanced Java', 'Adv Java')
            .replace('Microservices', 'Microsrv'),
          fullTitle: c.title,
          progress: p.percent,
          completed: p.completed,
          total: p.total
        };
      });
  }, [courses, getCourseProgress]);

  const phaseMasteryData = useMemo(() => {
    const grouped = {};
    [...courses]
      .sort((a, b) => a.roadmapOrder - b.roadmapOrder)
      .forEach((c) => {
        const p = getCourseProgress(c.id);
        if (!grouped[c.trackPhase]) {
          grouped[c.trackPhase] = { name: c.trackPhase, completed: 0, total: 0 };
        }
        grouped[c.trackPhase].completed += p.completed;
        grouped[c.trackPhase].total += p.total;
      });
    return Object.values(grouped).map((item, idx) => ({
      shortLabel: `Phase ${idx + 1}`,
      name: item.name.replace(/^Phase \d+:\s*/, ''),
      progress: item.total > 0 ? Math.round((item.completed / item.total) * 100) : 0,
      completed: item.completed,
      total: item.total
    }));
  }, [courses, getCourseProgress]);

  return (
    <div className="grid grid-2" style={{ marginTop }}>
      <div className="panel" style={{ padding: 16 }}>
        <h2 style={{ fontSize: 15 }}>Course Progress Report (%)</h2>
        <p className="text-muted text-sm mb-4">
          Completion across all {courses.length} curriculum courses
        </p>
        <div style={{ width: '100%', height: chartHeight }}>
          <ResponsiveContainer>
            <BarChart data={courseMasteryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="var(--text-muted)"
                fontSize={10.5}
                tickLine={false}
                interval={0}
                angle={-28}
                textAnchor="end"
                height={54}
              />
              <YAxis stroke="var(--text-muted)" fontSize={11.5} domain={[0, 100]} tickLine={false} width={32} />
              <Tooltip
                formatter={(value, _name, item) => [
                  `${value}% (${item.payload.completed}/${item.payload.total} lessons)`,
                  item.payload.fullTitle
                ]}
                contentStyle={DEFAULT_TOOLTIP_STYLE}
              />
              <Bar dataKey="progress" radius={[3, 3, 0, 0]}>
                {courseMasteryData.map((entry) => (
                  <Cell
                    key={entry.fullTitle}
                    fill={entry.progress === 100 ? 'var(--success)' : 'var(--accent)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel" style={{ padding: 16 }}>
        <h2 style={{ fontSize: 15 }}>Roadmap Phase Progress (%)</h2>
        <p className="text-muted text-sm mb-4">Phase 1 Foundations to Phase 5 Frontend</p>
        <div style={{ width: '100%', height: chartHeight }}>
          <ResponsiveContainer>
            <BarChart data={phaseMasteryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
              <XAxis dataKey="shortLabel" stroke="var(--text-muted)" fontSize={11.5} tickLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={11.5} domain={[0, 100]} tickLine={false} width={32} />
              <Tooltip
                formatter={(value, _name, item) => [
                  `${value}% (${item.payload.completed}/${item.payload.total} lessons)`,
                  item.payload.name
                ]}
                contentStyle={DEFAULT_TOOLTIP_STYLE}
              />
              <Bar dataKey="progress" radius={[3, 3, 0, 0]}>
                {phaseMasteryData.map((entry) => (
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
  );
}
