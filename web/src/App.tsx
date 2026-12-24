import { BackToTop } from './components/BackToTop'
import { ScrollProgress } from './components/ScrollProgress'
import { Navbar } from './components/Navbar'
import { profile } from './data/profile'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-500 dark:text-neutral-400">
        © {new Date().getFullYear()} {profile.name}
      </footer>
      <BackToTop />
    </>
  )
}
