import ServicesHero from '../components/ServicesHero'
import ServiceSection from '../components/ServiceSection'
import ServicesFAQ from '../components/ServicesFAQ'

import { Code2, Bot, Sparkles, GraduationCap, Smartphone, Monitor, Palette, LayoutTemplate, Server } from 'lucide-react'

export default function Services() {
  return (
    <>
      <ServicesHero />

      <ServiceSection
        icon={Code2}
        title="Software Development"
        description="Custom web and mobile applications built from scratch — designed around how your business actually works, not a generic template."
        features={[
          'Full-stack web application development',
          'Custom admin dashboards and portals',
          'API design and third-party integrations',
          'Scalable architecture from day one',
          'Ongoing maintenance and support',
        ]}
        dark={true}
      />

      <ServiceSection
        icon={Bot}
        title="AI Agents"
        description="Custom-built AI agents that handle support, sales, and internal workflows — working around the clock without adding headcount."
        features={[
          'Customer support agents trained on your data',
          'Sales qualification and lead follow-up bots',
          'Internal workflow automation agents',
          'Multi-channel deployment (web, WhatsApp, email)',
          'Continuous learning and improvement',
        ]}
        dark={false}
        reverse={true}
      />

      <ServiceSection
        icon={Sparkles}
        title="AI Solutions"
        description="End-to-end AI integration — chatbots, process automation, and data insights — built into your existing systems."
        features={[
          'AI chatbot integration for any platform',
          'Business process automation',
          'Data analysis and reporting pipelines',
          'Document processing and extraction',
          'Custom AI model fine-tuning',
        ]}
        dark={true}
      />

      <ServiceSection
        icon={GraduationCap}
        title="Digital Skills Training"
        description="Hands-on bootcamps and direct one-on-one teaching in digital and AI skills — practical, job-ready ability, not just theory."
        features={[
          'One-on-one and group training sessions',
          'AI tools and automation for professionals',
          'Web development fundamentals',
          'Digital marketing and content strategy',
          'Custom curriculum for your team',
        ]}
        dark={false}
        reverse={true}
      />

      <ServiceSection
        icon={Smartphone}
        title="Mobile App Development"
        description="Native and cross-platform mobile apps for iOS and Android, built for performance and a smooth user experience."
        features={[
          'iOS and Android app development',
          'Cross-platform with React Native',
          'App Store and Play Store submission',
          'Push notifications and offline support',
          'Performance optimization and testing',
        ]}
        dark={true}
      />

      <ServiceSection
        icon={Monitor}
        title="Web App Development"
        description="Fast, responsive web applications and dashboards tailored to your workflow — from internal tools to customer-facing platforms."
        features={[
          'Responsive design for all screen sizes',
          'Custom dashboards and data visualization',
          'E-commerce and booking platforms',
          'Real-time features and live updates',
          'SEO-friendly architecture',
        ]}
        dark={false}
        reverse={true}
      />

      <ServiceSection
        icon={Palette}
        title="Graphic Designing"
        description="Logos, branding, social media creatives, and marketing visuals that keep your brand consistent across every platform."
        features={[
          'Logo and brand identity design',
          'Social media graphics and templates',
          'Marketing materials and banners',
          'Pitch deck and presentation design',
          'Brand guideline documentation',
        ]}
        dark={true}
      />

      <ServiceSection
        icon={LayoutTemplate}
        title="WordPress Development"
        description="Custom WordPress websites and themes — easy content management without compromising on design or speed."
        features={[
          'Custom theme design and development',
          'Plugin development and integration',
          'WooCommerce store setup',
          'Speed and performance optimization',
          'Security hardening and backups',
        ]}
        dark={false}
        reverse={true}
      />

      <ServiceSection
        icon={Server}
        title="Domain & Hosting Management"
        description="Domain registration, hosting setup, and ongoing server management so your website stays online, secure, and fast."
        features={[
          'Domain registration and DNS management',
          'Hosting setup and configuration',
          'SSL certificate installation',
          'Server monitoring and uptime tracking',
          'Regular backups and security updates',
        ]}
        dark={true}
      />
      <ServicesFAQ />

    </>
  )
}