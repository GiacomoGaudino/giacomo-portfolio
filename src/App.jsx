
import { useState } from 'react'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'

function App() {
  const [theme, setTheme] = useState('dark')

  function toggleTheme() {
    const nextTheme = theme === 'dark'
      ? 'light'
      : 'dark'

    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">

      <nav className="mx-auto flex max-w-[1440px]
        items-center justify-between px-6 py-6 md:px-12">

        <a href="/" className="text-2xl font-bold">
          giacomo<span className="text-accent-text">.</span>
        </a>

        <button
          onClick={toggleTheme}
          aria-label="Cambia tema"
          className="rounded-full border border-border p-3"
        >
          {theme === 'dark'
            ? <Sun size={20} />
            : <Moon size={20} />
          }
        </button>

      </nav>

      <section className="mx-auto flex min-h-[80vh]
        max-w-[1440px] flex-col justify-center
        px-6 py-16 md:px-12">

        <div className="mb-8 flex items-center gap-3">

          <span className="h-2 w-2 rounded-full bg-accent" />

          <span className="font-mono text-xs
            uppercase tracking-widest text-muted">
            Available for projects
          </span>

        </div>

        <p className="mb-4 text-xl text-muted">
          Hey, I'm Giacomo.
        </p>

        <h1 className="font-display text-[clamp(3.2rem,8vw,7rem)]
          font-bold leading-none tracking-tight">

          Good design.
          <br />

          <span className="text-accent-text">
            Better code.
          </span>

        </h1>

        <p className="mt-8 max-w-lg text-lg
          leading-relaxed text-muted">

          Independent web developer building modern
          websites and custom digital solutions.

        </p>

        <a
          href="#contact"
          className="mt-10 inline-flex w-fit items-center
          gap-3 rounded-md bg-accent px-6 py-4
          font-semibold text-accent-foreground
          transition-transform hover:scale-105"
        >
          Start a project
          <ArrowUpRight size={20} />
        </a>

      </section>

      <section
        id="contact"
        className="mx-auto max-w-[1440px] px-6 py-24 md:px-12"
      >
        <h2 className="text-4xl font-bold">
          Let's work together.
        </h2>
      </section>

    </main>
  )
}

export default App
