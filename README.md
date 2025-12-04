# Expense Tracker

A modern, full-featured expense tracking application built with React, TypeScript, and Tailwind CSS. Track your daily expenses, set monthly budgets, and analyze your spending patterns with beautiful visualizations.

## Features

### Core Functionality
- **Dashboard** - Overview of monthly spending, budgets, and recent expenses with category breakdown
- **Add Expense** - Log daily expenses with categories, amounts, descriptions, and dates
- **Budget Management** - Set different budgets for different months and categories
- **Reports** - Analyze spending patterns with visual comparisons of spending vs budget
- **Alert Thresholds** - Customize alerts (e.g., alert at 80% of budget) for each category
- **Month Navigation** - Switch between months to view historical data

### Categories
The app tracks expenses across 7 categories:
- Food
- Transport
- Entertainment
- Utilities
- Healthcare
- Shopping
- Other

### Design & UX
- Modern, gradient-based UI with purple and blue theme
- Fully responsive design (desktop, tablet, mobile)
- Smooth animations and transitions
- Data persists in browser localStorage
- Support for dark mode

## Technology Stack

- **Frontend**: React 18 + React Router 6 (SPA mode)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Build Tool**: Vite
- **Backend**: Express.js
- **Testing**: Vitest
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Project Structure

```
├── client/
│   ├── components/
│   │   ├── Layout.tsx              # Shared layout with header and navigation
│   │   ├── BudgetCard.tsx          # Budget progress card component
│   │   ├── RecentExpenses.tsx      # Recent expenses list component
│   │   ├── StatsOverview.tsx       # Monthly stats overview component
│   │   └── ui/                     # Pre-built Radix UI component library
│   ├── hooks/
│   │   └── use-expenses.ts         # Custom hook for expense management
│   ├── pages/
│   │   ├── Index.tsx               # Dashboard (home page)
│   │   ├── AddExpense.tsx          # Add expense form page
│   │   ├── Budgets.tsx             # Budget management page
│   │   ├── Reports.tsx             # Spending analysis reports
│   │   └── NotFound.tsx            # 404 error page
│   ├── lib/
│   │   └── utils.ts                # Utility functions (cn for class merging)
│   ├── App.tsx                     # App entry point with SPA routing
│   └── global.css                  # TailwindCSS theming and global styles
├── server/
│   ├── index.ts                    # Express server setup
│   └── routes/                     # API endpoints
├── shared/
│   └── api.ts                      # Shared types between client and server
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- pnpm (v10.14.0 or higher)

### Setup Steps

1. **Clone the repository** (or extract from provided files)
   ```bash
   git clone <repository-url>
   cd expense-tracker
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:8080`

## Running the Application

### Development
```bash
pnpm dev
```
- Starts the Vite dev server for hot module reloading
- Server runs on port 8080
- Both client and server code support hot reload

### Build for Production
```bash
pnpm build
```
- Builds both client and server for production
- Generates optimized bundles in `dist/` directory

### Start Production Server
```bash
pnpm start
```
- Runs the built production application

### Type Checking
```bash
pnpm typecheck
```
- Validates TypeScript types across the project

### Run Tests
```bash
pnpm test
```
- Runs all tests in the project using Vitest

## Usage Guide

### Dashboard
1. View your monthly spending overview
2. See total spending, budget, and usage percentage
3. Browse all categories with progress bars
4. View recent expenses for the current month
5. Delete expenses using the trash icon

### Adding Expenses
1. Click "Add Expense" in the navigation
2. Select the date of the expense
3. Choose a category
4. Enter the amount
5. (Optional) Add a description
6. Click "Add Expense" to save

### Setting Budgets
1. Click "Budgets" in the navigation
2. Select the month you want to configure
3. For each category:
   - Enter a monthly budget amount
   - Set an alert threshold (e.g., 80%)
4. Click "Save Budgets"

### Viewing Reports
1. Click "Reports" in the navigation
2. Select the month to analyze
3. View:
   - Total spending and category breakdown
   - Comparison of spending vs budget
   - Categories on track vs over budget
   - Top categories by spending

### Navigation
- **Desktop**: Use the top navigation bar
- **Mobile**: Use the bottom tab navigation

## Data Storage

All data is stored locally in your browser using 'localStorage':
- Expenses are saved automatically when added or deleted
- Budgets and alert thresholds are saved automatically
- Data persists across browser sessions (unless cache is cleared)
- No data is sent to any server

## Features in Detail

### Budget Management
- Set different budgets for each of the 7 expense categories
- Configure different budgets for different months
- All budget data is preserved when navigating away

### Alert System
- Set custom alert thresholds for each category (0-100%)
- Alerts are triggered when spending reaches the threshold
- Visual indicators show when categories are over budget
- Pulsing alert icon on dashboard for categories exceeding budget

### Reports & Analytics
- Visual spending charts by category
- Budget vs spending comparison bars
- Percentage breakdown of total spending
- Track which categories are on budget vs over budget
- Summary statistics for quick insights

### Responsive Design
- **Mobile (< 768px)**
  - Single column layouts
  - Bottom tab navigation
  - Optimized touch interactions
  
- **Tablet (768px - 1024px)**
  - Two column layouts
  - Top navigation
  - Balanced spacing

- **Desktop (> 1024px)**
  - Full width layouts
  - Multiple columns for data display
  - Top navigation with all options visible

## Customization

### Changing Colors
Edit 'client/global.css' and 'tailwind.config.ts' to customize the color scheme:
- Primary color (currently purple)
- Secondary color (currently blue)
- Accent colors

### Adding New Categories
1. Update the 'ExpenseCategory' type in 'shared/api.ts'
2. Add icon and color to 'CATEGORY_ICONS' and 'CATEGORY_COLORS' in relevant components
3. The category will automatically appear in all forms and reports

### Modifying Alert Defaults
Edit 'client/hooks/use-expenses.ts' to change default alert thresholds (currently 80%)

## Troubleshooting

### App won't start
- Clear node_modules: 'rm -rf node_modules && pnpm install'
- Restart dev server: 'pnpm dev'

### Data not saving
- Check browser localStorage settings
- Clear browser cache and reload
- Check browser console for errors

### Styling issues
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Ensure tailwind is properly configured in tailwind.config.ts

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

Potential features for future versions:
- Email notifications for budget alerts
- Shared expenses and splitting (Splitwise-like features)
- Advanced chart visualizations
- Cloud backup and sync
- User authentication and multiple accounts
- Mobile app (React Native)
- Multi-currency support

## Performance Notes

- Initial load: ~2-3 seconds
- Month switching: Instant (client-side)
- Report generation: Real-time calculations
- LocalStorage capacity: ~5MB (sufficient for thousands of expenses)

## Development Workflow

1. Make changes to files in 'client/' or 'server/'
2. Changes hot reload automatically in development
3. Check browser console for any errors
4. Run 'pnpm typecheck' to validate TypeScript
5. Run 'pnpm test' to run tests
6. Build for production: 'pnpm build''

## Support & Feedback

If you encounter any issues or have suggestions for improvements:
1. Check the troubleshooting section above
2. Review browser console for error messages
3. Clear cache and restart the application



