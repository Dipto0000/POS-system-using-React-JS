import { useTheme as useThemeContext } from '../context/ThemeContext';

export const useTheme = () => {
  const { theme, toggleTheme } = useThemeContext();
  return { theme, toggleTheme, isDark: theme === 'dark' };
};
