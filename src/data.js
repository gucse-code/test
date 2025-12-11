export const financialMetrics = {
  revenue: {
    label: 'Total Revenue',
    value: '$245,680',
    change: '+12.5%',
    isPositive: true,
    icon: '📊',
  },
  expenses: {
    label: 'Total Expenses',
    value: '$156,420',
    change: '+5.2%',
    isPositive: false,
    icon: '💰',
  },
  profit: {
    label: 'Net Profit',
    value: '$89,260',
    change: '+18.3%',
    isPositive: true,
    icon: '📈',
  },
  margin: {
    label: 'Profit Margin',
    value: '36.3%',
    change: '+2.1%',
    isPositive: true,
    icon: '🎯',
  },
};

export const recentTransactions = [
  {
    id: 1,
    description: 'Client Invoice #001',
    amount: '$5,200',
    date: '2024-01-15',
    type: 'income',
    category: 'Sales',
  },
  {
    id: 2,
    description: 'Office Supplies',
    amount: '-$340',
    date: '2024-01-14',
    type: 'expense',
    category: 'Supplies',
  },
  {
    id: 3,
    description: 'Salary Payment',
    amount: '-$8,500',
    date: '2024-01-13',
    type: 'expense',
    category: 'Payroll',
  },
  {
    id: 4,
    description: 'Product Sales',
    amount: '$3,850',
    date: '2024-01-12',
    type: 'income',
    category: 'Sales',
  },
  {
    id: 5,
    description: 'Software License',
    amount: '-$150',
    date: '2024-01-11',
    type: 'expense',
    category: 'Software',
  },
];

export const monthlyData = [
  { month: 'Jan', revenue: 45000, expenses: 28000 },
  { month: 'Feb', revenue: 52000, expenses: 31000 },
  { month: 'Mar', revenue: 48000, expenses: 29000 },
  { month: 'Apr', revenue: 61000, expenses: 35000 },
  { month: 'May', revenue: 55000, expenses: 32000 },
  { month: 'Jun', revenue: 67000, expenses: 38000 },
];

export const categoryBreakdown = [
  { category: 'Product Sales', percentage: 45, amount: '$110,556' },
  { category: 'Service Revenue', percentage: 30, amount: '$73,704' },
  { category: 'Consulting', percentage: 15, amount: '$36,852' },
  { category: 'Other', percentage: 10, amount: '$24,568' },
];
