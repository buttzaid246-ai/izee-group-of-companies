import ProjectsHero from '../components/ProjectsHero'
import ProjectCategory from '../components/ProjectCategory'
import GetServiceCTA from '../components/GetServiceCTA'
import {
  Code2, Bot, Sparkles, GraduationCap, Smartphone,
  Monitor, Palette, LayoutTemplate, Server,
} from 'lucide-react'

const categories = [
  {
    id: 'software-development',
    icon: Code2,
    label: 'Software Development',
    dark: true,
    projects: [
      { title: 'Retail Inventory System', description: 'A custom inventory & sales tracking system built for a multi-branch retail chain.', tags: ['React', 'Node.js', 'PostgreSQL'] },
      { title: 'Logistics Dashboard', description: 'Real-time fleet tracking and delivery management dashboard.', tags: ['Next.js', 'MongoDB'] },
      { title: 'Internal HR Tool', description: 'Employee management and payroll automation tool.', tags: ['TypeScript', 'Express'] },
    ],
  },
  {
    id: 'ai-agents',
    icon: Bot,
    label: 'AI Agents',
    dark: false,
    projects: [
      { title: 'Customer Support Agent', description: 'AI agent handling tier-1 support queries across chat and email.', tags: ['OpenAI', 'LangChain'] },
      { title: 'Sales Qualifier Bot', description: 'Lead-qualifying AI agent integrated with CRM.', tags: ['AI Agent', 'CRM'] },
      { title: 'Document Q&A Agent', description: 'Internal knowledge-base agent for instant document search.', tags: ['RAG', 'Vector DB'] },
    ],
  },
  {
    id: 'ai-automation',
    icon: Sparkles,
    label: 'AI Automation',
    dark: true,
    projects: [
      { title: 'Invoice Automation', description: 'Automated invoice extraction and processing pipeline.', tags: ['Automation', 'OCR'] },
      { title: 'Social Media Scheduler', description: 'AI-powered content generation and scheduling system.', tags: ['n8n', 'AI'] },
      { title: 'Lead Enrichment Pipeline', description: 'Automated lead scoring and enrichment workflow.', tags: ['Zapier', 'AI'] },
    ],
  },
  {
    id: 'mobile-apps',
    icon: Smartphone,
    label: 'Mobile Apps',
    dark: false,
    projects: [
      { title: 'Delivery Tracking App', description: 'Cross-platform app for real-time order tracking.', tags: ['React Native'] },
      { title: 'Fitness Companion App', description: 'Workout and nutrition tracking mobile app.', tags: ['Flutter'] },
      { title: 'Booking App', description: 'Appointment booking app for a service business.', tags: ['React Native'] },
    ],
  },
  {
    id: 'web-development',
    icon: Monitor,
    label: 'Web Development',
    dark: true,
    projects: [
      { title: 'Corporate Website', description: 'Multi-page corporate site with CMS integration.', tags: ['Next.js', 'CMS'] },
      { title: 'E-commerce Store', description: 'Full online store with payment integration.', tags: ['React', 'Stripe'] },
      { title: 'SaaS Landing Page', description: 'High-converting landing page for a SaaS product.', tags: ['Vite', 'Tailwind'] },
    ],
  },
  {
    id: 'ui-ux-design',
    icon: Palette,
    label: 'UI/UX Design',
    dark: false,
    projects: [
      { title: 'Banking App Redesign', description: 'Complete UX overhaul for a mobile banking app.', tags: ['Figma', 'UX'] },
      { title: 'Dashboard UI Kit', description: 'Custom design system for an analytics dashboard.', tags: ['Design System'] },
      { title: 'E-commerce UX Flow', description: 'Checkout flow redesign to reduce cart abandonment.', tags: ['UX Research'] },
    ],
  },
  {
    id: 'branding',
    icon: LayoutTemplate,
    label: 'Branding',
    dark: true,
    projects: [
      { title: 'Startup Brand Identity', description: 'Logo, color system, and brand guidelines for a fintech startup.', tags: ['Branding'] },
      { title: 'Restaurant Rebrand', description: 'Full visual rebrand including menu and packaging design.', tags: ['Print', 'Identity'] },
      { title: 'Tech Brand Refresh', description: 'Modernized brand identity for a software company.', tags: ['Identity'] },
    ],
  },
  {
    id: 'cloud-devops',
    icon: Server,
    label: 'Cloud & DevOps',
    dark: false,
    projects: [
      { title: 'CI/CD Pipeline Setup', description: 'Automated deployment pipeline for a microservices app.', tags: ['Docker', 'GitHub Actions'] },
      { title: 'Cloud Migration', description: 'Migrated legacy infrastructure to AWS.', tags: ['AWS'] },
      { title: 'Server Monitoring System', description: 'Real-time monitoring and alerting setup.', tags: ['DevOps'] },
    ],
  },
  {
    id: 'training',
    icon: GraduationCap,
    label: 'Training',
    dark: true,
    projects: [
      { title: 'AI for Business Workshop', description: 'Corporate training program on practical AI adoption.', tags: ['Training'] },
      { title: 'Web Dev Bootcamp', description: '8-week hands-on web development training cohort.', tags: ['Bootcamp'] },
      { title: 'Team Upskilling Program', description: 'Custom training for an internal dev team.', tags: ['Corporate Training'] },
    ],
  },
]

export default function Projects() {
  return (
    <>
      <ProjectsHero />
      {categories.map((cat) => (
        <ProjectCategory key={cat.id} {...cat} />
      ))}
      <GetServiceCTA />
    </>
  )
}