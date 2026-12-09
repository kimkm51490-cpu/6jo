import { FormEvent, useState } from 'react';
import { AlertCircle, Plus } from 'lucide-react';
import { AssignmentCategory } from '../types/assignment';

interface NewAssignmentInput {
  subject: string;
  title: string;
  dueDate: string;
  category: AssignmentCategory;
}

interface AssignmentInputFormProps {
  onAddAssignment: (input: NewAssignmentInput) => void;
}

const CATEGORY_OPTIONS: AssignmentCategory[] = ['전공', '교양', '개인과제', '팀플'];

export function AssignmentInputForm({
  onAddAssignment,
}: AssignmentInputFormProps) {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<AssignmentCategory>('전공');
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedSubject = subject.trim();
    const trimmedTitle = title.trim();
    const trimmedDueDate = dueDate.trim();

    if (!trimmedSubject || !trimmedTitle || !trimmedDueDate) {
      setErrorMessage('과목, 과제 이름, 마감일을 모두 입력해 주세요');
      return;
    }

    onAddAssignment({
      subject: trimmedSubject,
      title: trimmedTitle,
      dueDate: trimmedDueDate,
      category,
    });

    setSubject('');
    setTitle('');
    setDueDate('');
    setCategory('전공');
    setErrorMessage('');
  };

  return (
    <section
      aria-labelledby="add-assignment-heading"
      className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-7"
    >
      <div className="mb-6">
        <h2
          id="add-assignment-heading"
          className="text-xl sm:text-2xl font-bold text-slate-900"
        >
          새 과제 입력
        </h2>
        <p className="text-base text-slate-600 mt-1">
          과목, 분류, 과제 이름, 마감일을 차례로 입력해 주세요.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="subject-input"
            className="block text-base sm:text-lg font-semibold text-slate-800 mb-2"
          >
            과목
          </label>
          <input
            id="subject-input"
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="예: 자료구조, 경영학개론"
            className="w-full min-h-[52px] px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-blue-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="category-select"
            className="block text-base sm:text-lg font-semibold text-slate-800 mb-2"
          >
            분류
          </label>
          <select
            id="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value as AssignmentCategory)}
            className="w-full min-h-[52px] px-4 py-3 text-base sm:text-lg font-medium text-slate-900 bg-slate-50 border border-blue-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors cursor-pointer"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="title-input"
            className="block text-base sm:text-lg font-semibold text-slate-800 mb-2"
          >
            과제 이름
          </label>
          <input
            id="title-input"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="예: 3장 연습문제 풀이 제출"
            className="w-full min-h-[52px] px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-blue-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="due-date-input"
            className="block text-base sm:text-lg font-semibold text-slate-800 mb-2"
          >
            마감일
          </label>
          <input
            id="due-date-input"
            type="date"
            value={dueDate}
            onChange={(e) => {
              setDueDate(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            className="w-full min-h-[52px] px-4 py-3 text-base sm:text-lg font-medium tabular-nums text-slate-900 bg-slate-50 border border-blue-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-base font-semibold text-red-700 flex items-center gap-2.5"
          >
            <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            className="w-full min-h-[54px] px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 active:scale-[0.99] text-white text-lg font-bold transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <Plus className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>과제 추가</span>
          </button>
        </div>
      </form>
    </section>
  );
}
