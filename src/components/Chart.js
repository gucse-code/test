export const createSimpleBarChart = (containerId, data, isDark = false) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  const maxValue = Math.max(...data.map(d => d.revenue), ...data.map(d => d.expenses));
  const scale = 100 / maxValue;

  const html = `
    <div class="space-y-4">
      ${data.map(item => `
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-sm font-medium">${item.month}</span>
            <span class="text-xs text-gray-500 dark:text-gray-400">
              Revenue: $${item.revenue.toLocaleString()} | Expenses: $${item.expenses.toLocaleString()}
            </span>
          </div>
          <div class="flex gap-2 h-6">
            <div class="flex-1 bg-blue-500 rounded-sm opacity-80 hover:opacity-100 transition-opacity" style="width: ${item.revenue * scale}%"></div>
            <div class="flex-1 bg-red-500 rounded-sm opacity-80 hover:opacity-100 transition-opacity" style="width: ${item.expenses * scale}%"></div>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="mt-4 flex gap-4 text-sm">
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 bg-blue-500 rounded-sm"></div>
        <span>Revenue</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 bg-red-500 rounded-sm"></div>
        <span>Expenses</span>
      </div>
    </div>
  `;

  container.innerHTML = html;
};

export const createPieChart = (containerId, data) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];
  let currentRotation = 0;

  const html = `
    <div class="flex flex-col lg:flex-row gap-8 items-center justify-center">
      <div class="relative w-48 h-48 rounded-full border-4 border-gray-200 dark:border-gray-700" style="
        background: conic-gradient(
          ${data.map((item, idx) => {
            const startRotation = currentRotation;
            currentRotation += (item.percentage / 100) * 360;
            return `${colors[idx]} ${startRotation}deg ${currentRotation}deg`;
          }).join(', ')}
        );
      "></div>
      <div class="space-y-3">
        ${data.map((item, idx) => `
          <div class="flex items-center gap-3">
            <div class="w-4 h-4 rounded-sm" style="background-color: ${colors[idx]}"></div>
            <div class="flex-1">
              <p class="text-sm font-medium">${item.category}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">${item.amount} (${item.percentage}%)</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.innerHTML = html;
};
