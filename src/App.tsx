import { certifications, journey, projects, sectionCopy, skills } from './data/portfolio'
import { Certifications } from './components/sections/Certifications'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/sections/Footer'
import { Hero, type NavItem } from './components/sections/Hero'
import { Journey } from './components/sections/Journey'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Stats } from './components/sections/Stats'

// Jump-link chips only point at sections that actually render.
const nav: NavItem[] = [
  { id: 'skills', label: sectionCopy.skills.title, show: skills.length > 0 },
  { id: 'projects', label: sectionCopy.projects.title, show: projects.length > 0 },
  { id: 'journey', label: sectionCopy.journey.title, show: journey.length > 0 },
  { id: 'certifications', label: sectionCopy.certifications.title, show: certifications.length > 0 },
  { id: 'contact', label: sectionCopy.contact.title, show: true },
]
  .filter((item) => item.show)
  .map(({ id, label }) => ({ id, label }))

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="nb-btn fixed top-3 left-3 z-50 -translate-y-24 bg-paper px-4 py-2 font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div id="top" className="mx-auto w-full max-w-[820px] px-5 sm:px-8">
        <Hero nav={nav} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Stats />
          <Skills />
          <Projects />
          <Journey />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
