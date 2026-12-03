export type DistanceOption =
  | '가깝다'
  | '꽤 가깝다'
  | '적당하다.'
  | '꽤 멀다'
  | '멀다';

export type WakeupOption =
  | '6시 30분~7시'
  | '7시~7시 30분'
  | '7시 30분~8시'
  | '8시~8시 30분';

export type TransportCategory =
  | '대중교통'
  | '도보'
  | '부모님 차'
  | '스쿨버스/셔틀버스'
  | '기타(장난 응답 포함)';

export interface StudentRecord {
  id: number;
  distance: DistanceOption;
  wakeup: WakeupOption;
  preference: number;
  transport: string;
  isPrank: boolean;
}

export const DISTANCE_OPTIONS: DistanceOption[] = [
  '가깝다',
  '꽤 가깝다',
  '적당하다.',
  '꽤 멀다',
  '멀다',
];

export const WAKEUP_OPTIONS: WakeupOption[] = [
  '6시 30분~7시',
  '7시~7시 30분',
  '7시 30분~8시',
  '8시~8시 30분',
];

export const TRANSPORT_OPTIONS: TransportCategory[] = [
  '대중교통',
  '도보',
  '부모님 차',
  '스쿨버스/셔틀버스',
  '기타(장난 응답 포함)',
];

export const DISTANCE_SCORE: Record<DistanceOption, number> = {
  '가깝다': 1,
  '꽤 가깝다': 2,
  '적당하다.': 3,
  '꽤 멀다': 4,
  '멀다': 5,
};

export const WAKEUP_SCORE: Record<WakeupOption, number> = {
  '6시 30분~7시': 1,
  '7시~7시 30분': 2,
  '7시 30분~8시': 3,
  '8시~8시 30분': 4,
};

export const SURVEY_DATA: StudentRecord[] = [
  { id: 1, distance: '가깝다', wakeup: '7시~7시 30분', preference: 5, transport: '순간이동', isPrank: true },
  { id: 2, distance: '적당하다.', wakeup: '7시 30분~8시', preference: 1, transport: '도보', isPrank: false },
  { id: 3, distance: '꽤 멀다', wakeup: '6시 30분~7시', preference: 5, transport: '도보', isPrank: false },
  { id: 4, distance: '적당하다.', wakeup: '7시~7시 30분', preference: 1, transport: '대중교통', isPrank: false },
  { id: 5, distance: '가깝다', wakeup: '8시~8시 30분', preference: 2, transport: '순간이동', isPrank: true },
  { id: 6, distance: '가깝다', wakeup: '6시 30분~7시', preference: 2, transport: '도보', isPrank: false },
  { id: 7, distance: '꽤 가깝다', wakeup: '7시 30분~8시', preference: 3, transport: '도보', isPrank: false },
  { id: 8, distance: '꽤 가깝다', wakeup: '7시~7시 30분', preference: 1, transport: '도보', isPrank: false },
  { id: 9, distance: '꽤 멀다', wakeup: '7시~7시 30분', preference: 2, transport: '부모님 차', isPrank: false },
  { id: 10, distance: '가깝다', wakeup: '6시 30분~7시', preference: 5, transport: '도보', isPrank: false },
  { id: 11, distance: '꽤 멀다', wakeup: '6시 30분~7시', preference: 5, transport: '부모님 차', isPrank: false },
  { id: 12, distance: '꽤 멀다', wakeup: '7시~7시 30분', preference: 2, transport: '셔틀버스', isPrank: false },
  { id: 13, distance: '꽤 가깝다', wakeup: '7시~7시 30분', preference: 3, transport: '도보', isPrank: false },
  { id: 14, distance: '꽤 가깝다', wakeup: '7시 30분~8시', preference: 4, transport: '부모님 차', isPrank: false },
  { id: 15, distance: '멀다', wakeup: '6시 30분~7시', preference: 4, transport: '스쿨버스', isPrank: false },
  { id: 16, distance: '꽤 멀다', wakeup: '7시 30분~8시', preference: 1, transport: '공중부양', isPrank: true },
  { id: 17, distance: '꽤 멀다', wakeup: '7시~7시 30분', preference: 1, transport: '순간이동', isPrank: true },
  { id: 18, distance: '멀다', wakeup: '6시 30분~7시', preference: 4, transport: '마법의 양탄자', isPrank: true },
  { id: 19, distance: '꽤 멀다', wakeup: '7시~7시 30분', preference: 3, transport: '진짜로 기타타고 다님', isPrank: true },
  { id: 20, distance: '꽤 멀다', wakeup: '7시~7시 30분', preference: 4, transport: '대중교통', isPrank: false },
  { id: 21, distance: '꽤 멀다', wakeup: '6시 30분~7시', preference: 3, transport: '육신 공유 및 사용', isPrank: true },
  { id: 22, distance: '가깝다', wakeup: '7시 30분~8시', preference: 3, transport: '도보', isPrank: false },
];

export const WALK_STUDENT_COUNT = SURVEY_DATA.filter((s) => s.transport === '도보').length;
export const PRANK_STUDENT_COUNT = SURVEY_DATA.filter((s) => s.isPrank).length;
