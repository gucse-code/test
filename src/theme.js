const THEME_KEY = 'finance-dashboard-theme';
const DARK_MODE_CLASS = 'dark';

export const initializeTheme = () => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  
  // If theme is explicitly saved, use that
  if (savedTheme) {
    const isDark = savedTheme === 'dark';
    if (isDark) {
      document.documentElement.classList.add(DARK_MODE_CLASS);
    } else {
      document.documentElement.classList.remove(DARK_MODE_CLASS);
    }
    return isDark;
  }
  
  // Default to dark mode on initial load
  document.documentElement.classList.add(DARK_MODE_CLASS);
  return true;
};

export const toggleTheme = () => {
  const htmlElement = document.documentElement;
  const isDark = htmlElement.classList.toggle(DARK_MODE_CLASS);
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  return isDark;
};

export const getCurrentTheme = () => {
  return document.documentElement.classList.contains(DARK_MODE_CLASS) ? 'dark' : 'light';
};
