export const createHeader = () => {
  return `
    <header class="bg-white dark:bg-gray-800 shadow-sm dark:shadow-gray-900 sticky top-0 z-50 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-3">
            <span class="text-2xl">💼</span>
            <div>
              <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Finance Dashboard</h1>
              <p class="text-sm text-gray-600 dark:text-gray-400">Financial Overview & Analytics</p>
            </div>
          </div>
          <button 
            id="theme-toggle" 
            class="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
            aria-label="Toggle theme"
            title="Toggle dark/light mode"
          >
            <span class="text-xl" id="theme-icon">🌙</span>
          </button>
        </div>
      </div>
    </header>
  `;
};
