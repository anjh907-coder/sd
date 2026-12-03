import { AlertTriangle, CheckCircle2, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import {
  DataFilters,
  getBiasNotice,
  getScoreFeedback,
  PredictionResult,
} from '../utils/knn';

interface PredictionResultCardProps {
  prediction: PredictionResult;
  prevScore: number | null;
  lastChangeLabel: string | null;
  filters: DataFilters;
  pulseKey: number;
}

export function PredictionResultCard({
  prediction,
  prevScore,
  lastChangeLabel,
  filters,
  pulseKey,
}: PredictionResultCardProps) {
  const feedback = getScoreFeedback(prediction.score);
  const top3PrankCount = prediction.top3.filter((m) => m.student.isPrank).length;
  const biasNotice = getBiasNotice(
    filters,
    prediction.activeStudents.length,
    top3PrankCount
  );

  const delta =
    prevScore !== null
      ? Number((prediction.score - prevScore).toFixed(1))
      : null;

  const scorePct = Math.min(100, Math.max(0, (prediction.score / 5) * 100));

  const noticeStyles =
    biasNotice.severity === 'danger'
      ? 'border-rose-200 bg-rose-50/90 text-rose-950'
      : biasNotice.severity === 'clean'
      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
      : 'border-amber-200 bg-amber-50/90 text-amber-950';

  const toneTextColor =
    feedback.tone === 'high'
      ? 'text-emerald-700'
      : feedback.tone === 'mid'
      ? 'text-amber-700'
      : 'text-rose-700';

  return (
    <section
      id="prediction-result-card"
      className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-violet-700">
            K-최근접 이웃 (KNN, K=3)
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            AI 예측 결과
          </h2>
        </div>

        {/* 이전 결과와 비교 표시 (Diff) */}
        <div
          key={pulseKey}
          className="text-xs font-semibold tabular-nums flex items-center gap-1.5"
        >
          {delta === null ? (
            <span className="text-slate-500">
              조건이나 필터를 바꾸면 직전 점수와 비교됩니다
            </span>
          ) : delta > 0 ? (
            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              <span>
                이전({prevScore?.toFixed(1)}점)보다 +{delta.toFixed(1)}점 상승 ▲
              </span>
            </span>
          ) : delta < 0 ? (
            <span className="inline-flex items-center gap-1 text-rose-700 font-bold">
              <TrendingDown className="w-3.5 h-3.5 shrink-0" />
              <span>
                이전({prevScore?.toFixed(1)}점)보다 {delta.toFixed(1)}점 하락 ▼
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-slate-600">
              <Minus className="w-3.5 h-3.5 shrink-0" />
              <span>이전({prevScore?.toFixed(1)}점)과 동일 (0.0점 변화)</span>
            </span>
          )}
        </div>
      </div>

      {/* 핵심 예측 점수 영역 */}
      <div className="mt-5 pb-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 tabular-nums">
              {prediction.score.toFixed(1)}
            </span>
            <span className="text-lg font-semibold text-slate-400 tabular-nums">
              / 5.0점
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span className={`font-bold ${toneTextColor}`}>{feedback.label}</span>
            {lastChangeLabel && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-xs text-slate-500">
                  최근 변경: {lastChangeLabel}
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            {feedback.description}
          </p>
        </div>

        {/* 5점 척도 시각화 바 */}
        <div className="sm:w-52 shrink-0">
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-1.5 tabular-nums">
            <span>1.0 비선호</span>
            <span>3.0 보통</span>
            <span>5.0 선호</span>
          </div>
          <div className="relative h-3 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#5B3CC4] transition-all duration-200"
              style={{ width: `${scorePct}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between px-0.5 text-[11px] font-mono text-slate-400 tabular-nums">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
        </div>
      </div>

      {/* 동적 경고/안내 박스 (데이터 편향 설명) */}
      <div
        role="status"
        className={`mt-5 rounded-xl border p-4 text-sm leading-relaxed transition-colors ${noticeStyles}`}
      >
        <div className="flex items-start gap-2.5">
          {biasNotice.severity === 'clean' ? (
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 mt-0.5 text-emerald-700" />
          ) : (
            <AlertTriangle
              className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                biasNotice.severity === 'danger'
                  ? 'text-rose-700'
                  : 'text-amber-700'
              }`}
            />
          )}
          <div>
            <p className="font-bold">{biasNotice.title}</p>
            <p className="mt-1 text-[13px] opacity-90">{biasNotice.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
