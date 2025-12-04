import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { useExpenses } from "@/hooks/use-expenses";
import { ExpenseCategory } from "@shared/api";
import { ChevronLeft, ChevronRight, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  Food: "🍽️",
  Transport: "🚗",
  Entertainment: "🎬",
  Utilities: "💡",
  Healthcare: "🏥",
  Shopping: "🛍️",
  Other: "📦",
};

const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: "bg-orange-500",
  Transport: "bg-blue-500",
  Entertainment: "bg-purple-500",
  Utilities: "bg-yellow-500",
  Healthcare: "bg-red-500",
  Shopping: "bg-pink-500",
  Other: "bg-slate-500",
};

export default function Reports() {
  const {
    budgets,
    getCategories,
    getCategoryTotal,
    getMonthTotal,
  } = useExpenses();

  const [monthLabel, setMonthLabel] = useState("");
  const [currentMonth, setCurrentMonth] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  const categories = getCategories();

  useEffect(() => {
    const [year, month] = currentMonth.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    setMonthLabel(
      date.toLocaleDateString("en-US", { year: "numeric", month: "long" })
    );
  }, [currentMonth]);

  const handlePrevMonth = () => {
    const [year, month] = currentMonth.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1, 1);
    date.setMonth(date.getMonth() - 1);
    setCurrentMonth(
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
    );
  };

  const handleNextMonth = () => {
    const [year, month] = currentMonth.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1, 1);
    date.setMonth(date.getMonth() + 1);
    setCurrentMonth(
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
    );
  };

  const totalSpent = getMonthTotal(currentMonth);
  const categoryData = categories.map((category: ExpenseCategory) => {
    const spent = getCategoryTotal(category, currentMonth);
    const budget = budgets.find(
      (b) => b.category === category && b.month === currentMonth
    );
    return {
      category,
      spent,
      budget: budget?.amount || 0,
      percentage: budget ? Math.round((spent / budget.amount) * 100) : 0,
    };
  });

  const maxValue = Math.max(
    ...categoryData.map((d) => Math.max(d.spent, d.budget))
  );

  const sortedBySpending = [...categoryData].sort((a, b) => b.spent - a.spent);
  const categoriesWithSpending = categoryData.filter((d) => d.spent > 0);
  const categoriesWithBudgets = categoryData.filter((d) => d.budget > 0);
  const onTrackCount = categoryData.filter(
    (d) => d.budget > 0 && d.spent <= d.budget
  ).length;
  const overBudgetCount = categoryData.filter(
    (d) => d.budget > 0 && d.spent > d.budget
  ).length;

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header and Month Navigation */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports</h1>
            <p className="text-muted-foreground mt-1">
              Analyze your spending patterns and compare with budgets
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 rounded-lg border border-border p-2">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
              title="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="px-4 font-semibold min-w-max text-center">
              {monthLabel}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
              title="Next month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground font-medium">
              Total Spent
            </p>
            <p className="text-2xl font-bold text-foreground mt-2">
              ${totalSpent.toFixed(2)}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground font-medium">
              Categories
            </p>
            <p className="text-2xl font-bold text-foreground mt-2">
              {categoriesWithSpending.length}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground font-medium">
              On Track
            </p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
              {onTrackCount}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground font-medium">
              Over Budget
            </p>
            <p className="text-2xl font-bold text-destructive mt-2">
              {overBudgetCount}
            </p>
          </div>
        </div>

        {/* Spending vs Budget Comparison */}
        {categoriesWithBudgets.length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-border p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                Spending vs Budget
              </h2>
            </div>

            <div className="space-y-6">
              {categoryData
                .filter((d) => d.budget > 0)
                .sort((a, b) => b.spent - a.spent)
                .map((data) => {
                  const maxVal = Math.max(data.spent, data.budget) * 1.1;
                  const spentWidth = (data.spent / maxVal) * 100;
                  const budgetWidth = (data.budget / maxVal) * 100;

                  return (
                    <div key={data.category}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">
                            {CATEGORY_ICONS[data.category]}
                          </span>
                          <div>
                            <p className="font-semibold text-foreground">
                              {data.category}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {data.percentage}% of budget
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">
                            ${data.spent.toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Budget: ${data.budget.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 h-8">
                        {/* Budget bar */}
                        <div className="flex-1 relative">
                          <div className="absolute inset-0 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                          <div
                            className="absolute inset-y-0 left-0 bg-green-500 bg-opacity-30 rounded-lg transition-all"
                            style={{ width: `${budgetWidth}%` }}
                          ></div>
                        </div>

                        {/* Spent bar */}
                        <div className="flex-1 relative">
                          <div className="absolute inset-0 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                          <div
                            className={cn(
                              "absolute inset-y-0 left-0 rounded-lg transition-all",
                              data.spent > data.budget
                                ? "bg-destructive"
                                : CATEGORY_COLORS[data.category]
                            )}
                            style={{ width: `${spentWidth}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="mt-6 pt-6 border-t border-border flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
                <span className="text-sm text-muted-foreground">Budget</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary rounded"></div>
                <span className="text-sm text-muted-foreground">Spent</span>
              </div>
            </div>
          </div>
        )}

        {/* Top Categories by Spending */}
        {categoriesWithSpending.length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-border p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Top Categories by Spending
            </h2>

            <div className="space-y-4">
              {sortedBySpending
                .filter((d) => d.spent > 0)
                .slice(0, 7)
                .map((data) => {
                  const percentage = (data.spent / totalSpent) * 100;
                  return (
                    <div key={data.category}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">
                            {CATEGORY_ICONS[data.category]}
                          </span>
                          <span className="font-medium text-foreground">
                            {data.category}
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">
                            ${data.spent.toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {percentage.toFixed(1)}% of total
                          </p>
                        </div>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            CATEGORY_COLORS[data.category]
                          )}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {totalSpent === 0 && (
          <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8 text-center border border-border">
            <p className="text-muted-foreground text-lg">
              No expenses recorded for {monthLabel}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Start adding expenses to see reports
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
