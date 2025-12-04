import { TrendingDown, TrendingUp, AlertCircle, Target } from "lucide-react";

interface StatsOverviewProps {
  totalSpent: number;
  totalBudget: number;
  monthLabel: string;
  categoriesOverBudget: number;
}

export function StatsOverview({
  totalSpent,
  totalBudget,
  monthLabel,
  categoriesOverBudget,
}: StatsOverviewProps) {
  const percentage =
    totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;
  const isOverBudget = totalSpent > totalBudget;
  const remaining = totalBudget - totalSpent;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Total Spent */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-600 dark:text-blue-300 text-sm font-medium">
              Total Spent
            </p>
            <h3 className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">
              ${totalSpent.toFixed(2)}
            </h3>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
              {monthLabel}
            </p>
          </div>
          <TrendingDown className="w-12 h-12 text-blue-300 dark:text-blue-700" />
        </div>
      </div>

      {/* Total Budget */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-xl p-6 border border-green-200 dark:border-green-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-600 dark:text-green-300 text-sm font-medium">
              Total Budget
            </p>
            <h3 className="text-3xl font-bold text-green-900 dark:text-green-100 mt-1">
              ${totalBudget.toFixed(2)}
            </h3>
            <p className="text-xs text-green-600 dark:text-green-400 mt-2">
              {monthLabel}
            </p>
          </div>
          <Target className="w-12 h-12 text-green-300 dark:text-green-700" />
        </div>
      </div>

      {/* Budget Usage */}
      <div
        className={`bg-gradient-to-br rounded-xl p-6 border ${
          isOverBudget
            ? "from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 border-red-200 dark:border-red-800"
            : "from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p
              className={`text-sm font-medium ${
                isOverBudget
                  ? "text-red-600 dark:text-red-300"
                  : "text-purple-600 dark:text-purple-300"
              }`}
            >
              {isOverBudget ? "Over Budget" : "Budget Usage"}
            </p>
            <h3
              className={`text-3xl font-bold mt-1 ${
                isOverBudget
                  ? "text-red-900 dark:text-red-100"
                  : "text-purple-900 dark:text-purple-100"
              }`}
            >
              {percentage}%
            </h3>
            <p
              className={`text-xs mt-2 ${
                isOverBudget
                  ? "text-red-600 dark:text-red-400"
                  : "text-purple-600 dark:text-purple-400"
              }`}
            >
              {isOverBudget
                ? `$${Math.abs(remaining).toFixed(2)} over`
                : `$${remaining.toFixed(2)} left`}
            </p>
          </div>
          <TrendingUp
            className={`w-12 h-12 ${
              isOverBudget
                ? "text-red-300 dark:text-red-700"
                : "text-purple-300 dark:text-purple-700"
            }`}
          />
        </div>
      </div>

      {/* Categories Over Budget */}
      {categoriesOverBudget > 0 && (
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 rounded-xl p-6 border border-orange-200 dark:border-orange-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-600 dark:text-orange-300 text-sm font-medium">
                Categories Over
              </p>
              <h3 className="text-3xl font-bold text-orange-900 dark:text-orange-100 mt-1">
                {categoriesOverBudget}
              </h3>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">
                {categoriesOverBudget === 1 ? "category" : "categories"}
              </p>
            </div>
            <AlertCircle className="w-12 h-12 text-orange-300 dark:text-orange-700" />
          </div>
        </div>
      )}
    </div>
  );
}
