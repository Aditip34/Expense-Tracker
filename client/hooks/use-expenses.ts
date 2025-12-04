import { useState, useEffect, useCallback } from "react";
import { Expense, Budget, ExpenseCategory, Alert } from "@shared/api";

const EXPENSES_KEY = "expenses";
const BUDGETS_KEY = "budgets";
const ALERTS_KEY = "alerts";

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem(EXPENSES_KEY);
    const savedBudgets = localStorage.getItem(BUDGETS_KEY);
    const savedAlerts = localStorage.getItem(ALERTS_KEY);

    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedBudgets) setBudgets(JSON.parse(savedBudgets));
    if (savedAlerts) setAlerts(JSON.parse(savedAlerts));
    setLoaded(true);
  }, []);

  // Save expenses to localStorage
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
    }
  }, [expenses, loaded]);

  // Save budgets to localStorage
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(BUDGETS_KEY, JSON.stringify(budgets));
    }
  }, [budgets, loaded]);

  // Save alerts to localStorage
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
    }
  }, [alerts, loaded]);

  const addExpense = useCallback(
    (
      category: ExpenseCategory,
      amount: number,
      description: string,
      date: string
    ) => {
      const dateObj = new Date(date);
      const month = dateObj.toISOString().substring(0, 7); // YYYY-MM

      const newExpense: Expense = {
        id: `expense-${Date.now()}`,
        category,
        amount,
        description,
        date,
        month,
      };

      setExpenses([...expenses, newExpense]);
    },
    [expenses]
  );

  const deleteExpense = useCallback(
    (id: string) => {
      setExpenses(expenses.filter((e) => e.id !== id));
    },
    [expenses]
  );

  const setBudget = useCallback(
    (category: ExpenseCategory, amount: number, month: string) => {
      const existing = budgets.findIndex(
        (b) => b.category === category && b.month === month
      );

      if (existing >= 0) {
        const updated = [...budgets];
        updated[existing] = { category, amount, month };
        setBudgets(updated);
      } else {
        setBudgets([...budgets, { category, amount, month }]);
      }
    },
    [budgets]
  );

  const getBudget = useCallback(
    (category: ExpenseCategory, month: string): number | undefined => {
      return budgets.find((b) => b.category === category && b.month === month)
        ?.amount;
    },
    [budgets]
  );

  const setAlert = useCallback(
    (category: ExpenseCategory, threshold: number, month: string) => {
      const existing = alerts.findIndex(
        (a) => a.category === category && a.month === month
      );

      if (existing >= 0) {
        const updated = [...alerts];
        updated[existing] = { category, threshold, month };
        setAlerts(updated);
      } else {
        setAlerts([...alerts, { category, threshold, month }]);
      }
    },
    [alerts]
  );

  const getAlert = useCallback(
    (category: ExpenseCategory, month: string): number | undefined => {
      return alerts.find((a) => a.category === category && a.month === month)
        ?.threshold;
    },
    [alerts]
  );

  const getCategoryTotal = useCallback(
    (category: ExpenseCategory, month: string): number => {
      return expenses
        .filter((e) => e.category === category && e.month === month)
        .reduce((sum, e) => sum + e.amount, 0);
    },
    [expenses]
  );

  const getMonthTotal = useCallback(
    (month: string): number => {
      return expenses
        .filter((e) => e.month === month)
        .reduce((sum, e) => sum + e.amount, 0);
    },
    [expenses]
  );

  const getExpensesByMonth = useCallback(
    (month: string): Expense[] => {
      return expenses
        .filter((e) => e.month === month)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },
    [expenses]
  );

  const getCategories = useCallback((): ExpenseCategory[] => {
    return [
      "Food",
      "Transport",
      "Entertainment",
      "Utilities",
      "Healthcare",
      "Shopping",
      "Other",
    ];
  }, []);

  return {
    expenses,
    budgets,
    alerts,
    loaded,
    addExpense,
    deleteExpense,
    setBudget,
    getBudget,
    setAlert,
    getAlert,
    getCategoryTotal,
    getMonthTotal,
    getExpensesByMonth,
    getCategories,
  };
}
