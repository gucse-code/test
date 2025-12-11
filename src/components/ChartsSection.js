export const createChartsSection = () => {
  return `
    <section class="mb-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Monthly Revenue vs Expenses -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900 p-6 transition-all duration-300">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Monthly Revenue vs Expenses</h3>
          <div id="revenue-chart" class="min-h-48">
            <div class="flex items-center justify-center h-48 text-gray-500 dark:text-gray-400">Loading chart...</div>
          </div>
        </div>

        <!-- Revenue Breakdown -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900 p-6 transition-all duration-300">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Revenue Breakdown</h3>
          <div id="category-chart" class="min-h-48">
            <div class="flex items-center justify-center h-48 text-gray-500 dark:text-gray-400">Loading chart...</div>
          </div>
        </div>
      </div>
    </section>
  `;
};
