import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  DISTANCE_OPTIONS,
  DISTANCE_SCORE,
  DistanceOption,
  TRANSPORT_OPTIONS,
  TransportCategory,
  WAKEUP_OPTIONS,
  WAKEUP_SCORE,
  WakeupOption,
} from '../data/surveyData';
import { UserCondition } from '../utils/knn';

interface ConditionCardProps {
  condition: UserCondition;
  onChangeDistance: (distance: DistanceOption) => void;
  onChangeWakeup: (wakeup: WakeupOption, reason?: string) => void;
  onChangeTransport: (transport: TransportCategory) => void;
  onRunPredict: () => void;
}

export function ConditionCard({
  condition,
  onChangeDistance,
  onChangeWakeup,
  onChangeTransport,
  onRunPredict,
}: ConditionCardProps) {
  const wakeIndex = WAKEUP_OPTIONS.indexOf(condition.wakeup);
  const canMoveEarlier = wakeIndex > 0;
  const canMoveLater = wakeIndex < WAKEUP_OPTIONS.length - 1;

  const handleEarlier = () => {
    if (canMoveEarlier) {
      onChangeWakeup(WAKEUP_OPTIONS[wakeIndex - 1], '기상 시각 -30분 앞당김');
    }
  };

  const handleLater = () => {
    if (canMoveLater) {
      onChangeWakeup(WAKEUP_OPTIONS[wakeIndex + 1], '기상 시각 +30분 늦춤');
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-violet-700">미션 1 · 미션 2 체험</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            나의 등교 조건 선택하기
          </h2>
        </div>
        <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
          실시간 계산
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {/* 집~학교 거리 */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label
              htmlFor="select-distance"
              className="text-sm font-semibold text-slate-800"
            >
              집~학교 거리
            </label>
            <span className="text-xs text-slate-500 tabular-nums">
              현재 수치 {DISTANCE_SCORE[condition.distance]} / 5점
            </span>
          </div>
          <select
            id="select-distance"
            value={condition.distance}
            onChange={(e) => onChangeDistance(e.target.value as DistanceOption)}
            className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 transition-colors hover:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-600"
          >
            {DISTANCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {DISTANCE_SCORE[opt]}점 · {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 아침 기상 시각 + -30분 / +30분 퀵 버튼 */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label
              htmlFor="select-wakeup"
              className="text-sm font-semibold text-slate-800"
            >
              아침 기상 시각
            </label>
            <span className="text-xs text-slate-500 tabular-nums">
              현재 수치 {WAKEUP_SCORE[condition.wakeup]} / 4점
            </span>
          </div>
          <select
            id="select-wakeup"
            value={condition.wakeup}
            onChange={(e) =>
              onChangeWakeup(e.target.value as WakeupOption, '기상 시각 변경')
            }
            className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 transition-colors hover:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-600"
          >
            {WAKEUP_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {WAKEUP_SCORE[opt]}점 · {opt}
              </option>
            ))}
          </select>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleEarlier}
              disabled={!canMoveEarlier}
              className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:border-violet-300 hover:text-violet-800 active:scale-[0.98] transition-all disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
              -30분 앞당기기
            </button>
            <button
              type="button"
              onClick={handleLater}
              disabled={!canMoveLater}
              className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:border-violet-300 hover:text-violet-800 active:scale-[0.98] transition-all disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap"
            >
              +30분 늦추기
              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>

        {/* 주된 등교 수단 */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label
              htmlFor="select-transport"
              className="text-sm font-semibold text-slate-800"
            >
              주된 등교 수단
            </label>
            <span className="text-xs text-slate-500">같으면 0 · 다르면 2</span>
          </div>
          <select
            id="select-transport"
            value={condition.transport}
            onChange={(e) =>
              onChangeTransport(e.target.value as TransportCategory)
            }
            className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 transition-colors hover:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-600"
          >
            {TRANSPORT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onRunPredict}
          className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#5B3CC4] hover:bg-[#4C30AD] active:scale-[0.99] text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 whitespace-nowrap"
        >
          <Search className="w-4 h-4 shrink-0" />
          <span>비슷한 친구 찾고 점수 예측하기</span>
        </button>
      </div>
    </section>
  );
}
