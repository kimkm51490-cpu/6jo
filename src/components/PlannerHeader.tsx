import { BookOpen } from 'lucide-react';

interface PlannerHeaderProps {
  remainingCount: number;
  totalCount: number;
}

export function PlannerHeader({
  remainingCount,
  totalCount,
}: PlannerHeaderProps) {
  const completedCount = totalCount - remainingCount;
  const progressRate =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <header className="bg-white border-b border-blue-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start sm:items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-2xl bg-blue-700 text-white flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                과제 플래너
              </h1>
              <p className="text-base sm:text-lg text-slate-600 mt-0.5">
                오늘 해야 할 과제를 한눈에 정리하세요
              </p>
            </div>
          </div>

          <div
            className="flex items-center justify-between sm:justify-end gap-6 bg-blue-700 text-white rounded-2xl px-6 py-4 shrink-0"
            aria-label={`남은 과제 ${remainingCount}개, 전체 ${totalCount}개 중 ${completedCount}개 완료`}
          >
            <div>
              <p className="text-sm sm:text-base font-medium text-blue-100">
                남은 과제
              </p>
              <p className="text-xs sm:text-sm text-blue-200 tabular-nums mt-0.5">
                전체 {totalCount}개 · 완료 {completedCount}개
              </p>
            </div>
            <div className="flex items-baseline gap-1 tabular-nums">
              <span className="text-3xl sm:text-4xl font-bold tracking-tight">
                {remainingCount}
              </span>
              <span className="text-lg sm:text-xl font-semibold text-blue-100">
                개
              </span>
            </div>
          </div>
        </div>

        {/* 과제 진행률 막대 */}
        <div className="mt-6 pt-5 border-t border-blue-100/70">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-base sm:text-lg font-bold text-slate-800 shrink-0">
              진행률
            </span>
            <div
              role="progressbar"
              aria-valuenow={progressRate}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`과제 진행률 ${progressRate}% 완료`}
              className="flex-1 bg-blue-100 rounded-full h-3.5 sm:h-4 overflow-hidden"
            >
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressRate}%` }}
              />
            </div>
            <span className="text-base sm:text-lg font-bold text-blue-700 tabular-nums whitespace-nowrap shrink-0">
              {progressRate}% 완료
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
