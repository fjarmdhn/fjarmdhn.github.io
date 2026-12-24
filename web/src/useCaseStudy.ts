import { useEffect, useRef, useState } from 'react'
import { caseStudies } from './data/caseStudies'

const find = () => {
  const id = /^#\/projects\/([\w-]+)$/.exec(window.location.hash)?.[1]
  return caseStudies.find((c) => c.id === id)
}

/** The case study named by the address (#/projects/<id>), or undefined on the home page. */
export function useCaseStudy() {
  const [study, setStudy] = useState(find)
  const previous = useRef(study)

  useEffect(() => {
    const onChange = () => setStudy(find())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  // After switching pages the target did not exist when the browser tried to scroll to it.
  useEffect(() => {
    if (previous.current === study) return
    previous.current = study
    if (study) window.scrollTo?.({ top: 0, behavior: 'instant' })
    else document.getElementById(window.location.hash.slice(1))?.scrollIntoView?.({ behavior: 'instant' })
  }, [study])

  return study
}
