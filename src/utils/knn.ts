import {
  DISTANCE_SCORE,
  DistanceOption,
  StudentRecord,
  SURVEY_DATA,
  TransportCategory,
  WAKEUP_SCORE,
  WakeupOption,
} from '../data/surveyData';

export interface UserCondition {
  distance: DistanceOption;
  wakeup: WakeupOption;
  transport: TransportCategory;
}

export interface DataFilters {
  excludeWalk: boolean;
  excludePrank: boolean;
}

export interface NeighborMatch {
  student: StudentRecord;
  distDiff: number;
  wakeupDiff: number;
  transportDiff: number;
  totalDiff: number;
  similarity: number;
}

export interface PredictionResult {
  score: number;
  top3: NeighborMatch[];
  activeStudents: StudentRecord[];
  excludedIds: Set<number>;
  allMatches: NeighborMatch[];
}

export const MAX_TOTAL_DIFF = 9; // max dist diff (4) + max wakeup diff (3) + max transport diff (2)

export function isSameTransport(
  selected: TransportCategory,
  student: StudentRecord
): boolean {
  if (selected === '대중교통') return student.transport === '대중교통';
  if (selected === '도보') return student.transport === '도보';
  if (selected === '부모님 차') return student.transport === '부모님 차';
  if (selected === '스쿨버스/셔틀버스') {
    return student.transport === '스쿨버스' || student.transport === '셔틀버스';
  }
  if (selected === '기타(장난 응답 포함)') {
    return student.isPrank;
  }
  return student.transport === selected;
}

export function isStudentExcluded(
  student: StudentRecord,
  filters: DataFilters
): boolean {
  if (filters.excludeWalk && student.transport === '도보') return true;
  if (filters.excludePrank && student.isPrank) return true;
  return false;
}

export function runKnnPrediction(
  condition: UserCondition,
  filters: DataFilters
): PredictionResult {
  const excludedIds = new Set<number>();
  const activeStudents: StudentRecord[] = [];

  for (const student of SURVEY_DATA) {
    if (isStudentExcluded(student, filters)) {
      excludedIds.add(student.id);
    } else {
      activeStudents.push(student);
    }
  }

  const userDistVal = DISTANCE_SCORE[condition.distance];
  const userWakeVal = WAKEUP_SCORE[condition.wakeup];

  const allMatches: NeighborMatch[] = activeStudents.map((student) => {
    const distDiff = Math.abs(userDistVal - DISTANCE_SCORE[student.distance]);
    const wakeupDiff = Math.abs(userWakeVal - WAKEUP_SCORE[student.wakeup]);
    const transportDiff = isSameTransport(condition.transport, student) ? 0 : 2;
    const totalDiff = distDiff + wakeupDiff + transportDiff;
    const similarity = Math.round(
      Math.max(0, (1 - totalDiff / MAX_TOTAL_DIFF) * 100)
    );

    return {
      student,
      distDiff,
      wakeupDiff,
      transportDiff,
      totalDiff,
      similarity,
    };
  });

  allMatches.sort((a, b) => {
    if (a.totalDiff !== b.totalDiff) return a.totalDiff - b.totalDiff;
    return a.student.id - b.student.id;
  });

  const top3 = allMatches.slice(0, 3);
  const rawAvg =
    top3.length > 0
      ? top3.reduce((sum, item) => sum + item.student.preference, 0) / top3.length
      : 0;
  const score = Number(rawAvg.toFixed(1));

  return {
    score,
    top3,
    activeStudents,
    excludedIds,
    allMatches,
  };
}

export interface ScoreFeedback {
  label: string;
  description: string;
  tone: 'high' | 'mid' | 'low';
}

export function getScoreFeedback(score: number): ScoreFeedback {
  if (score >= 4.2) {
    return {
      label: '상쾌한 아침 걷기 선호파',
      description: '아침에 걸어서 등교하는 걸 꽤 좋아하고 즐기는 컨디션으로 예측됐어요.',
      tone: 'high',
    };
  }
  if (score >= 3.2) {
    return {
      label: '걷기 긍정형 컨디션',
      description: '날씨나 컨디션이 괜찮다면 기분 좋게 걸어갈 수 있는 편으로 예측됐어요.',
      tone: 'high',
    };
  }
  if (score >= 2.2) {
    return {
      label: '상황 따라 다른 보통형',
      description: '걷기와 탈것 사이에서 그날의 피로도나 시간에 따라 결정할 가능성이 커요.',
      tone: 'mid',
    };
  }
  return {
    label: '걷기 부담 · 탈것 선호형',
    description: '아침에는 걷기보다 버스나 차 등 빠르고 편한 이동 수단을 훨씬 선호할 것 같아요.',
    tone: 'low',
  };
}

export interface BiasNotice {
  title: string;
  body: string;
  severity: 'danger' | 'warning' | 'clean';
}

export function getBiasNotice(
  filters: DataFilters,
  activeCount: number,
  top3PrankCount: number
): BiasNotice {
  if (filters.excludeWalk && filters.excludePrank) {
    return {
      title: '⚠️ 데이터 편향 발생! (도보 8명 제외 + 표본 급감)',
      body: `도보 학생(8명) 데이터가 모두 삭제되어, 걷기를 좋아하는 학생의 특성이 AI 판단에서 사라졌습니다. 여기에 장난 응답(7명)까지 빠져 학습 데이터가 단 ${activeCount}명뿐이므로 특정 이동 수단에 편향된 예측이 나옵니다.`,
      severity: 'danger',
    };
  }
  if (filters.excludeWalk) {
    return {
      title: '⚠️ 데이터 편향 발생! 도보 학생(8명) 데이터 삭제됨',
      body: `도보 학생(8명) 데이터가 모두 삭제되어, 걷기를 좋아하는 학생의 특성이 AI 판단에서 사라졌습니다. 남은 ${activeCount}명 중 절반(7명, 50%)이 장난 응답이어서 예측 왜곡이 더욱 심해질 수 있습니다.`,
      severity: 'danger',
    };
  }
  if (filters.excludePrank) {
    return {
      title: '✅ 이상치 정제 완료 (장난 응답 7명 제외)',
      body: `순간이동·공중부양 같은 장난스러운 이상치(Outlier) 7명을 제거해 실제 등교 응답 ${activeCount}명만으로 학습했습니다. 다만 전체 표본이 ${activeCount}명으로 여전히 적어, 새로운 학생에게 일반화할 때는 표본 크기 한계를 함께 고려해야 합니다.`,
      severity: 'clean',
    };
  }
  return {
    title: '⚠️ 데이터 편향 및 이상치 주의 (전체 22명 원본 학습 중)',
    body:
      top3PrankCount > 0
        ? `현재 학습 표본은 22명으로 적고, 전체의 약 32%(7명)가 장난 응답입니다. 지금 예측의 TOP 3에도 장난 응답 친구가 ${top3PrankCount}명 포함되어 결과가 왜곡되고 있어요! 왼쪽 실험실에서 장난 응답을 제외해 변화를 비교해 보세요.`
        : `현재 학습 표본은 22명으로 적은 편이며, 전체의 약 32%(7명)가 '순간이동·공중부양' 같은 장난 응답을 포함하고 있어 조건에 따라 AI 예측이 크게 왜곡될 수 있습니다.`,
    severity: 'warning',
  };
}
