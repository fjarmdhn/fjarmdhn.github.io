export type ProjectStatus = 'live' | 'in-development' | 'private' | 'archived'

export interface Project {
  id: string
  title: string
  status: ProjectStatus
  summary: string
  role: string
  stack: string[]
  url?: string
  image?: string
}

export interface SkillGroup {
  name: string
  skills: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  bullets: string[]
}

export interface Profile {
  name: string
  title: string
  tagline: string
  email: string
  github: string
  linkedin: string
  cv: { en: string; id: string }
  about: string
}
