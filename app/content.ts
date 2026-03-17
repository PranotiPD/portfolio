export type SocialLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
};

export type Experience = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
};

export type Education = {
  degree: string;
  school: string;
  location?: string;
  period: string;
};

export const portfolio = {
  name: "Pranoti Durugkar",
  role: "Backend Engineer (Java · Spring Boot)",
  tagline: "I build backend-heavy systems: microservices, secure APIs, and scalable integrations.",
  location: "Pune, India",
  summary:
    "I build reliable backend services with Java and Spring Boot—APIs, integrations, databases, and performance improvements. I also collaborate with frontend teams to deliver smooth end-to-end features.",
  email: "pranoti.durugkar@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/pranotipd" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle/" },
    { label: "LeetCode", href: "https://leetcode.com/u/pranotipd/" },
    { label: "Resume", href: "/resume" },
  ] satisfies SocialLink[],
  highlights: [
    "Backend-heavy engineer: APIs, databases, and integrations.",
    "Performance-minded: profiling, caching, and query optimization.",
    "Pragmatic delivery: clean code, observability, and reliable releases.",
  ],
  skills: [
    "TypeScript",
    "Java",
    "Spring Boot",
    "Spring Security",
    "REST APIs",
    "Microservices",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Kafka",
    "Docker",
    "AWS",
  ],
  experience: [
    {
      title: "Software Developer",
      company: "Sarvatra Technologies",
      period: "Jul 2024 — Present · Pune, Maharashtra",
      bullets: [
        "Designed and implemented Spring Boot microservices from scratch, improving modularity and deployment velocity.",
        "Optimized database performance by writing efficient queries, adding indexes/sequences, and resolving ORM-related issues to reduce response times.",
        "Built Jenkins declarative pipelines (Jenkinsfile) with automated unit tests, static analysis, and artifact versioning to streamline CI/CD.",
        "Implemented JWT-based authentication and authorization with Spring Security for secure, stateless service-to-service access.",
        "Integrated Apache Kafka producers/consumers to improve scalability and decouple services.",
      ],
    },
    {
      title: "Member of Technical Staff",
      company: "Mindstix Software Labs",
      period: "Dec 2022 — Jun 2023 · Pune, Maharashtra",
      bullets: [
        "Wrote comprehensive unit and integration test suites, increasing test coverage by 80% and improving reliability.",
        "Streamlined delivery by applying Agile practices and automating repetitive workflows to accelerate feature development.",
        "Participated in requirement discussions, code reviews, and bug fixing to improve maintainability and code quality.",
        "Supported CI/CD pipelines to build and deploy front-end and back-end services to development environments.",
      ],
    },
  ] satisfies Experience[],
  projects: [
    {
      name: "Payments / Orders Service",
      description:
        "Spring Boot microservice with secure APIs, database schema design, and improved latency under load.",
      tags: ["Java", "Spring Boot", "PostgreSQL"],
      repo: "https://github.com/pranotipd",
    },
    {
      name: "Internal Admin Tools",
      description:
        "Role-based admin endpoints and audit logs with integration workflows; focused on correctness and observability.",
      tags: ["Spring Security", "REST", "Monitoring"],
      repo: "https://github.com/pranotipd",
    },
    {
      name: "Portfolio Website",
      description:
        "A clean personal site with lightweight animations and fast load times.",
      tags: ["Next.js", "Tailwind", "Framer Motion"],
      repo: "https://github.com/pranotipd",
    },
  ] satisfies Project[],
  education: [
    {
      degree: "Master of Computer Application (MCA)",
      school: "VIT",
      location: "Vellore, Tamil Nadu",
      period: "2024 — 2026",
    },
    {
      degree: "Bachelor of Computer Science and Engineering",
      school: "Fergusson College",
      location: "Pune, Maharashtra",
      period: "2018 — 2021",
    },
  ] satisfies Education[],
} as const;

