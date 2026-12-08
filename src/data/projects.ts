import type { PortfolioProject } from "@/types/portfolio";

export const projects: PortfolioProject[] = [
  {
    id: "federated-agentic-mesh",
    title: "Federated Agentic Mesh (FAM)",
    fullTitle: "Federated Agentic Mesh for Intelligent Enterprise Collaboration",
    category: "AI / Multi-agent systems",
    description:
      "A multi-agent platform designed for collaboration across Finance, Sales, Procurement, HR, and Operations, using retrieval-augmented generation and local language models.",
    visualLabel: "Finance · Sales · Procurement · HR · Operations",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "SQLite",
      "RAG",
      "Ollama",
      "Qwen3:8B",
      "Machine Learning",
      "NLP",
    ],
    outcomes: [
      {
        value: "92.74%",
        label: "Intent classification accuracy",
      },
      {
        value: "95.59%",
        label: "Recall@5",
      },
      {
        value: "Zero",
        label: "Cross-department data leakage in the evaluated test suite",
      },
    ],
    links: [],
    featured: true,
  },
  {
    id: "business-operations-crm",
    title: "Business Operations & CRM Management System",
    category: "Business operations",
    description:
      "A business operations and customer relationship management application built with React, Vite, and Firebase.",
    visualLabel: "Business operations · CRM",
    technologies: ["React", "Vite", "Firebase"],
    links: [
      {
        label: "Open live application",
        href: "https://parit-enterprises.web.app",
      },
    ],
  },
  {
    id: "e-certificate-platform",
    title: "E-Certificate Generation Platform",
    category: "Certificate generation",
    description:
      "A certificate-generation platform built with Flask and SQLite, with PDF generation through ReportLab and QR-based certificate verification.",
    visualLabel: "Generation · QR verification",
    technologies: ["Flask", "SQLite", "ReportLab"],
    links: [],
  },
  {
    id: "ai-image-generation",
    title: "AI Image Generation Experiments",
    category: "Generative AI",
    description:
      "A set of image-generation and image-to-image experiments using Stable Diffusion and Pix2Pix GAN.",
    visualLabel: "Stable Diffusion · Pix2Pix GAN",
    technologies: ["Stable Diffusion", "Pix2Pix GAN"],
    links: [],
  },
];
