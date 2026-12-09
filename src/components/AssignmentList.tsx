import { Assignment, AssignmentFilter, CategoryFilter } from '../types/assignment';
import { AssignmentItem } from './AssignmentItem';

interface AssignmentListProps {
  assignments: Assignment[];
  totalCount: number;
  completedCount: number;
  filter: AssignmentFilter;
  onFilterChange: (filter: AssignmentFilter) => void;
  categoryFilter: CategoryFilter;
  onCategoryFilterChange: (filter: CategoryFilter) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateMemo: (id: string, memo: string) => void;
}

const STATUS_FILTER_OPTIONS: { value: AssignmentFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'incomplete', label: '미완료' },
  { value: 'completed', label: '완료' },
];

const CATEGORY_FILTER_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: '교양', label: '교양' },
  { value: '전공', label: '전공' },
  { value: '개인과제', label: '개인과제' },
  { value: '팀플', label: '팀플' },
];

export function AssignmentList({
  assignments,
  totalCount,
  completedCount,
  filter,
  onFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  onToggle,
  onDelete,
  onUpdateMemo,
}: AssignmentListProps) {
  const getEmptyCopy = () => {
    if (categoryFilter !== 'all') {
      return {
        title: `'${categoryFilter}' 분류의 과제가 없습니다`,
        description: '다른 분류를 선택하거나 전체 버튼을 눌러보세요.',
      };
    }
    if (filter === 'incomplete') {
      return {
        title: '남은 과제가 없습니다',
        description: '미완료 상태의 과제가 없어요. 잘 챙기고 계시네요.',
      };
    }
    if (filter === 'completed') {
      return {
        title: '완료한 과제가 아직 없습니다',
        description: '과제를 마쳤다면 목록의 완료 체크 버튼을 눌러 보세요.',
      };
    }
    return {
      title: '등록된 과제가 없습니다',
      description: '새 과제 입력 영역에서 첫 번째 과제를 추가해 보세요.',
    };
  };

  const emptyCopy = getEmptyCopy();

  const handleResetFilters = () => {
    onCategoryFilterChange('all');
    onFilterChange('all');
  };

  return (
    <section aria-labelledby="assignment-list-heading">
      <div className="space-y-4 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-baseline justify-between sm:justify-start gap-3">
            <h2
              id="assignment-list-heading"
              className="text-xl sm:text-2xl font-bold text-slate-900"
            >
              과제 목록
            </h2>
            <p className="text-base font-medium text-slate-500 tabular-nums">
              총 {totalCount}개 · 완료 {completedCount}개
            </p>
          </div>

          {/* 상태 필터: 전체 · 미완료 · 완료 */}
          <div
            role="group"
            aria-label="과제 상태 필터"
            className="flex items-center gap-1 p-1 bg-blue-100/80 rounded-xl w-full sm:w-auto"
          >
            {STATUS_FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(option.value)}
                  className={`min-h-[44px] px-4 py-2 text-base rounded-lg transition-colors whitespace-nowrap shrink-0 flex-1 sm:flex-initial cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${
                    isActive
                      ? 'bg-white text-blue-700 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 font-semibold'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 분류 필터: 전체 · 교양 · 전공 · 개인과제 · 팀플 */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          <span className="text-sm sm:text-base font-bold text-slate-700 shrink-0 mr-1">
            분류
          </span>
          <div
            role="group"
            aria-label="과제 분류 필터"
            className="flex items-center gap-1.5 flex-nowrap shrink-0"
          >
            {CATEGORY_FILTER_OPTIONS.map((option) => {
              const isActive = categoryFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryFilterChange(option.value)}
                  className={`min-h-[42px] px-3.5 py-1.5 text-sm sm:text-base rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-blue-700 text-white font-bold shadow-xs'
                      : 'bg-white text-slate-700 hover:text-blue-700 hover:bg-blue-50/70 border border-slate-200 font-semibold'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {assignments.length === 0 ? (
        <div className="bg-white border border-blue-100 rounded-2xl p-8 sm:p-10 text-center">
          <p className="text-lg sm:text-xl font-bold text-slate-800">
            {emptyCopy.title}
          </p>
          <p className="text-base text-slate-600 mt-2">
            {emptyCopy.description}
          </p>
          {(filter !== 'all' || categoryFilter !== 'all') && totalCount > 0 && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-base font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap"
            >
              전체 과제 보기
            </button>
          )}
        </div>
      ) : (
        <ul className="space-y-4">
          {assignments.map((assignment) => (
            <AssignmentItem
              key={assignment.id}
              assignment={assignment}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdateMemo={onUpdateMemo}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
