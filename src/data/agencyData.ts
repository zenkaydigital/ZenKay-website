export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
  outcome: string;
}

export interface WhyChooseUsItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export interface ProcessItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "web-dev",
    iconName: "Globe",
    title: "Website Development",
    description: "Professional websites designed to convert visitors into customers.",
    outcome: "Increased user engagement, lower bounce rates, and optimized speed performance."
  },
  {
    id: "web-app",
    iconName: "Code",
    title: "Web Applications",
    description: "Custom platforms built around your business needs.",
    outcome: "Scalable systems that automate custom business models and interface smoothly with APIs."
  },
  {
    id: "business-tools",
    iconName: "Cpu",
    title: "Business Tools",
    description: "Tools that simplify operations and improve efficiency.",
    outcome: "Reduces repetitive manual tasks, simplifies records management, and improves operational focus."
  },
  {
    id: "ai-solutions",
    iconName: "Brain",
    title: "AI Solutions",
    description: "Practical AI integrations that save time and improve productivity.",
    outcome: "Saves employee hours by automating text drafting, data parsing, and smart searches."
  },
  {
    id: "automation",
    iconName: "Zap",
    title: "Automation",
    description: "Reduce repetitive work and streamline workflows.",
    outcome: "Eradicates manual data entry errors and synchronizes records instantly across business tools."
  },
  {
    id: "marketing",
    iconName: "TrendingUp",
    title: "Digital Marketing",
    description: "Reach more customers through strategic campaigns.",
    outcome: "Generates high-intent lead funnels, scaling sales opportunities and optimizing advertising spend."
  },
  {
    id: "seo",
    iconName: "Search",
    title: "SEO Optimization",
    description: "Improve search visibility and attract organic traffic.",
    outcome: "Elevates Google ranks on high-intent keywords to capture customers looking for your services."
  },
  {
    id: "social-media",
    iconName: "Share2",
    title: "Social Media Management",
    description: "Build engagement and strengthen your online presence.",
    outcome: "Expands audience reach and builds trust through active, highly professional channels."
  },
  {
    id: "branding",
    iconName: "Award",
    title: "Branding & Design",
    description: "Create a memorable and professional brand identity.",
    outcome: "Builds industry authority with cohesive, premium graphics and layout standards."
  },
  {
    id: "media-mgmt",
    iconName: "Video",
    title: "Media Management",
    description: "Manage and grow your digital footprint effectively.",
    outcome: "Streamlines creative distribution and keeps video, audio, and visual assets accessible and aligned."
  }
];

export const whyChooseUsData: WhyChooseUsItem[] = [
  {
    id: "customer-first",
    iconName: "HeartHandshake",
    title: "Customer-First Approach",
    description: "We don't sell generic packages. We align our technology recommendations directly with your current revenue and operational metrics."
  },
  {
    id: "tech-stack",
    iconName: "Terminal",
    title: "Modern Technology Stack",
    description: "We code using React, Next.js, and Tailwind CSS. This ensures your site loads instantly on mobile and satisfies modern Google ranking factors."
  },
  {
    id: "transparent-proc",
    iconName: "Eye",
    title: "Transparent Process",
    description: "You have real-time access to our staging servers and code repositories. You will know exactly what is built and delivered weekly."
  },
  {
    id: "scalable-sol",
    iconName: "Layers",
    title: "Scalable Solutions",
    description: "We write clean, modular code. This makes it straightforward to add features, integrations, or AI tools later without rebuilding."
  },
  {
    id: "long-support",
    iconName: "LifeBuoy",
    title: "Long-Term Support",
    description: "We act as your technical partners. We provide continuous optimization, security updates, and performance monitoring."
  },
  {
    id: "fast-comm",
    iconName: "MessageSquare",
    title: "Fast Communication",
    description: "No corporate gatekeepers. You communicate directly with the builders of your project, getting updates and resolving issues without delay."
  }
];

export const statsData: StatItem[] = [
  {
    id: "stat-projects",
    value: "20+",
    label: "Projects Built"
  },
  {
    id: "stat-stack",
    value: "Modern",
    label: "Tech Stack"
  },
  {
    id: "stat-comm",
    value: "100%",
    label: "Transparent Communication"
  },
  {
    id: "stat-partner",
    value: "Long-Term",
    label: "Partnership focus"
  }
];

