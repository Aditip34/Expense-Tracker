/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export type ExpenseCategory =
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Utilities"
  | "Healthcare"
  | "Shopping"
  | "Other";

export interface Expense {
  id: string;
  category: ExpenseCategory;
  amount: number;
  description: string;
  date: string; // ISO date string
  month: string; // YYYY-MM format
}

export interface Budget {
  category: ExpenseCategory;
  amount: number;
  month: string; // YYYY-MM format
}

export interface Alert {
  category: ExpenseCategory;
  threshold: number; // 0-100, percentage of budget
  month: string;
}
