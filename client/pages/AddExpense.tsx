import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useExpenses } from "@/hooks/use-expenses";
import { ExpenseCategory } from "@shared/api";
import { AlertCircle, Check } from "lucide-react";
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

export default function AddExpense() {
  const navigate = useNavigate();
  const { addExpense, getCategories } = useExpenses();
  const [formData, setFormData] = useState({
    category: "Food" as ExpenseCategory,
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [submitted, setSubmitted] = useState(false);

  const categories = getCategories();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    addExpense(
      formData.category,
      parseFloat(formData.amount),
      formData.description,
      formData.date
    );

    setSubmitted(true);
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (submitted) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-950 rounded-full">
              <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Expense Added!
            </h2>
            <p className="text-muted-foreground">
              Your expense has been recorded successfully.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Add Expense</h1>
          <p className="text-muted-foreground mt-2">
            Log a new expense and track it against your budget
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-800 rounded-xl border border-border p-8 space-y-6"
        >
          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-input bg-white dark:bg-slate-700 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      category: category,
                    }))
                  }
                  className={cn(
                    "p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center gap-2",
                    formData.category === category
                      ? "border-primary bg-primary bg-opacity-10"
                      : "border-border hover:border-primary hover:bg-slate-50 dark:hover:bg-slate-700"
                  )}
                >
                  <span className="text-3xl">{CATEGORY_ICONS[category]}</span>
                  <span className="text-sm font-medium text-foreground">
                    {category}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">
                $
              </span>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                required
                className="w-full pl-8 pr-4 py-3 rounded-lg border border-input bg-white dark:bg-slate-700 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Description (Optional)
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g., Grocery shopping, Uber to work, Movie tickets..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg border border-input bg-white dark:bg-slate-700 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900 dark:text-blue-100">
              <p className="font-medium">Tip:</p>
              <p>Set up budgets for each category to track your spending goals.</p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-200 active:scale-95"
          >
            Add Expense
          </button>
        </form>
      </div>
    </Layout>
  );
}
