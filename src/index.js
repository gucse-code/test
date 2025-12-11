import { initializeTheme, toggleTheme, getCurrentTheme } from './theme.js';
import { createHeader } from './components/Header.js';
import { createMetricsSection } from './components/MetricsSection.js';
import { createChartsSection } from './components/ChartsSection.js';
import { createTransactionsSection } from './components/TransactionsSection.js';
import { createSimpleBarChart, createPieChart } from './components/Chart.js';
import { monthlyData, categoryBreakdown } from './data.js';

const appContainer = document.getElementById('app');

const renderDashboard = () => {
  const isDark = getCurrentTheme() === 'dark';

  appContainer.innerHTML = `
    ${createHeader()}
    
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      ${createMetricsSection()}
      ${createChartsSection()}
      ${createTransactionsSection()}
    </main>
  `;

  setupEventListeners();
  renderCharts(isDark);
  updateThemeIcon(isDark);
};

const setupEventListeners = () => {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = toggleTheme();
      updateThemeIcon(isDark);
      renderCharts(isDark);
    });
  }
};

const updateThemeIcon = (isDark) => {
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.textContent = isDark ? '☀️' : '🌙';
  }
};

const renderCharts = (isDark) => {
  createSimpleBarChart('revenue-chart', monthlyData, isDark);
  createPieChart('category-chart', categoryBreakdown);
};

// Initialize theme on page load
const isDark = initializeTheme();

// Render the dashboard
renderDashboard();

// Update theme icon on initial load
updateThemeIcon(isDark);

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  const isDark = e.matches;
  if (localStorage.getItem('finance-dashboard-theme') === null) {
    document.documentElement.classList.toggle('dark', isDark);
    updateThemeIcon(isDark);
    renderCharts(isDark);
  }
});
