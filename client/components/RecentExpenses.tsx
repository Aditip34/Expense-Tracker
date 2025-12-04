import { Expense, ExpenseCategory } from "@shared/api";
import { Trash2 } from "lucide-react";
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

interface RecentExpensesProps {
  expenses: Expense[];
  onDelete?: (id: string) => void;
}

export function RecentExpenses({
  expenses,
  onDelete,
}: RecentExpensesProps) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center border border-border">
        <p className="text-muted-foreground">No expenses yet</p>
        <p className="text-sm text-muted-foreground mt-2">
          Add your first expense to get started tracking your spending
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-lg">Recent Expenses</h3>
      </div>

      <div className="divide-y divide-border">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors group"
          >
            <div className="flex items-center gap-4 flex-1">
              <span className="text-2xl">
                {CATEGORY_ICONS[expense.category]}
              </span>
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">
                  {expense.description || expense.category}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(expense.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-lg text-foreground">
                  ${expense.amount.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {expense.category}
                </p>
              </div>
              {onDelete && (
                <button
                  onClick={() => onDelete(expense.id)}
                  className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-destructive hover:bg-opacity-10 rounded-lg"
                  title="Delete expense"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
