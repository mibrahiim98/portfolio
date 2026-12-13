import type { Profile } from "@/types/profile";

/**
 * Single source of truth for all site content.
 * Everything here comes from Mohamed's CV and LinkedIn profile —
 * edit this file to update the site; components only render it.
 */
export const profile: Profile = {
  name: "Mohamed Ibrahem Saied",
  shortName: "Mohamed Ibrahem",
  initials: "MI",
  title: "Frontend Engineer",
  location: "Riyadh, Saudi Arabia",
  email: "mo.ibrahiim98@gmail.com",
  photo: "/images/mohamed.jpg",
  cvPath: "/Mohamed_Ibrahem_Saied_CV.pdf",
  intro:
    "Frontend Engineer with 5 years of professional experience building customer-facing and internal insurance applications with React, TypeScript and Next.js at Tawuniya, one of Saudi Arabia's leading insurance companies.",

  stats: [
    { value: "5", label: "Years of professional experience" },
    { value: "2023", label: "At Tawuniya since" },
    { value: "Daily", label: "Code & PR reviews" },
  ],

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/moibrahem98/" },
    { label: "GitHub", href: "https://github.com/mibrahiim98" },
    { label: "Email", href: "mailto:mo.ibrahiim98@gmail.com" },
  ],

  nav: [
    { id: "experience", label: "Experience" },
    { id: "highlights", label: "Highlights" },
    { id: "skills", label: "Skills" },
    { id: "leadership", label: "Leadership" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],

  experience: [
    {
      company: "Tawuniya",
      title: "Specialist Platform Developer (Frontend)",
      period: "Jan 2023 — Present",
      location: "Riyadh, KSA",
      summary:
        "Building customer-facing and internal insurance applications with React, TypeScript and Next.js — working with business, product, design, backend and QA teams from requirement analysis through to production.",
      responsibilities: [
        "Build and maintain customer-facing and internal insurance applications using React, TypeScript and modern frontend technologies.",
        "Translate Figma designs and business requirements into responsive, reusable React components and complete user journeys.",
        "Develop and maintain RESTful API integrations, multi-step forms, OTP verification flows, file uploads and dynamic data-driven experiences.",
        "Work closely with backend, UI/UX, business, product and QA teams throughout the development lifecycle, from requirement analysis to testing and production deployment.",
        "Review frontend pull requests daily, ensuring code quality, consistency, maintainability and adherence to development standards.",
        "Mentor and onboard new frontend developers on the application architecture, coding standards and development workflows.",
        "Manage frontend changes across DEV, QC, UAT, Beta and Production environments, resolving merge conflicts and supporting release readiness.",
        "Investigate and resolve application performance issues, environment-specific bugs and production incidents.",
        "Contribute to technical discussions and continuous improvements in frontend development practices and shared solutions.",
      ],
      stack: ["React", "Next.js", "TypeScript", "Material UI", "Tailwind CSS", "Jest"],
    },
    {
      company: "TADAWI Health Group",
      title: "Frontend Developer",
      period: "Mar 2022 — Dec 2022",
      responsibilities: [
        "Developed and maintained the company's website and internal administration dashboard using React.",
        "Implemented new frontend features and responsive interfaces, ensuring consistent functionality across browsers and devices.",
        "Integrated RESTful APIs and collaborated with backend developers to deliver new features and improve existing functionality.",
        "Maintained and enhanced existing applications while addressing bugs and improving overall user experience.",
      ],
      stack: ["React", "JavaScript", "REST APIs", "Responsive Design"],
    },
  ],

  highlights: [
    {
      title: "From Requirements to Solutions",
      description:
        "Collaborate with business stakeholders, product owners and cross-functional technical teams to analyze business requirements, propose technical solutions and deliver digital insurance products and customer-facing experiences.",
      tags: ["Requirement Analysis", "Stakeholder Collaboration", "Product Delivery"],
    },
    {
      title: "Evolving Digital Platforms",
      description:
        "Contribute to the development and evolution of Tawuniya's digital platforms, transforming business needs and product designs into scalable, maintainable frontend solutions.",
      tags: ["React", "TypeScript", "Next.js"],
    },
    {
      title: "API-Driven Product Experiences",
      description:
        "Develop API-driven features and dynamic product experiences, replacing static implementations with backend-integrated solutions and improving flexibility and maintainability.",
      tags: ["RESTful APIs", "Axios", "Dynamic Data"],
    },
    {
      title: "Frontend Architecture & Shared Components",
      description:
        "Contribute to frontend architecture and shared component development, promoting reusable solutions, consistent UI implementation and maintainable code across multiple applications.",
      tags: ["Component Architecture", "Reusable Components", "Consistency"],
    },
    {
      title: "Production Ownership",
      description:
        "Take ownership of production issues and complex frontend bugs, investigating root causes, coordinating with relevant teams and ensuring application stability across environments.",
      tags: ["Root-Cause Analysis", "Production Support", "Stability"],
    },
  ],

  marquee: {
    primary: [
      "Insurance Platforms",
      "Customer Journeys",
      "API-Driven Products",
      "Shared Components",
      "Production Stability",
    ],
    secondary: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Material UI", "Redux Toolkit", "Jest"],
  },

  skills: [
    { category: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
    {
      category: "Frameworks & Libraries",
      items: ["React.js", "Next.js", "Redux Toolkit", "React Context API", "React Router", "Formik"],
    },
    {
      category: "UI & Styling",
      items: ["Material UI (MUI)", "Tailwind CSS", "Sass", "CSS Modules", "Bootstrap", "Responsive Design"],
    },
    { category: "APIs & Integration", items: ["RESTful APIs", "Axios", "Firebase", "API Integration"] },
    { category: "Testing", items: ["Jest", "React Testing Library"] },
    { category: "Build & Tools", items: ["Vite", "Figma", "Google Tag Manager"] },
    {
      category: "Version Control & Collaboration",
      items: ["Git", "Bitbucket", "Pull Request Workflows", "Code Reviews"],
    },
    {
      category: "Engineering Practices",
      items: [
        "Component Architecture",
        "Reusable Components",
        "Performance Optimization",
        "Web Accessibility",
        "Cross-Browser Compatibility",
        "Agile Development",
      ],
    },
    {
      category: "Professional Skills",
      items: [
        "Technical Problem Solving",
        "Business & Technical Collaboration",
        "Requirement Analysis",
        "Technical Mentoring",
        "Production Support",
      ],
    },
  ],

  leadership: [
    {
      label: "Mentoring",
      text: "Mentor and onboard new frontend developers, helping them understand the application architecture, coding standards and development workflows.",
    },
    {
      label: "Code quality",
      text: "Review frontend pull requests daily and take ownership of application quality, delivery and production stability.",
    },
    {
      label: "Technical decisions",
      text: "Actively contribute to technical decision-making and continuous improvements in frontend development practices and shared solutions.",
    },
  ],

  education: [
    {
      title: "BSc Computer Science",
      institution: "Kafr El-Sheikh University — Faculty of Computers and Information",
      period: "2015 — 2019",
      details: ["Grade: Very Good (80%)", "Graduation project: Car Rental Web Application — graded Excellent"],
    },
    {
      title: "Full Stack Web Development (Python)",
      institution: "Information Technology Institute (ITI)",
      period: "May 2021 — Nov 2021",
      details: ["Intensive full-stack development training with hands-on practical projects."],
      projects: [
        {
          name: "E-commerce Store",
          stack: ["React", "Django", "Bootstrap"],
          description: "Team-developed full-stack e-commerce platform supporting product browsing, buying and selling.",
          url: "https://mid4night.store/",
        },
        {
          name: "Hajj Greeting Card Generator",
          stack: ["React", "html2canvas", "CSS3"],
          description: "Bilingual application for customizing greeting cards and exporting personalized designs as images.",
        },
      ],
    },
  ],

  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
};
