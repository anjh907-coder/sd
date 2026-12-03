import { SURVEY_DATA } from '../data/surveyData';

export function buildStandaloneHtml(): string {
  const dataJson = JSON.stringify(SURVEY_DATA, null, 2);

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>내일의 아침 컨디션(걷기 선호도) 예측기 — 중3 데이터 과학</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
  <style>
    body {
      font-family: "Pretendard Variable", "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
      background-color: #F6F7FB;
      color: #0F172A;
    }
    .tabular-nums { font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="min-h-screen antialiased">
  <!-- 상단 보라색 헤더 배너 -->
  <header class="bg-gradient-to-r from-[#3B2667] via-[#51368C] to-[#3B2667] text-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-8">
      <p class="text-xs sm:text-sm font-medium text-violet-200 tracking-wide">중3 데이터 과학 프로젝트</p>
      <h1 class="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">☀️ 내일의 아침 컨디션(걷기 선호도) 예측기</h1>
      <p class="mt-2 text-sm text-violet-100/90 max-w-2xl">우리 반 실제 설문 데이터 22명을 바탕으로 K-최근접 이웃(KNN, K=3) 원리와 데이터 편향(Data Bias)을 직접 실험해 보세요.</p>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- 왼쪽 열: 카드 1 & 카드 2 -->
      <div class="lg:col-span-5 space-y-6">
        <!-- 카드 1 -->
        <section class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <p class="text-xs font-semibold text-violet-700">미션 1 &amp; 2 체험</p>
          <h2 class="mt-0.5 text-lg font-bold text-slate-900">나의 등교 조건 선택하기</h2>

          <div class="mt-5 space-y-4">
            <div>
              <label for="sel-distance" class="block text-sm font-semibold text-slate-700 mb-1.5">집~학교 거리 <span class="text-xs font-normal text-slate-500">(1~5점 척도)</span></label>
              <select id="sel-distance" class="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500">
                <option value="가깝다">1 · 가깝다</option>
                <option value="꽤 가깝다">2 · 꽤 가깝다</option>
                <option value="적당하다.">3 · 적당하다.</option>
                <option value="꽤 멀다" selected>4 · 꽤 멀다</option>
                <option value="멀다">5 · 멀다</option>
              </select>
            </div>

            <div>
              <label for="sel-wakeup" class="block text-sm font-semibold text-slate-700 mb-1.5">아침 기상 시각 <span class="text-xs font-normal text-slate-500">(1~4점 척도)</span></label>
              <select id="sel-wakeup" class="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500">
                <option value="6시 30분~7시">1 · 6시 30분~7시</option>
                <option value="7시~7시 30분">2 · 7시~7시 30분</option>
                <option value="7시 30분~8시" selected>3 · 7시 30분~8시</option>
                <option value="8시~8시 30분">4 · 8시~8시 30분</option>
              </select>
              <div class="mt-2 grid grid-cols-2 gap-2">
                <button type="button" id="btn-wake-earlier" class="h-10 rounded-lg border border-slate-200 bg-slate-50 hover:bg-violet-50 hover:border-violet-300 hover:text-violet-800 text-xs font-semibold text-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">-30분 앞당기기</button>
                <button type="button" id="btn-wake-later" class="h-10 rounded-lg border border-slate-200 bg-slate-50 hover:bg-violet-50 hover:border-violet-300 hover:text-violet-800 text-xs font-semibold text-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">+30분 늦추기</button>
              </div>
            </div>

            <div>
              <label for="sel-transport" class="block text-sm font-semibold text-slate-700 mb-1.5">주된 등교 수단 <span class="text-xs font-normal text-slate-500">(일치 0 / 불일치 2)</span></label>
              <select id="sel-transport" class="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500">
                <option value="대중교통" selected>대중교통</option>
                <option value="도보">도보</option>
                <option value="부모님 차">부모님 차</option>
                <option value="스쿨버스/셔틀버스">스쿨버스/셔틀버스</option>
                <option value="기타(장난 응답 포함)">기타(장난 응답 포함)</option>
              </select>
            </div>

            <button type="button" id="btn-predict" class="w-full h-12 rounded-xl bg-[#5B3CC4] hover:bg-[#4B2FA8] active:scale-[0.99] text-white font-semibold text-sm shadow-sm transition">
              🔍 비슷한 친구 찾고 점수 예측하기
            </button>
          </div>
        </section>

        <!-- 카드 2 -->
        <section class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="text-xs font-semibold text-violet-700">미션 3 체험</p>
              <h2 class="mt-0.5 text-lg font-bold text-slate-900">데이터 빼보기 실험실</h2>
            </div>
            <button type="button" id="btn-reset-filters" class="hidden text-xs font-semibold text-violet-700 hover:underline">전체 복원</button>
          </div>

          <div class="mt-4 rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span id="training-count-text" class="tabular-nums">현재 학습 데이터: 22명 중 22명 사용 중</span>
              <span id="training-percent-text" class="tabular-nums text-violet-700">100%</span>
            </div>
            <div class="mt-2 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
              <div id="training-bar" class="h-full bg-[#5B3CC4] transition-all duration-200" style="width: 100%"></div>
            </div>
          </div>

          <div class="mt-4 space-y-3">
            <label class="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-violet-300 cursor-pointer transition-colors">
              <div class="text-sm">
                <div class="font-semibold text-slate-900">🚶 '도보' 등교 학생 데이터 모두 제외하기</div>
                <p class="text-xs text-slate-500 mt-0.5">총 8명 제외 · 걷기 등교 학생이 학습에서 사라집니다</p>
              </div>
              <input type="checkbox" id="chk-exclude-walk" class="mt-1 h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500 shrink-0" />
            </label>

            <label class="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-violet-300 cursor-pointer transition-colors">
              <div class="text-sm">
                <div class="font-semibold text-slate-900">🪄 장난스러운 응답 제외하기</div>
                <p class="text-xs text-slate-500 mt-0.5">총 7명 제외 · 순간이동, 공중부양, 마법의 양탄자 등 이상치 제거</p>
              </div>
              <input type="checkbox" id="chk-exclude-prank" class="mt-1 h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500 shrink-0" />
            </label>
          </div>
        </section>
      </div>

      <!-- 오른쪽 열: 카드 3 & 카드 4 -->
      <div class="lg:col-span-7 space-y-6">
        <!-- 카드 3 -->
        <section id="result-card" class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p class="text-xs font-semibold text-violet-700">K-최근접 이웃 (K=3)</p>
              <h2 class="mt-0.5 text-lg font-bold text-slate-900">AI 예측 결과</h2>
            </div>
            <div id="diff-indicator" class="text-xs font-semibold text-slate-500 tabular-nums">조건을 바꾸면 직전 점수와 비교됩니다</div>
          </div>

          <div class="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <div class="flex items-baseline gap-1.5">
                <span id="score-value" class="text-5xl font-extrabold tracking-tight text-slate-900 tabular-nums">2.0</span>
                <span class="text-lg font-semibold text-slate-400 tabular-nums">/ 5.0점</span>
              </div>
              <p id="status-label" class="mt-2 text-sm font-bold text-violet-800"></p>
              <p id="status-desc" class="mt-0.5 text-sm text-slate-600"></p>
            </div>
            <div class="sm:w-44 shrink-0">
              <div class="flex justify-between text-xs text-slate-500 mb-1 tabular-nums">
                <span>1점 (비선호)</span>
                <span>5점 (매우 선호)</span>
              </div>
              <div class="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                <div id="score-bar" class="h-full bg-[#5B3CC4] rounded-full transition-all duration-200" style="width: 40%"></div>
              </div>
            </div>
          </div>

          <!-- 동적 노란색/경고 안내 박스 -->
          <div id="bias-box" class="mt-5 rounded-xl border p-4 text-sm leading-relaxed">
            <p id="bias-title" class="font-bold"></p>
            <p id="bias-body" class="mt-1"></p>
          </div>
        </section>

        <!-- 카드 4 -->
        <section class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div class="flex items-center justify-between gap-2">
            <div>
              <p class="text-xs font-semibold text-violet-700">예측 근거 데이터</p>
              <h2 class="mt-0.5 text-lg font-bold text-slate-900">나와 가장 비슷한 친구 TOP 3</h2>
            </div>
            <span id="calc-formula" class="text-xs font-mono text-slate-500 tabular-nums"></span>
          </div>

          <div id="top3-list" class="mt-4 space-y-3"></div>
        </section>
      </div>
    </div>

    <!-- 하단 접이식 탭 -->
    <section class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <button type="button" id="btn-toggle-drawer" class="w-full flex items-center justify-between px-5 sm:px-6 py-4 text-left hover:bg-slate-50 transition-colors">
        <span class="font-bold text-slate-900 text-base">📊 AI의 예측 원리 &amp; 전체 설문 데이터 보기</span>
        <span id="drawer-chevron" class="text-sm font-semibold text-violet-700">펼쳐보기 ▼</span>
      </button>

      <div id="drawer-body" class="hidden border-t border-slate-200 px-5 sm:px-6 py-5">
        <div class="inline-flex p-1 rounded-xl bg-slate-100 gap-1 mb-5">
          <button type="button" id="tab-btn-knn" class="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white text-slate-900 shadow-sm">AI는 어떻게 예측할까? (KNN 원리)</button>
          <button type="button" id="tab-btn-data" class="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900">우리 반 22명 원본 데이터 표</button>
        </div>

        <div id="tab-panel-knn" class="space-y-4 text-sm text-slate-700 leading-relaxed">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
              <p class="font-bold text-slate-900">1단계. 조건을 숫자로 바꾸기</p>
              <p class="mt-1.5 text-xs text-slate-600">AI는 글자를 바로 계산하지 못해요. 거리(1~5점), 기상 시각(1~4점)을 숫자로 변환하고, 등교 수단은 같으면 0, 다르면 2로 계산합니다.</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
              <p class="font-bold text-slate-900">2단계. 가장 가까운 3명 찾기</p>
              <p class="mt-1.5 text-xs text-slate-600">학습 중인 모든 친구와 나의 숫자 차이(|거리차| + |기상차| + 수단차)를 더해 총 차이가 가장 작은 3명(K=3)을 고릅니다.</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
              <p class="font-bold text-slate-900">3단계. 3명의 선호도 평균 내기</p>
              <p class="mt-1.5 text-xs text-slate-600">선발된 TOP 3 친구의 '걷기 선호도' 점수를 모두 더해 3으로 나눈 평균이 바로 내일의 예측 점수입니다.</p>
            </div>
          </div>
          <div id="live-formula-box" class="rounded-xl bg-violet-50 border border-violet-200/70 p-4 text-xs sm:text-sm text-violet-950 font-medium tabular-nums"></div>
        </div>

        <div id="tab-panel-data" class="hidden overflow-x-auto">
          <table class="w-full text-left border-collapse text-sm tabular-nums">
            <thead>
              <tr class="border-b border-slate-200 text-xs text-slate-500">
                <th class="py-2.5 px-3 font-semibold">번호</th>
                <th class="py-2.5 px-3 font-semibold">집~학교 거리</th>
                <th class="py-2.5 px-3 font-semibold">아침 기상 시각</th>
                <th class="py-2.5 px-3 font-semibold">주된 등교 수단</th>
                <th class="py-2.5 px-3 font-semibold text-right">걷기 선호도</th>
                <th class="py-2.5 px-3 font-semibold">상태</th>
              </tr>
            </thead>
            <tbody id="raw-data-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>
    </section>
  </main>

  <script>
    const SURVEY_DATA = ${dataJson};
    const DISTANCE_SCORE = { '가깝다': 1, '꽤 가깝다': 2, '적당하다.': 3, '꽤 멀다': 4, '멀다': 5 };
    const WAKEUP_LIST = ['6시 30분~7시', '7시~7시 30분', '7시 30분~8시', '8시~8시 30분'];
    const WAKEUP_SCORE = { '6시 30분~7시': 1, '7시~7시 30분': 2, '7시 30분~8시': 3, '8시~8시 30분': 4 };

    let prevScore = null;
    let currentScore = null;

    const selDist = document.getElementById('sel-distance');
    const selWake = document.getElementById('sel-wakeup');
    const selTrans = document.getElementById('sel-transport');
    const btnEarlier = document.getElementById('btn-wake-earlier');
    const btnLater = document.getElementById('btn-wake-later');
    const btnPredict = document.getElementById('btn-predict');
    const chkWalk = document.getElementById('chk-exclude-walk');
    const chkPrank = document.getElementById('chk-exclude-prank');
    const btnResetFilters = document.getElementById('btn-reset-filters');

    function isSameTransport(selected, student) {
      if (selected === '스쿨버스/셔틀버스') return student.transport === '스쿨버스' || student.transport === '셔틀버스';
      if (selected === '기타(장난 응답 포함)') return student.isPrank;
      return student.transport === selected;
    }

    function getStatusInfo(score) {
      if (score >= 4.2) return ['상쾌한 아침 걷기 선호파', '아침에 걸어서 등교하는 걸 꽤 좋아하고 즐기는 컨디션으로 예측됐어요.'];
      if (score >= 3.2) return ['걷기 긍정형 컨디션', '날씨나 컨디션이 괜찮다면 기분 좋게 걸어갈 수 있는 편으로 예측됐어요.'];
      if (score >= 2.2) return ['상황 따라 다른 보통형', '걷기와 탈것 사이에서 그날의 피로도나 시간에 따라 결정할 가능성이 커요.'];
      return ['걷기 부담 · 탈것 선호형', '아침에는 걷기보다 버스나 차 등 빠르고 편한 이동 수단을 훨씬 선호할 것 같아요.'];
    }

    function render(recordDiff) {
      const excludeWalk = chkWalk.checked;
      const excludePrank = chkPrank.checked;
      const userDist = selDist.value;
      const userWake = selWake.value;
      const userTrans = selTrans.value;

      const wakeIdx = WAKEUP_LIST.indexOf(userWake);
      btnEarlier.disabled = wakeIdx <= 0;
      btnLater.disabled = wakeIdx >= WAKEUP_LIST.length - 1;
      btnResetFilters.classList.toggle('hidden', !excludeWalk && !excludePrank);

      const active = SURVEY_DATA.filter(s => !(excludeWalk && s.transport === '도보') && !(excludePrank && s.isPrank));
      const pct = Math.round((active.length / SURVEY_DATA.length) * 100);
      document.getElementById('training-count-text').textContent = '현재 학습 데이터: 22명 중 ' + active.length + '명 사용 중';
      document.getElementById('training-percent-text').textContent = pct + '%';
      document.getElementById('training-bar').style.width = pct + '%';

      const matches = active.map(s => {
        const dDist = Math.abs(DISTANCE_SCORE[userDist] - DISTANCE_SCORE[s.distance]);
        const dWake = Math.abs(WAKEUP_SCORE[userWake] - WAKEUP_SCORE[s.wakeup]);
        const dTrans = isSameTransport(userTrans, s) ? 0 : 2;
        const totalDiff = dDist + dWake + dTrans;
        const similarity = Math.round(Math.max(0, (1 - totalDiff / 9) * 100));
        return { student: s, dDist, dWake, dTrans, totalDiff, similarity };
      }).sort((a, b) => a.totalDiff !== b.totalDiff ? a.totalDiff - b.totalDiff : a.student.id - b.student.id);

      const top3 = matches.slice(0, 3);
      const nextScore = Number((top3.reduce((acc, m) => acc + m.student.preference, 0) / top3.length).toFixed(1));

      if (recordDiff && currentScore !== null) {
        prevScore = currentScore;
      }
      currentScore = nextScore;

      document.getElementById('score-value').textContent = nextScore.toFixed(1);
      document.getElementById('score-bar').style.width = ((nextScore / 5) * 100) + '%';
      const [label, desc] = getStatusInfo(nextScore);
      document.getElementById('status-label').textContent = label;
      document.getElementById('status-desc').textContent = desc;

      const diffEl = document.getElementById('diff-indicator');
      if (prevScore === null) {
        diffEl.className = 'text-xs font-semibold text-slate-500 tabular-nums';
        diffEl.textContent = '조건이나 필터를 바꾸면 직전 점수와 비교됩니다';
      } else {
        const delta = Number((nextScore - prevScore).toFixed(1));
        if (delta > 0) {
          diffEl.className = 'text-xs font-bold text-emerald-700 tabular-nums';
          diffEl.textContent = '이전(' + prevScore.toFixed(1) + '점)보다 +' + delta.toFixed(1) + '점 상승 ▲';
        } else if (delta < 0) {
          diffEl.className = 'text-xs font-bold text-rose-700 tabular-nums';
          diffEl.textContent = '이전(' + prevScore.toFixed(1) + '점)보다 ' + delta.toFixed(1) + '점 하락 ▼';
        } else {
          diffEl.className = 'text-xs font-semibold text-slate-600 tabular-nums';
          diffEl.textContent = '이전(' + prevScore.toFixed(1) + '점)과 동일 (0.0점 변화)';
        }
      }

      const prankInTop3 = top3.filter(m => m.student.isPrank).length;
      const biasBox = document.getElementById('bias-box');
      const biasTitle = document.getElementById('bias-title');
      const biasBody = document.getElementById('bias-body');
      if (excludeWalk) {
        biasBox.className = 'mt-5 rounded-xl border border-rose-200 bg-rose-50/90 text-rose-950 p-4 text-sm leading-relaxed';
        biasTitle.textContent = '⚠️ 데이터 편향 발생! 도보 학생(8명) 데이터 삭제됨';
        biasBody.textContent = excludePrank
          ? '도보 학생(8명) 데이터가 모두 삭제되어, 걷기를 좋아하는 학생의 특성이 AI 판단에서 사라졌습니다. 장난 응답까지 제외되어 학습 표본이 단 ' + active.length + '명으로 축소되었습니다.'
          : '도보 학생(8명) 데이터가 모두 삭제되어, 걷기를 좋아하는 학생의 특성이 AI 판단에서 사라졌습니다. 남은 ' + active.length + '명 중 절반(7명)이 장난 응답이라 왜곡이 커집니다.';
      } else if (excludePrank) {
        biasBox.className = 'mt-5 rounded-xl border border-emerald-200 bg-emerald-50/80 text-emerald-950 p-4 text-sm leading-relaxed';
        biasTitle.textContent = '✅ 이상치 정제 완료 (장난 응답 7명 제외)';
        biasBody.textContent = '순간이동·공중부양 같은 장난 응답 7명을 제거해 실제 등교 응답 ' + active.length + '명으로 학습했습니다. 표본이 적다는 한계는 여전히 기억해 주세요.';
      } else {
        biasBox.className = 'mt-5 rounded-xl border border-amber-200 bg-amber-50/90 text-amber-950 p-4 text-sm leading-relaxed';
        biasTitle.textContent = '⚠️ 데이터 편향 및 이상치 주의 (전체 22명 원본 학습 중)';
        biasBody.textContent = prankInTop3 > 0
          ? '현재 표본이 22명으로 적고 약 32%(7명)가 장난 응답입니다. 지금 TOP 3에도 장난 응답 친구가 ' + prankInTop3 + '명 포함되어 예측이 왜곡되고 있어요.'
          : '현재 표본이 22명으로 적고 약 32%(7명)의 장난 응답이 포함되어 있어 조건에 따라 예측이 왜곡될 수 있습니다.';
      }

      const prefs = top3.map(m => m.student.preference);
      document.getElementById('calc-formula').textContent = '(' + prefs.join(' + ') + ') ÷ 3 = ' + nextScore.toFixed(1) + '점';
      document.getElementById('live-formula-box').textContent = '현재 계산식: TOP 3 친구(' + top3.map(m => '설문 ' + m.student.id + '번').join(', ') + ')의 선호도 평균 = (' + prefs.join(' + ') + ') ÷ 3 = ' + nextScore.toFixed(1) + '점';

      const top3List = document.getElementById('top3-list');
      top3List.innerHTML = top3.map((m, i) => {
        const prankTag = m.student.isPrank ? '<span class="ml-2 text-xs font-bold text-rose-700">[⚠️ 장난 응답 데이터]</span>' : '';
        const cardStyle = m.student.isPrank ? 'border-rose-200 bg-rose-50/50' : 'border-slate-200 bg-slate-50/50';
        return '<div class="rounded-xl border ' + cardStyle + ' p-4 flex items-center justify-between gap-4">' +
          '<div class="min-w-0">' +
            '<div class="flex flex-wrap items-center gap-x-2 gap-y-1">' +
              '<span class="text-xs font-bold text-violet-700">' + (i + 1) + '순위</span>' +
              '<span class="text-sm font-bold text-slate-900">설문 ' + m.student.id + '번 친구</span>' +
              '<span class="text-xs font-semibold text-slate-500 tabular-nums">(일치도 ' + m.similarity + '%)</span>' +
              prankTag +
            '</div>' +
            '<div class="mt-1.5 text-xs sm:text-sm text-slate-600">' +
              '거리: <strong class="font-semibold text-slate-800">' + m.student.distance + '</strong> · 기상: <strong class="font-semibold text-slate-800">' + m.student.wakeup + '</strong> · 수단: <strong class="font-semibold text-slate-800">' + m.student.transport + '</strong>' +
            '</div>' +
            '<div class="mt-1 text-xs text-slate-500 tabular-nums">거리차 ' + m.dDist + ' + 기상차 ' + m.dWake + ' + 수단차 ' + m.dTrans + ' = 총 차이 ' + m.totalDiff + '</div>' +
          '</div>' +
          '<div class="text-right shrink-0">' +
            '<div class="text-[11px] font-medium text-slate-500">걷기 선호도</div>' +
            '<div class="text-xl font-extrabold text-slate-900 tabular-nums">' + m.student.preference + '<span class="text-xs font-semibold text-slate-400"> / 5점</span></div>' +
          '</div>' +
        '</div>';
      }).join('');

      const top3Ids = new Set(top3.map(m => m.student.id));
      const tbody = document.getElementById('raw-data-tbody');
      tbody.innerHTML = SURVEY_DATA.map(s => {
        const excluded = (excludeWalk && s.transport === '도보') || (excludePrank && s.isPrank);
        const isTop = top3Ids.has(s.id);
        const rowClass = excluded ? 'opacity-40 line-through bg-slate-50/70' : isTop ? 'bg-violet-50/70 font-medium' : 'hover:bg-slate-50';
        const statusText = excluded ? '제외됨' : isTop ? 'TOP 3 선정' : s.isPrank ? '⚠️ 장난 응답' : '학습 포함';
        return '<tr class="' + rowClass + '">' +
          '<td class="py-2.5 px-3 font-semibold">' + s.id + '번</td>' +
          '<td class="py-2.5 px-3">' + s.distance + '</td>' +
          '<td class="py-2.5 px-3">' + s.wakeup + '</td>' +
          '<td class="py-2.5 px-3">' + s.transport + '</td>' +
          '<td class="py-2.5 px-3 text-right font-bold">' + s.preference + '점</td>' +
          '<td class="py-2.5 px-3 text-xs ' + (s.isPrank && !excluded ? 'text-rose-700 font-bold' : isTop ? 'text-violet-700 font-bold' : 'text-slate-500') + '">' + statusText + '</td>' +
        '</tr>';
      }).join('');
    }

    selDist.addEventListener('change', () => render(true));
    selWake.addEventListener('change', () => render(true));
    selTrans.addEventListener('change', () => render(true));
    chkWalk.addEventListener('change', () => render(true));
    chkPrank.addEventListener('change', () => render(true));
    btnEarlier.addEventListener('click', () => {
      const idx = WAKEUP_LIST.indexOf(selWake.value);
      if (idx > 0) { selWake.value = WAKEUP_LIST[idx - 1]; render(true); }
    });
    btnLater.addEventListener('click', () => {
      const idx = WAKEUP_LIST.indexOf(selWake.value);
      if (idx < WAKEUP_LIST.length - 1) { selWake.value = WAKEUP_LIST[idx + 1]; render(true); }
    });
    btnPredict.addEventListener('click', () => {
      render(false);
      document.getElementById('result-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    btnResetFilters.addEventListener('click', () => {
      chkWalk.checked = false;
      chkPrank.checked = false;
      render(true);
    });

    const btnDrawer = document.getElementById('btn-toggle-drawer');
    const drawerBody = document.getElementById('drawer-body');
    const drawerChevron = document.getElementById('drawer-chevron');
    btnDrawer.addEventListener('click', () => {
      const hidden = drawerBody.classList.toggle('hidden');
      drawerChevron.textContent = hidden ? '펼쳐보기 ▼' : '접기 ▲';
    });

    const tabBtnKnn = document.getElementById('tab-btn-knn');
    const tabBtnData = document.getElementById('tab-btn-data');
    const panelKnn = document.getElementById('tab-panel-knn');
    const panelData = document.getElementById('tab-panel-data');
    tabBtnKnn.addEventListener('click', () => {
      panelKnn.classList.remove('hidden'); panelData.classList.add('hidden');
      tabBtnKnn.className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white text-slate-900 shadow-sm';
      tabBtnData.className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900';
    });
    tabBtnData.addEventListener('click', () => {
      panelData.classList.remove('hidden'); panelKnn.classList.add('hidden');
      tabBtnData.className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white text-slate-900 shadow-sm';
      tabBtnKnn.className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900';
    });

    render(false);
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'morning-walking-predictor-knn.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
