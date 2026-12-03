import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { BiasLabCard } from './components/BiasLabCard';
import { ConditionCard } from './components/ConditionCard';
import { ExplainerDrawer } from './components/ExplainerDrawer';
import { PredictionResultCard } from './components/PredictionResultCard';
import { TopNeighborsCard } from './components/TopNeighborsCard';
import {
  DistanceOption,
  TransportCategory,
  WakeupOption,
} from './data/surveyData';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';
import { DataFilters, runKnnPrediction, UserCondition } from './utils/knn';

export default function App() {
  const [condition, setCondition] = useState<UserCondition>({
    distance: '꽤 멀다',
    wakeup: '7시 30분~8시',
    transport: '대중교통',
  });

  const [filters, setFilters] = useState<DataFilters>({
    excludeWalk: false,
    excludePrank: false,
  });

  const [prevScore, setPrevScore] = useState<number | null>(null);
  const [lastChangeLabel, setLastChangeLabel] = useState<string | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  const prediction = useMemo(
    () => runKnnPrediction(condition, filters),
    [condition, filters]
  );

  const commitChange = (
    nextCondition: UserCondition,
    nextFilters: DataFilters,
    changeLabel: string
  ) => {
    setPrevScore(prediction.score);
    setCondition(nextCondition);
    setFilters(nextFilters);
    setLastChangeLabel(changeLabel);
    setPulseKey((k) => k + 1);
  };

  const handleChangeDistance = (distance: DistanceOption) => {
    commitChange(
      { ...condition, distance },
      filters,
      `거리 변경 (${distance})`
    );
  };

  const handleChangeWakeup = (wakeup: WakeupOption, reason?: string) => {
    commitChange(
      { ...condition, wakeup },
      filters,
      reason ? `${reason} (${wakeup})` : `기상 시각 변경 (${wakeup})`
    );
  };

  const handleChangeTransport = (transport: TransportCategory) => {
    commitChange(
      { ...condition, transport },
      filters,
      `등교 수단 변경 (${transport})`
    );
  };

  const handleToggleWalk = () => {
    const next = !filters.excludeWalk;
    commitChange(
      condition,
      { ...filters, excludeWalk: next },
      next ? "'도보' 학생 8명 제외" : "'도보' 학생 8명 복원"
    );
  };

  const handleTogglePrank = () => {
    const next = !filters.excludePrank;
    commitChange(
      condition,
      { ...filters, excludePrank: next },
      next ? '장난 응답 7명 제외' : '장난 응답 7명 복원'
    );
  };

  const handleResetFilters = () => {
    commitChange(
      condition,
      { excludeWalk: false, excludePrank: false },
      '학습 데이터 22명 전체 복원'
    );
  };

  const handleRunPredict = () => {
    setPulseKey((k) => k + 1);
    const resultEl = document.getElementById('prediction-result-card');
    if (resultEl && window.innerWidth < 1024) {
      resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-slate-900 flex flex-col">
      {/* 상단 보라색 헤더 배너 */}
      <header className="bg-gradient-to-r from-[#3B2667] via-[#51368C] to-[#3B2667] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-violet-200 tracking-wide">
              중3 데이터 과학 프로젝트
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              ☀️ 내일의 아침 컨디션(걷기 선호도) 예측기
            </h1>
            <p className="mt-2 text-sm text-violet-100/90 leading-relaxed">
              우리 반 실제 설문 데이터 22명으로 AI의 K-최근접 이웃(KNN, K=3) 원리와 데이터 편향(Data Bias)을 직접 실험해 보세요.
            </p>
          </div>

          <button
            type="button"
            onClick={downloadStandaloneHtml}
            className="self-start sm:self-end inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>단일 HTML 파일 저장</span>
          </button>
        </div>
      </header>

      {/* 메인 대시보드 영역 */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 왼쪽 열: 카드 1 & 카드 2 */}
          <div className="lg:col-span-5 space-y-6">
            <ConditionCard
              condition={condition}
              onChangeDistance={handleChangeDistance}
              onChangeWakeup={handleChangeWakeup}
              onChangeTransport={handleChangeTransport}
              onRunPredict={handleRunPredict}
            />

            <BiasLabCard
              filters={filters}
              activeCount={prediction.activeStudents.length}
              onToggleWalk={handleToggleWalk}
              onTogglePrank={handleTogglePrank}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* 오른쪽 열: 카드 3 & 카드 4 */}
          <div className="lg:col-span-7 space-y-6">
            <PredictionResultCard
              prediction={prediction}
              prevScore={prevScore}
              lastChangeLabel={lastChangeLabel}
              filters={filters}
              pulseKey={pulseKey}
            />

            <TopNeighborsCard
              top3={prediction.top3}
              predictedScore={prediction.score}
            />
          </div>
        </div>

        {/* 하단 접이식 탭 */}
        <ExplainerDrawer condition={condition} prediction={prediction} />
      </main>

      <footer className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
        <span>중학교 3학년 데이터 과학 수업 체험 도구 · K-최근접 이웃(KNN, K=3)</span>
        <span>표본 크기와 데이터 편향이 AI 예측에 미치는 영향을 함께 토론해 보세요.</span>
      </footer>
    </div>
  );
}
