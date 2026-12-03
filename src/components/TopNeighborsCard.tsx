import { AlertCircle } from 'lucide-react';
import { NeighborMatch } from '../utils/knn';

interface TopNeighborsCardProps {
  top3: NeighborMatch[];
  predictedScore: number;
}

export function TopNeighborsCard({
  top3,
  predictedScore,
}: TopNeighborsCardProps) {
  const scoreList = top3.map((m) => m.student.preference);

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-violet-700">
            실제 설문 데이터 근거
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            나와 가장 비슷한 친구 TOP 3
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          ({scoreList.join(' + ')}) ÷ {top3.length} = {predictedScore.toFixed(1)}점
        </span>
      </div>

      <div className="mt-4 divide-y divide-slate-100">
        {top3.map((match, idx) => {
          const { student } = match;
          const rank = idx + 1;

          return (
            <article
              key={student.id}
              className={`py-4 first:pt-2 last:pb-1 transition-colors ${
                student.isPrank
                  ? '-mx-3 px-3 rounded-xl bg-rose-50/60 my-1 first:mt-0 border border-rose-200/80'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-xs font-bold text-violet-700 tabular-nums">
                      {rank}순위
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <h3 className="text-[15px] font-bold text-slate-900 tabular-nums">
                      설문 {student.id}번 친구
                    </h3>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      (일치도 {match.similarity}%)
                    </span>
                    {student.isPrank && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>[⚠️ 장난 응답 데이터]</span>
                      </span>
                    )}
                  </div>

                  {/* 조건 메타데이터: 깔끔한 텍스트 + 구분자 */}
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    <span>
                      거리{' '}
                      <strong className="font-semibold text-slate-800">
                        {student.distance}
                      </strong>
                    </span>
                    <span aria-hidden="true" className="mx-2 text-slate-300">
                      ·
                    </span>
                    <span>
                      기상{' '}
                      <strong className="font-semibold text-slate-800">
                        {student.wakeup}
                      </strong>
                    </span>
                    <span aria-hidden="true" className="mx-2 text-slate-300">
                      ·
                    </span>
                    <span>
                      수단{' '}
                      <strong
                        className={`font-semibold ${
                          student.isPrank ? 'text-rose-700' : 'text-slate-800'
                        }`}
                      >
                        {student.transport}
                      </strong>
                    </span>
                  </p>

                  {/* 거리 차이 계산 내역 */}
                  <p className="mt-1 text-xs font-mono text-slate-500 tabular-nums">
                    거리차 {match.distDiff} + 기상차 {match.wakeupDiff} + 수단차{' '}
                    {match.transportDiff} = 총 차이 {match.totalDiff}
                  </p>
                </div>

                {/* 우측 걷기 선호도 점수 */}
                <div className="text-right shrink-0 pl-2">
                  <div className="text-[11px] font-medium text-slate-500">
                    걷기 선호도
                  </div>
                  <div className="mt-0.5 text-xl font-extrabold text-slate-900 tabular-nums">
                    {student.preference}
                    <span className="text-xs font-semibold text-slate-400">
                      {' '}
                      / 5점
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
