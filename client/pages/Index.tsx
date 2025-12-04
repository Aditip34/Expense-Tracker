import { useEffect, useState } from "react";
import { Layout } from "@/components/Layout";
import { BudgetCard } from "@/components/BudgetCard";
import { RecentExpenses } from "@/components/RecentExpenses";
import { StatsOverview } from "@/components/StatsOverview";
import { useExpenses } from "@/hooks/use-expenses";
import { ExpenseCategory } from "@shared/api";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Index() {
  const {
    expenses,
    budgets,
    alerts,
    loaded,
    deleteExpense,
    getCategories,
    getCategoryTotal,
    getMonthTotal,
    getExpensesByMonth,
  } = useExpenses();

  const [currentMonth, setCurrentMonth] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  const [monthLabel, setMonthLabel] = useState("");

  useEffect(() => {
    const [year, month] = currentMonth.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    setMonthLabel(
      date.toLocaleDateString("en-US", { year: "numeric", month: "long" })
    );
  }, [currentMonth]);

  if (!loaded) {
    return <div>Loading...</div>;
  }

  const categories = getCategories();
  const monthExpenses = getExpensesByMonth(currentMonth);
  const totalSpent = getMonthTotal(currentMonth);

  const totalBudget = categories.reduce((sum, category) => {
    const budget = budgets.find(
      (b) => b.category === category && b.month === currentMonth
    );
    return sum + (budget?.amount || 0);
  }, 0);

  const categoriesOverBudget = categories.filter((category) => {
    const spent = getCategoryTotal(category, currentMonth);
    const budget = budgets.find(
      (b) => b.category === category && b.month === currentMonth
    );
    return budget && spent > budget.amount ? 1 : 0;
  }).length;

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

  return (
    <Layout>
      <div className="space-y-8">
        {/* Month Navigation */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Track and manage your expenses for {monthLabel}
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

        {/* Stats Overview */}
        <StatsOverview
          totalSpent={totalSpent}
          totalBudget={totalBudget}
          monthLabel={monthLabel}
          categoriesOverBudget={categoriesOverBudget}
        />

        {/* Budget Cards */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-foreground">
            Category Budgets
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category: ExpenseCategory) => (
              <BudgetCard
                key={category}
                category={category}
                spent={getCategoryTotal(category, currentMonth)}
                budget={
                  budgets.find(
                    (b) => b.category === category && b.month === currentMonth
                  )?.amount
                }
                alertThreshold={
                  alerts.find(
                    (a) => a.category === category && a.month === currentMonth
                  )?.threshold || 80
                }
              />
            ))}
          </div>
        </div>

        {/* Recent Expenses */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-foreground">
            Recent Expenses
          </h2>
          <RecentExpenses
            expenses={monthExpenses}
            onDelete={deleteExpense}
          />
        </div>
      </div>
    </Layout>
  );
}
