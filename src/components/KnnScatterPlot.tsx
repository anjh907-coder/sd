import { useMemo, useState } from 'react';
import {
  DISTANCE_OPTIONS,
  DISTANCE_SCORE,
  SURVEY_DATA,
  WAKEUP_OPTIONS,
  WAKEUP_SCORE,
} from '../data/surveyData';
import { PredictionResult, UserCondition } from '../utils/knn';

interface KnnScatterPlotProps {
  condition: UserCondition;
  prediction: PredictionResult;
}

export function KnnScatterPlot({ condition, prediction }: KnnScatterPlotProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const width = 620;
  const height = 310;
  const padLeft = 104;
  const padRight = 36;
  const padTop = 28;
  const padBottom = 46;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const xScale = (d: number) => padLeft + ((d - 1) / 4) * plotW;
  const yScale = (w: number) => padTop + ((4 - w) / 3) * plotH;

  const top3Map = useMemo(() => {
    const map = new Map<number, number>();
    prediction.top3.forEach((m, idx) => map.set(m.student.id, idx + 1));
    return map;
  }, [prediction.top3]);

  // Deterministic spiral offset for overlapping (distance, wakeup) coordinates
  const positionedStudents = useMemo(() => {
    const groups = new Map<string, number[]>();
    for (const s of SURVEY_DATA) {
      const key = `${DISTANCE_SCORE[s.distance]}-${WAKEUP_SCORE[s.wakeup]}`;
      const list = groups.get(key) ?? [];
      list.push(s.id);
      groups.set(key, list);
    }

    return SURVEY_DATA.map((student) => {
      const d = DISTANCE_SCORE[student.distance];
      const w = WAKEUP_SCORE[student.wakeup];
      const key = `${d}-${w}`;
      const peers = groups.get(key) ?? [student.id];
      const idx = peers.indexOf(student.id);
      const count = peers.length;

      let ox = 0;
      let oy = 0;
      if (count > 1) {
        const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
        const radius = count <= 3 ? 13 : 17;
        ox = Math.cos(angle) * radius;
        oy = Math.sin(angle) * radius;
      }

      return {
        student,
        cx: xScale(d) + ox,
        cy: yScale(w) + oy,
        excluded: prediction.excludedIds.has(student.id),
        topRank: top3Map.get(student.id) ?? null,
      };
    });
  }, [prediction.excludedIds, top3Map]);

  const userX = xScale(DISTANCE_SCORE[condition.distance]);
  const userY = yScale(WAKEUP_SCORE[condition.wakeup]);

  const hoveredStudent = useMemo(
    () => SURVEY_DATA.find((s) => s.id === hoveredId) ?? null,
    [hoveredId]
  );

  return (
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            우리 반 22명 분포도 (거리 × 기상 시각)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            보라색 점선은 AI가 선택한 TOP 3 친구를 연결합니다. (등교 수단 일치 여부도 함께 반영돼요)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-slate-600">
          <span className="inline-flex items-center gap-1">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#5B3CC4]" />
            나 (입력 조건)
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600" />
            일반 응답
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block w-2.5 h-2.5 rotate-45 bg-rose-600" />
            장난 응답
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block w-2.5 h-2.5 rounded-full border border-slate-400 bg-white" />
            제외됨
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[460px] h-auto select-none"
          role="img"
          aria-label="우리 반 22명의 거리와 기상 시각 분포도 및 KNN TOP 3 연결선"
        >
          {/* Grid lines */}
          {[1, 2, 3, 4, 5].map((d) => {
            const x = xScale(d);
            return (
              <g key={`x-${d}`}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={height - padBottom}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <text
                  x={x}
                  y={height - padBottom + 20}
                  textAnchor="middle"
                  className="fill-slate-600 text-[11px] font-medium"
                >
                  {DISTANCE_OPTIONS[d - 1]}
                </text>
                <text
                  x={x}
                  y={height - padBottom + 34}
                  textAnchor="middle"
                  className="fill-slate-400 text-[10px] font-mono"
                >
                  ({d})
                </text>
              </g>
            );
          })}

          {[1, 2, 3, 4].map((w) => {
            const y = yScale(w);
            return (
              <g key={`y-${w}`}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 12}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-600 text-[11px] font-medium"
                >
                  {WAKEUP_OPTIONS[w - 1]}
                </text>
              </g>
            );
          })}

          {/* Lines from User to TOP 3 */}
          {positionedStudents
            .filter((p) => p.topRank !== null)
            .map((p) => (
              <line
                key={`line-${p.student.id}`}
                x1={userX}
                y1={userY}
                x2={p.cx}
                y2={p.cy}
                stroke={p.student.isPrank ? '#DC2626' : '#5B3CC4'}
                strokeWidth={2}
                strokeDasharray="5 4"
                opacity={0.75}
              />
            ))}

          {/* Student points */}
          {positionedStudents.map((p) => {
            const isTop = p.topRank !== null;
            const isHovered = hoveredId === p.student.id;
            const radius = isTop ? 8 : 6;

            return (
              <g
                key={p.student.id}
                transform={`translate(${p.cx}, ${p.cy})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(p.student.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() =>
                  setHoveredId((prev) =>
                    prev === p.student.id ? null : p.student.id
                  )
                }
              >
                {isTop && (
                  <circle
                    r={radius + 4}
                    fill="none"
                    stroke={p.student.isPrank ? '#DC2626' : '#5B3CC4'}
                    strokeWidth={2}
                    opacity={0.85}
                  />
                )}

                {p.student.isPrank ? (
                  <rect
                    x={-radius + 1}
                    y={-radius + 1}
                    width={(radius - 1) * 2}
                    height={(radius - 1) * 2}
                    transform="rotate(45)"
                    fill={p.excluded ? '#FFFFFF' : '#DC2626'}
                    stroke={p.excluded ? '#CBD5E1' : '#991B1B'}
                    strokeWidth={isHovered ? 2 : 1.5}
                    opacity={p.excluded ? 0.55 : 0.95}
                  />
                ) : (
                  <circle
                    r={radius}
                    fill={p.excluded ? '#FFFFFF' : '#059669'}
                    stroke={p.excluded ? '#CBD5E1' : '#065F46'}
                    strokeWidth={isHovered ? 2 : 1.5}
                    opacity={p.excluded ? 0.55 : 0.92}
                  />
                )}

                <text
                  y={3.5}
                  textAnchor="middle"
                  className={`text-[9px] font-bold font-mono pointer-events-none ${
                    p.excluded ? 'fill-slate-400' : 'fill-white'
                  }`}
                >
                  {p.student.id}
                </text>
              </g>
            );
          })}

          {/* Current user point */}
          <g transform={`translate(${userX}, ${userY})`}>
            <circle
              r={11}
              fill="#5B3CC4"
              stroke="#FFFFFF"
              strokeWidth={2.5}
            />
            <text
              y={3.5}
              textAnchor="middle"
              className="fill-white text-[10px] font-extrabold"
            >
              나
            </text>
          </g>
        </svg>
      </div>

      {/* Inspect bar for hovered/tapped dot */}
      <div className="mt-2 pt-2.5 border-t border-slate-200/70 min-h-[24px] text-xs text-slate-600 tabular-nums">
        {hoveredStudent ? (
          <span>
            <strong className="font-bold text-slate-900">
              설문 {hoveredStudent.id}번 친구
            </strong>
            {' · '}
            {hoveredStudent.distance} / {hoveredStudent.wakeup} /{' '}
            {hoveredStudent.transport} · 걷기 선호도{' '}
            <strong className="font-bold text-violet-800">
              {hoveredStudent.preference}점
            </strong>
            {hoveredStudent.isPrank && (
              <span className="ml-1.5 font-bold text-rose-700">
                [⚠️ 장난 응답]
              </span>
            )}
            {prediction.excludedIds.has(hoveredStudent.id) && (
              <span className="ml-1.5 font-semibold text-slate-500">
                (현재 학습 제외됨)
              </span>
            )}
          </span>
        ) : (
          <span className="text-slate-500">
            그래프의 번호 점을 클릭하거나 마우스를 올리면 해당 친구의 설문 정보를 확인할 수 있어요.
          </span>
        )}
      </div>
    </div>
  );
}
