import { RotateCcw } from 'lucide-react';
import {
  PRANK_STUDENT_COUNT,
  SURVEY_DATA,
  WALK_STUDENT_COUNT,
} from '../data/surveyData';
import { DataFilters } from '../utils/knn';

interface BiasLabCardProps {
  filters: DataFilters;
  activeCount: number;
  onToggleWalk: () => void;
  onTogglePrank: () => void;
  onResetFilters: () => void;
}

export function BiasLabCard({
  filters,
  activeCount,
  onToggleWalk,
  onTogglePrank,
  onResetFilters,
}: BiasLabCardProps) {
  const totalCount = SURVEY_DATA.length;
  const ratio = Math.round((activeCount / totalCount) * 100);
  const hasFilter = filters.excludeWalk || filters.excludePrank;

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-violet-700">미션 3 체험 · 데이터 학습 조건</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            데이터 빼보기 실험실
          </h2>
        </div>
        {hasFilter && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-semibold text-violet-700 hover:bg-violet-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            전체 복원
          </button>
        )}
      </div>

      {/* 현재 학습 데이터 현황 바 */}
      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-baseline justify-between gap-2 text-xs font-semibold">
          <span className="text-slate-700 tabular-nums">
            현재 학습 데이터: {totalCount}명 중{' '}
            <strong className="text-violet-800 font-bold">{activeCount}명</strong> 사용 중
          </span>
          <span className="text-slate-500 tabular-nums">{ratio}%</span>
        </div>
        <div
          className="mt-2 h-2 w-full rounded-full bg-slate-100 overflow-hidden"
          role="progressbar"
          aria-valuenow={activeCount}
          aria-valuemin={0}
          aria-valuemax={totalCount}
          aria-label="현재 학습에 사용 중인 데이터 비율"
        >
          <div
            className={`h-full rounded-full transition-all duration-200 ${
              filters.excludeWalk ? 'bg-rose-500' : 'bg-[#5B3CC4]'
            }`}
            style={{ width: `${ratio}%` }}
          />
        </div>
      </div>

      {/* 토글 1 & 토글 2 */}
      <div className="mt-5 space-y-3">
        <button
          type="button"
          role="switch"
          aria-checked={filters.excludeWalk}
          onClick={onToggleWalk}
          className={`w-full text-left flex items-start justify-between gap-4 p-4 rounded-xl border transition-colors min-h-[68px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
            filters.excludeWalk
              ? 'border-rose-300 bg-rose-50/70'
              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
          }`}
        >
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-900">
              🚶 &apos;도보&apos; 등교 학생 데이터 모두 제외하기
            </div>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              총 {WALK_STUDENT_COUNT}명 제외 · 걷기 등교 학생이 학습에서 사라집니다
            </p>
          </div>
          <span
            aria-hidden="true"
            className={`mt-0.5 relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
              filters.excludeWalk ? 'bg-rose-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                filters.excludeWalk ? 'translate-x-5.5' : 'translate-x-1'
              }`}
            />
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={filters.excludePrank}
          onClick={onTogglePrank}
          className={`w-full text-left flex items-start justify-between gap-4 p-4 rounded-xl border transition-colors min-h-[68px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
            filters.excludePrank
              ? 'border-emerald-300 bg-emerald-50/60'
              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
          }`}
        >
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-900">
              🪄 장난스러운 응답 제외하기
            </div>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              총 {PRANK_STUDENT_COUNT}명 제외 · 순간이동, 공중부양, 마법의 양탄자 등 이상치 제거
            </p>
          </div>
          <span
            aria-hidden="true"
            className={`mt-0.5 relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
              filters.excludePrank ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                filters.excludePrank ? 'translate-x-5.5' : 'translate-x-1'
              }`}
            />
          </span>
        </button>
      </div>
    </section>
  );
}