export const portfolioData: PortfolioItem[] = [
  {
    id: "proj-marine",
    title: "Marine Image Enhancement System",
    category: "AI / Computer Vision",
    description: "AI-powered image enhancement using deep learning and SRGAN technology to enhance visibility in subsea environments.",
    image: "/images/portfolio/corporate.png",
    tags: ["Python", "PyTorch", "SRGAN", "OpenCV", "Deep Learning"]
  },
  {
    id: "proj-rainfall",
    title: "Rainfall Analytics Dashboard",
    category: "Data Visualization",
    description: "Interactive analytics platform with mapping, geospatial visualization, and historic trend forecasting features.",
    image: "/images/portfolio/dashboard.png",
    tags: ["Next.js", "Leaflet", "Tailwind CSS", "Recharts", "TypeScript"]
  },
  {
    id: "proj-business-auto",
    title: "Business Automation Tool",
    category: "Automation",
    description: "Workflow automation solution designed to eliminate manual data syncs and improve operational efficiency across CRM databases.",
    image: "/images/portfolio/automation.png",
    tags: ["Node.js", "Zapier", "Webhooks", "PostgreSQL", "REST APIs"]
  },
  {
    id: "proj-corporate-site",
    title: "Corporate Business Website",
    category: "Web Development",
    description: "Professional high-performance website optimized for search engines, mobile responsiveness, and client lead generation.",
    image: "/images/portfolio/marketing.png",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "SEO Ready"]
  },
  {
    id: "proj-ai-assistant",
    title: "AI Productivity Assistant",
    category: "AI Solutions",
    description: "Custom AI-powered solution built to simplify internal business operations and generate documents using Large Language Models.",
    image: "/images/portfolio/branding.png",
    tags: ["Next.js", "OpenAI API", "LangChain", "Vector Databases", "Vercel"]
  }
];

export const processData: ProcessItem[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Align & Scope",
    description: "We analyze your operations, bottlenecks, and commercial objectives to define a clear technical scope."
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Design & Prototype",
    description: "We translate user paths into high-fidelity interactive UI layouts to visualize the solution before coding."
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Build & Test",
    description: "Our engineers write clean Next.js & React code, performing complete cross-viewport testing for reliability."
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Deploy & Optimize",
    description: "We deploy the application to high-performance servers, configure metadata rules, and offer ongoing support."
  }
];

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "What services do you offer?",
    answer: "We specialize in website development, custom web applications, operations tools, AI solutions, workflow automation, SEO, digital marketing, social media management, brand identity development, and media asset management."
  },
  {
    id: "faq-2",
    question: "How long does a website project take?",
    answer: "A custom corporate website project generally takes between 3 to 5 weeks from planning to production launch. Custom dashboards or AI automation tools usually require 6 to 12 weeks depending on scale."
  },
  {
    id: "faq-3",
    question: "Do you offer ongoing support?",
    answer: "Yes. We provide continuous technical support, server monitoring, security updates, and performance tuning via monthly retainer partnerships, ensuring your digital tools remain stable."
  },
  {
    id: "faq-4",
    question: "Can you improve an existing website?",
    answer: "Absolutely. We can perform technical audits, optimize load speeds, update responsive mobile layouts, restructure navigation flow for conversions, or completely rebuild legacy portals using modern frameworks like Next.js."
  },
  {
    id: "faq-5",
    question: "Do you provide digital marketing services?",
    answer: "Yes, we structure conversion-focused lead generation campaigns, set up targeted keyword funnels, optimize metadata for Google visibility, and coordinate social media content calendars."
  },
  {
    id: "faq-6",
    question: "How do we get started?",
    answer: "Simply use our contact form or click any button to Book a Free Consultation. We will schedule a brief meeting to review your goals, outline structural requirements, and present a transparent proposal."
  },
  {
    id: "faq-7",
    question: "What industries do you work with?",
    answer: "We work with professional services, logistics, B2B SaaS startups, e-commerce brands, real estate companies, and operational firms looking to simplify manual workflows and grow their online presence."
  }
];
