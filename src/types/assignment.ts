export type AssignmentCategory = '교양' | '전공' | '개인과제' | '팀플';

export interface Assignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
  completed: boolean;
  category?: AssignmentCategory;
  memo?: string;
}

export type AssignmentFilter = 'all' | 'incomplete' | 'completed';
export type CategoryFilter = 'all' | AssignmentCategory;

