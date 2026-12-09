import { useState } from 'react';
import { Check, FileText, Trash2 } from 'lucide-react';
import { formatDueDateMeta } from '../data/sampleAssignments';
import { Assignment, AssignmentCategory } from '../types/assignment';

interface AssignmentItemProps {
  assignment: Assignment;
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
  onUpdateMemo?: (id: string, memo: string) => void;
}

function getCategoryBadgeStyle(category?: AssignmentCategory) {
  switch (category) {
    case '교양':
      return 'bg-emerald-50 text-emerald-800 border-emerald-300';
    case '개인과제':
      return 'bg-amber-50 text-amber-900 border-amber-300';
    case '팀플':
      return 'bg-purple-50 text-purple-800 border-purple-300';
    case '전공':
    default:
      return 'bg-blue-50 text-blue-800 border-blue-300';
  }
}

export function AssignmentItem({
  assignment,
  onToggle,
  onDelete,
  onUpdateMemo,
}: AssignmentItemProps) {
  const [isEditingMemo, setIsEditingMemo] = useState(false);
  const [draftMemo, setDraftMemo] = useState(assignment.memo || '');

  const { dateLabel, statusLabel, isUrgent } = formatDueDateMeta(
    assignment.dueDate,
    assignment.completed
  );

  const handleOpenEditMemo = () => {
    setDraftMemo(assignment.memo || '');
    setIsEditingMemo((prev) => !prev);
  };

  const handleSaveMemo = () => {
    onUpdateMemo?.(assignment.id, draftMemo.trim());
    setIsEditingMemo(false);
  };

  const handleCancelMemo = () => {
    setDraftMemo(assignment.memo || '');
    setIsEditingMemo(false);
  };

  const hasMemo = Boolean(assignment.memo && assignment.memo.trim().length > 0);

  return (
    <li
      className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
        assignment.completed
          ? 'bg-slate-50/90 border-slate-200'
          : 'bg-white border-blue-100 hover:border-blue-300'
      }`}
    >
      <div className="flex items-start gap-3.5 sm:gap-4">
        <button
          type="button"
          onClick={() => onToggle?.(assignment.id)}
          aria-pressed={assignment.completed}
          aria-label={
            assignment.completed
              ? `${assignment.title} 완료 취소`
              : `${assignment.title} 완료 체크`
          }
          className="min-w-[44px] min-h-[44px] -ml-1.5 -mt-1 flex items-center justify-center rounded-xl hover:bg-blue-50 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <span
            className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-colors ${
              assignment.completed
                ? 'bg-blue-700 border-blue-700 text-white'
                : 'bg-white border-blue-500 text-transparent'
            }`}
          >
            <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
          </span>
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm sm:text-base font-semibold">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs sm:text-sm font-bold border shrink-0 ${getCategoryBadgeStyle(
                assignment.category
              )}`}
            >
              {assignment.category || '전공'}
            </span>
            <span
              className={
                assignment.completed ? 'text-slate-500' : 'text-blue-700'
              }
            >
              {assignment.subject}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-600 tabular-nums">{dateLabel}</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span
              className={`tabular-nums ${
                assignment.completed
                  ? 'text-slate-500'
                  : isUrgent
                    ? 'text-amber-700 font-bold'
                    : 'text-blue-700'
              }`}
            >
              {statusLabel}
            </span>
          </div>

          <h3
            className={`mt-2 text-lg sm:text-xl leading-snug break-keep ${
              assignment.completed
                ? 'font-medium text-slate-400 line-through'
                : 'font-bold text-slate-900'
            }`}
          >
            {assignment.title}
          </h3>

          {/* 메모 내용 표시 (제목 아래) */}
          {hasMemo && !isEditingMemo && (
            <div
              className={`mt-3 p-3.5 rounded-xl border text-base transition-colors ${
                assignment.completed
                  ? 'bg-slate-100/70 border-slate-200 text-slate-500'
                  : 'bg-blue-50/70 border-blue-100 text-slate-800'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <FileText
                  className={`w-4 h-4 mt-1 shrink-0 ${
                    assignment.completed ? 'text-slate-400' : 'text-blue-600'
                  }`}
                  aria-hidden="true"
                />
                <p className="whitespace-pre-wrap break-words leading-relaxed text-sm sm:text-base font-medium">
                  {assignment.memo}
                </p>
              </div>
            </div>
          )}

          {/* 메모 입력 및 수정 영역 */}
          {isEditingMemo && (
            <div className="mt-3.5 p-4 rounded-xl bg-blue-50/90 border border-blue-200 space-y-3">
              <label
                htmlFor={`memo-textarea-${assignment.id}`}
                className="block text-sm sm:text-base font-bold text-slate-800"
              >
                과제 메모 (준비물, 주의사항 등)
              </label>
              <textarea
                id={`memo-textarea-${assignment.id}`}
                value={draftMemo}
                onChange={(e) => setDraftMemo(e.target.value)}
                rows={3}
                placeholder="준비물이나 주의사항, 제출 방식 등을 적어두세요"
                className="w-full p-3 text-base text-slate-900 bg-white border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors placeholder:text-slate-400"
                autoFocus
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCancelMemo}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm sm:text-base font-semibold text-slate-600 hover:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={handleSaveMemo}
                  className="min-h-[40px] px-4 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm sm:text-base font-bold transition-colors cursor-pointer"
                >
                  저장
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 액션 버튼: 메모 & 삭제 */}
        <div className="flex items-center gap-1 shrink-0 -mr-1.5 -mt-1">
          <button
            type="button"
            onClick={handleOpenEditMemo}
            aria-expanded={isEditingMemo}
            aria-label={`${assignment.title} 메모 ${hasMemo ? '수정' : '작성'}`}
            className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
              isEditingMemo
                ? 'bg-blue-100 text-blue-700 font-bold'
                : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-sm sm:text-base font-semibold whitespace-nowrap">
              메모
            </span>
          </button>

          <button
            type="button"
            onClick={() => onDelete?.(assignment.id)}
            aria-label={`${assignment.title} 삭제`}
            className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl text-slate-500 hover:text-red-700 hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
            <span className="text-sm sm:text-base font-semibold whitespace-nowrap">
              삭제
            </span>
          </button>
        </div>
      </div>
    </li>
  );
}
