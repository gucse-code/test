import { financialMetrics } from '../data.js';

export const createMetricsSection = () => {
  return `
    <section class="mb-8">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Key Metrics</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${Object.entries(financialMetrics).map(([key, metric], idx) => `
          <div class="metric-card animate-fade-in" style="animation-delay: ${idx * 100}ms">
            <div class="flex justify-between items-start mb-3">
              <span class="text-3xl">${metric.icon}</span>
              <span class="metric-change ${metric.isPositive ? 'metric-change-positive' : 'metric-change-negative'}">
                ${metric.change}
              </span>
            </div>
            <h3 class="metric-label mb-2">${metric.label}</h3>
            <p class="metric-value">${metric.value}</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;
};
