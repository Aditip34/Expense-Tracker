import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { useExpenses } from "@/hooks/use-expenses";
import { ExpenseCategory } from "@shared/api";
import { ChevronLeft, ChevronRight, Save } from "lucide-react";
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

export default function Budgets() {
  const { setBudget, getBudget, setAlert, getAlert, getCategories } =
    useExpenses();
  const [monthLabel, setMonthLabel] = useState("");
  const [currentMonth, setCurrentMonth] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  const [budgetData, setBudgetData] = useState<
    Record<ExpenseCategory, { budget: string; alert: string }>
  >({
    Food: { budget: "", alert: "80" },
    Transport: { budget: "", alert: "80" },
    Entertainment: { budget: "", alert: "80" },
    Utilities: { budget: "", alert: "80" },
    Healthcare: { budget: "", alert: "80" },
    Shopping: { budget: "", alert: "80" },
    Other: { budget: "", alert: "80" },
  });

  const [saved, setSaved] = useState(false);
  const categories = getCategories();

  useEffect(() => {
    const [year, month] = currentMonth.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    setMonthLabel(
      date.toLocaleDateString("en-US", { year: "numeric", month: "long" })
    );

    // Load existing budgets and alerts
    const newBudgetData: typeof budgetData = {
      Food: { budget: "", alert: "80" },
      Transport: { budget: "", alert: "80" },
      Entertainment: { budget: "", alert: "80" },
      Utilities: { budget: "", alert: "80" },
      Healthcare: { budget: "", alert: "80" },
      Shopping: { budget: "", alert: "80" },
      Other: { budget: "", alert: "80" },
    };

    categories.forEach((category: ExpenseCategory) => {
      const existingBudget = getBudget(category, currentMonth);
      const existingAlert = getAlert(category, currentMonth);
      newBudgetData[category] = {
        budget: existingBudget ? existingBudget.toString() : "",
        alert: existingAlert ? existingAlert.toString() : "80",
      };
    });

    setBudgetData(newBudgetData);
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

  const handleBudgetChange = (
    category: ExpenseCategory,
    value: string
  ) => {
    setBudgetData((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        budget: value,
      },
    }));
  };

  const handleAlertChange = (category: ExpenseCategory, value: string) => {
    setBudgetData((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        alert: value,
      },
    }));
  };

  const handleSave = () => {
    categories.forEach((category: ExpenseCategory) => {
      const { budget, alert } = budgetData[category];
      if (budget && parseFloat(budget) > 0) {
        setBudget(category, parseFloat(budget), currentMonth);
      }
      if (alert && parseInt(alert) > 0) {
        setAlert(category, parseInt(alert), currentMonth);
      }
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header and Month Navigation */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Set Budgets</h1>
            <p className="text-muted-foreground mt-1">
              Configure your monthly budgets and alert thresholds for {monthLabel}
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

        {/* Budget Form */}
        <div className="space-y-4">
          {categories.map((category: ExpenseCategory) => (
            <div
              key={category}
              className="bg-white dark:bg-slate-800 rounded-xl border border-border p-6 space-y-4"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{CATEGORY_ICONS[category]}</span>
                <h3 className="text-lg font-semibold text-foreground">
                  {category}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Budget Input */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Monthly Budget
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                      $
                    </span>
                    <input
                      type="number"
                      value={budgetData[category].budget}
                      onChange={(e) =>
                        handleBudgetChange(category, e.target.value)
                      }
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      className="w-full pl-8 pr-4 py-2 rounded-lg border border-input bg-white dark:bg-slate-700 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Alert Threshold */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Alert Threshold (%)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={budgetData[category].alert}
                      onChange={(e) =>
                        handleAlertChange(category, e.target.value)
                      }
                      placeholder="80"
                      step="1"
                      min="0"
                      max="100"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-white dark:bg-slate-700 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                      %
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Alert when spending reaches {budgetData[category].alert}% of
                    your budget
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4 space-y-2">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <span className="font-semibold">💡 Pro Tip:</span> Set different
            budgets for different months to account for seasonal variations in
            your spending patterns.
          </p>
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <span className="font-semibold">🔔 Alerts:</span> You'll be notified
            when you exceed your alert threshold for any category.
          </p>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200",
              saved
                ? "bg-green-500 text-white"
                : "bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg active:scale-95"
            )}
          >
            {saved ? "✓ Saved" : <><Save className="w-4 h-4" /> Save Budgets</>}
          </button>
        </div>
      </div>
    </Layout>
  );
}
