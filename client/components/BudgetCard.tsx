import { ExpenseCategory } from "@shared/api";
import { AlertCircle, TrendingDown } from "lucide-react";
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

const CATEGORY_COLORS: Record<
  ExpenseCategory,
  {
    bg: string;
    text: string;
    progress: string;
  }
> = {
  Food: { bg: "bg-orange-50 dark:bg-orange-950", text: "text-orange-600 dark:text-orange-300", progress: "bg-orange-500" },
  Transport: { bg: "bg-blue-50 dark:bg-blue-950", text: "text-blue-600 dark:text-blue-300", progress: "bg-blue-500" },
  Entertainment: { bg: "bg-purple-50 dark:bg-purple-950", text: "text-purple-600 dark:text-purple-300", progress: "bg-purple-500" },
  Utilities: { bg: "bg-yellow-50 dark:bg-yellow-950", text: "text-yellow-600 dark:text-yellow-300", progress: "bg-yellow-500" },
  Healthcare: { bg: "bg-red-50 dark:bg-red-950", text: "text-red-600 dark:text-red-300", progress: "bg-red-500" },
  Shopping: { bg: "bg-pink-50 dark:bg-pink-950", text: "text-pink-600 dark:text-pink-300", progress: "bg-pink-500" },
  Other: { bg: "bg-slate-50 dark:bg-slate-950", text: "text-slate-600 dark:text-slate-300", progress: "bg-slate-500" },
};

interface BudgetCardProps {
  category: ExpenseCategory;
  spent: number;
  budget?: number;
  alertThreshold?: number;
}

export function BudgetCard({
  category,
  spent,
  budget,
  alertThreshold = 80,
}: BudgetCardProps) {
  const percentage = budget ? Math.round((spent / budget) * 100) : 0;
  const isOverBudget = budget ? spent > budget : false;
  const isNearLimit = percentage >= alertThreshold && !isOverBudget;
  const colors = CATEGORY_COLORS[category];

  return (
    <div className={cn("rounded-xl p-4 border border-border", colors.bg)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{CATEGORY_ICONS[category]}</span>
          <div>
            <h3 className={cn("font-semibold text-sm", colors.text)}>
              {category}
            </h3>
            <p className="text-xs text-muted-foreground">
              {budget ? `$${budget.toFixed(2)} budget` : "No budget set"}
            </p>
          </div>
        </div>
        {isOverBudget && (
          <AlertCircle className="w-5 h-5 text-destructive animate-pulse" />
        )}
        {isNearLimit && !isOverBudget && (
          <AlertCircle className="w-5 h-5 text-yellow-500" />
        )}
      </div>

      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className={cn("text-2xl font-bold", colors.text)}>
            ${spent.toFixed(2)}
          </span>
          {budget && (
            <span className="text-xs font-medium text-muted-foreground">
              {percentage}%
            </span>
          )}
        </div>

        {budget && (
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className={cn(
                "h-full transition-all duration-300 rounded-full",
                isOverBudget ? "bg-destructive" : colors.progress
              )}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        )}
      </div>

      {budget && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {budget - spent > 0 ? (
              <>
                <TrendingDown className="w-3 h-3 inline mr-1" />
                ${(budget - spent).toFixed(2)} remaining
              </>
            ) : (
              <>
                <AlertCircle className="w-3 h-3 inline mr-1" />
                Over budget by ${Math.abs(budget - spent).toFixed(2)}
              </>
            )}
          </span>
        </div>
      )}
    </div>
  );
}
