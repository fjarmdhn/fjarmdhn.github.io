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
import { CaseStudyPage } from './sections/CaseStudyPage'
import { useCaseStudy } from './useCaseStudy'

export default function App() {
  const study = useCaseStudy()

  return (
    <>
      <ScrollProgress />
      {/* Remounted per page so the scroll spy watches the sections that exist now. */}
      <Navbar key={study?.id ?? 'home'} />
      <main id="main" className="overflow-x-clip">
        {study ? (
          <CaseStudyPage study={study} />
        ) : (
          <>
            <Hero />
            <Projects />
            <Skills />
            <Experience />
            <About />
            <Contact />
          </>
        )}
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-500 dark:text-neutral-400">
        © {new Date().getFullYear()} {profile.name}
      </footer>
      <BackToTop />
    </>
  )
}
