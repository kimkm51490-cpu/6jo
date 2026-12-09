import { Assignment } from '../types/assignment';

export const SAMPLE_ASSIGNMENTS: Assignment[] = [
  {
    id: 'sample-1',
    subject: '자료구조',
    title: '이진 탐색 트리 구현 및 보고서 제출',
    dueDate: '2026-12-04',
    completed: false,
    category: '전공',
    memo: '준비물: C/C++ 개발 환경 세팅 및 실행 결과 캡처 첨부 필수',
  },
  {
    id: 'sample-2',
    subject: '현대사회와 윤리',
    title: '기말 에세이 초안 작성 (A4 3매)',
    dueDate: '2026-12-07',
    completed: false,
    category: '교양',
    memo: '주의사항: 참고문헌 각주 표기 준수, 표절 검사율 15% 미만 유지',
  },
  {
    id: 'sample-3',
    subject: '컴퓨터네트워크',
    title: 'TCP 소켓 프로그래밍 실습 과제',
    dueDate: '2026-12-01',
    completed: true,
    category: '팀플',
    memo: 'Wireshark 패킷 덤프 파일 포함하여 e-Campus에 제출 완료',
  },
];

const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];

export function formatDueDateMeta(
  dueDateStr: string,
  completed: boolean,
  referenceDateStr = '2026-12-02'
): { dateLabel: string; statusLabel: string; isUrgent: boolean } {
  const [year, month, day] = dueDateStr.split('-').map(Number);
  const targetDate = new Date(year, month - 1, day);
  const weekday = WEEKDAYS_KO[targetDate.getDay()];
  const dateLabel = `${month}월 ${day}일 (${weekday})`;

  if (completed) {
    return {
      dateLabel,
      statusLabel: '완료됨',
      isUrgent: false,
    };
  }

  const [refYear, refMonth, refDay] = referenceDateStr.split('-').map(Number);
  const refDate = new Date(refYear, refMonth - 1, refDay);
  const diffDays = Math.round(
    (targetDate.getTime() - refDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) {
    return {
      dateLabel,
      statusLabel: `${Math.abs(diffDays)}일 지남`,
      isUrgent: true,
    };
  }
  if (diffDays === 0) {
    return {
      dateLabel,
      statusLabel: '오늘 마감',
      isUrgent: true,
    };
  }
  if (diffDays <= 2) {
    return {
      dateLabel,
      statusLabel: `D-${diffDays}`,
      isUrgent: true,
    };
  }

  return {
    dateLabel,
    statusLabel: `D-${diffDays}`,
    isUrgent: false,
  };
}
