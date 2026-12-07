
import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()
    const { t } = useTranslation()

    const isDark = theme === 'dark'

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(isDark ? 'theme.light' : 'theme.dark')}
            className="
        flex h-10 w-10 items-center justify-center
        rounded-full border border-border
        transition-colors duration-300
        hover:bg-surface hover:text-accent-text
      "
        >
            {isDark
                ? <Sun size={18} aria-hidden="true" />
                : <Moon size={18} aria-hidden="true" />
            }
        </button>
    )
}
