import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  DISTANCE_OPTIONS,
  DISTANCE_SCORE,
  SURVEY_DATA,
  WAKEUP_OPTIONS,
  WAKEUP_SCORE,
} from '../data/surveyData';
import { PredictionResult, UserCondition } from '../utils/knn';
import { KnnScatterPlot } from './KnnScatterPlot';

interface ExplainerDrawerProps {
  condition: UserCondition;
  prediction: PredictionResult;
}

type ActiveTab = 'knn' | 'data';

export function ExplainerDrawer({
  condition,
  prediction,
}: ExplainerDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('knn');

  const top3Ids = new Set(prediction.top3.map((m) => m.student.id));
  const matchById = new Map(prediction.allMatches.map((m) => [m.student.id, m]));

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-slate-50/80 transition-colors min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500"
      >
        <div>
          <span className="text-base font-bold text-slate-900">
            📊 AI의 예측 원리 &amp; 전체 설문 데이터 보기
          </span>
          <p className="mt-0.5 text-xs text-slate-500">
            KNN 거리 계산 공식, 2차원 이웃 분포도, 우리 반 22명 원본 설문 표를 확인해 보세요
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 whitespace-nowrap shrink-0">
          <span>{isOpen ? '접기' : '펼쳐보기'}</span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-slate-200 px-5 sm:px-6 py-5">
          {/* 탭 전환 컨트롤 */}
          <div
            role="tablist"
            aria-label="예측 원리 및 원본 데이터 탭"
            className="inline-flex flex-wrap p-1 rounded-xl bg-slate-100 gap-1 mb-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'knn'}
              onClick={() => setActiveTab('knn')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                activeTab === 'knn'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              AI는 어떻게 예측할까? (KNN 원리)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'data'}
              onClick={() => setActiveTab('data')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                activeTab === 'data'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              우리 반 22명 원본 데이터 표
            </button>
          </div>

          {activeTab === 'knn' ? (
            <div className="space-y-5">
              {/* 3단계 원리 설명 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4">
                  <p className="text-xs font-bold text-violet-700">1단계</p>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    설문 문자를 숫자로 바꾸기
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    거리({DISTANCE_OPTIONS.map((d) => `${d}=${DISTANCE_SCORE[d]}`).join(', ')})와
                    기상 시각({WAKEUP_OPTIONS.map((w) => `${w}=${WAKEUP_SCORE[w]}`).join(', ')})을
                    숫자로 바꿉니다. 등교 수단은 같으면 0, 다르면 2로 계산해요.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4">
                  <p className="text-xs font-bold text-violet-700">2단계</p>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    가장 가까운 3명(K=3) 선발
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    학습 중인 모든 친구와 나의 숫자 차이(|거리차| + |기상차| + 수단차)를 구해,
                    총 차이가 가장 작고 일치도(%)가 높은 3명을 뽑습니다.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4">
                  <p className="text-xs font-bold text-violet-700">3단계</p>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    TOP 3 선호도의 평균 계산
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    지금 뽑힌{' '}
                    <strong className="font-semibold text-slate-800">
                      {prediction.top3
                        .map((m) => `설문 ${m.student.id}번`)
                        .join(', ')}
                    </strong>{' '}
                    친구의 걷기 선호도 평균은{' '}
                    <span className="font-mono font-bold text-violet-800 tabular-nums">
                      ({prediction.top3.map((m) => m.student.preference).join(' + ')}) ÷ 3 ={' '}
                      {prediction.score.toFixed(1)}점
                    </span>
                    입니다.
                  </p>
                </div>
              </div>

              {/* 2차원 인터랙티브 시각화 */}
              <KnnScatterPlot condition={condition} prediction={prediction} />
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-500">
                <span>
                  제외된 데이터는 취소선으로 흐리게 표시되며, 현재 TOP 3에 뽑힌 친구는 보라색으로 강조됩니다.
                </span>
                <span className="font-semibold text-slate-700 tabular-nums">
                  전체 22명 · 학습 포함 {prediction.activeStudents.length}명 · 제외{' '}
                  {prediction.excludedIds.size}명
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="py-3 px-3.5 font-semibold whitespace-nowrap">번호</th>
                      <th className="py-3 px-3.5 font-semibold whitespace-nowrap">집~학교 거리</th>
                      <th className="py-3 px-3.5 font-semibold whitespace-nowrap">아침 기상 시각</th>
                      <th className="py-3 px-3.5 font-semibold whitespace-nowrap">주된 등교 수단</th>
                      <th className="py-3 px-3.5 font-semibold text-right whitespace-nowrap">걷기 선호도</th>
                      <th className="py-3 px-3.5 font-semibold text-right whitespace-nowrap">일치도</th>
                      <th className="py-3 px-3.5 font-semibold whitespace-nowrap">학습 상태</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SURVEY_DATA.map((student) => {
                      const excluded = prediction.excludedIds.has(student.id);
                      const isTop = top3Ids.has(student.id);
                      const match = matchById.get(student.id);

                      return (
                        <tr
                          key={student.id}
                          className={
                            excluded
                              ? 'bg-slate-50/70 text-slate-400 line-through opacity-50'
                              : isTop
                              ? 'bg-violet-50/70 text-slate-900 font-medium'
                              : 'hover:bg-slate-50/70 text-slate-700'
                          }
                        >
                          <td className="py-2.5 px-3.5 font-semibold whitespace-nowrap">
                            {student.id}번
                          </td>
                          <td className="py-2.5 px-3.5 whitespace-nowrap">
                            {student.distance}
                          </td>
                          <td className="py-2.5 px-3.5 whitespace-nowrap">
                            {student.wakeup}
                          </td>
                          <td
                            className={`py-2.5 px-3.5 whitespace-nowrap ${
                              student.isPrank && !excluded
                                ? 'text-rose-700 font-semibold'
                                : ''
                            }`}
                          >
                            {student.transport}
                          </td>
                          <td className="py-2.5 px-3.5 text-right font-bold whitespace-nowrap">
                            {student.preference}점
                          </td>
                          <td className="py-2.5 px-3.5 text-right font-mono text-xs whitespace-nowrap">
                            {excluded || !match ? '—' : `${match.similarity}%`}
                          </td>
                          <td className="py-2.5 px-3.5 text-xs whitespace-nowrap">
                            {excluded ? (
                              <span className="text-slate-400">제외됨</span>
                            ) : isTop ? (
                              <span className="font-bold text-violet-700">
                                TOP 3 선정{student.isPrank ? ' · ⚠️ 장난 응답' : ''}
                              </span>
                            ) : student.isPrank ? (
                              <span className="font-semibold text-rose-700">
                                ⚠️ 장난 응답
                              </span>
                            ) : (
                              <span className="text-slate-500">학습 포함</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
