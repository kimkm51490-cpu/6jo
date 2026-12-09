import { useEffect, useState } from 'react';
import { AssignmentInputForm } from './components/AssignmentInputForm';
import { AssignmentList } from './components/AssignmentList';
import { PlannerHeader } from './components/PlannerHeader';
import { SAMPLE_ASSIGNMENTS } from './data/sampleAssignments';
import {
  Assignment,
  AssignmentCategory,
  AssignmentFilter,
  CategoryFilter,
} from './types/assignment';

const STORAGE_KEY = 'assignment-planner-tasks-v1';
const VALID_CATEGORIES: string[] = ['교양', '전공', '개인과제', '팀플'];

function sortByDueDate(items: Assignment[]): Assignment[] {
  return [...items].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

function isValidAssignment(value: unknown): value is Assignment {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.subject === 'string' &&
    typeof item.title === 'string' &&
    typeof item.dueDate === 'string' &&
    typeof item.completed === 'boolean' &&
    (item.category === undefined ||
      (typeof item.category === 'string' &&
        VALID_CATEGORIES.includes(item.category))) &&
    (item.memo === undefined || typeof item.memo === 'string')
  );
}

function loadInitialAssignments(): Assignment[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return sortByDueDate(SAMPLE_ASSIGNMENTS);
    }

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return sortByDueDate(SAMPLE_ASSIGNMENTS);
    }

    return sortByDueDate(
      parsed.filter(isValidAssignment).map((item) => ({
        ...item,
        category:
          typeof item.category === 'string' &&
          VALID_CATEGORIES.includes(item.category)
            ? (item.category as AssignmentCategory)
            : '전공',
        memo: typeof item.memo === 'string' ? item.memo : '',
      }))
    );
  } catch {
    return sortByDueDate(SAMPLE_ASSIGNMENTS);
  }
}

export default function App() {
  const [assignments, setAssignments] = useState<Assignment[]>(
    loadInitialAssignments
  );
  const [filter, setFilter] = useState<AssignmentFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
    } catch {
      // Ignore storage quota or privacy-mode write errors
    }
  }, [assignments]);

  const remainingCount = assignments.filter((item) => !item.completed).length;
  const completedCount = assignments.length - remainingCount;

  const filteredAssignments = assignments.filter((item) => {
    if (filter === 'incomplete' && item.completed) return false;
    if (filter === 'completed' && !item.completed) return false;
    if (
      categoryFilter !== 'all' &&
      (item.category || '전공') !== categoryFilter
    ) {
      return false;
    }
    return true;
  });

  const handleAddAssignment = (input: {
    subject: string;
    title: string;
    dueDate: string;
    category: AssignmentCategory;
  }) => {
    const newAssignment: Assignment = {
      id: `assignment-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      subject: input.subject,
      title: input.title,
      dueDate: input.dueDate,
      completed: false,
      category: input.category,
      memo: '',
    };

    setAssignments((prev) => sortByDueDate([...prev, newAssignment]));
  };

  const handleToggleAssignment = (id: string) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateMemo = (id: string, memo: string) => {
    setAssignments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, memo } : item))
    );
  };

  return (
    <div className="min-h-screen bg-[#f4f8fd] text-slate-900 flex flex-col">
      <PlannerHeader
        remainingCount={remainingCount}
        totalCount={assignments.length}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <AssignmentInputForm onAddAssignment={handleAddAssignment} />
          </div>

          <div className="lg:col-span-7">
            <AssignmentList
              assignments={filteredAssignments}
              totalCount={assignments.length}
              completedCount={completedCount}
              filter={filter}
              onFilterChange={setFilter}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              onToggle={handleToggleAssignment}
              onDelete={handleDeleteAssignment}
              onUpdateMemo={handleUpdateMemo}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-blue-100 bg-white/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center">
          <p className="text-sm sm:text-base text-slate-600">
            입력한 과제는 이 브라우저에 저장됩니다
          </p>
        </div>
      </footer>
    </div>
  );
}
