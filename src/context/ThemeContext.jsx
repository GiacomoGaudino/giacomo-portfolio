
import {
    createContext,
    useState,
    useEffect,
    useContext,
} from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme')

        return ['dark', 'light'].includes(savedTheme)
            ? savedTheme
            : 'dark'
    })

    useEffect(() => {
        document.documentElement.dataset.theme = theme
        localStorage.setItem('theme', theme)
    }, [theme])

    function toggleTheme() {
        setTheme(previousTheme =>
            previousTheme === 'dark' ? 'light' : 'dark'
        )
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)

    if (!context) {
        throw new Error(
            'useTheme must be used within a ThemeProvider'
        )
    }

    return context
}
