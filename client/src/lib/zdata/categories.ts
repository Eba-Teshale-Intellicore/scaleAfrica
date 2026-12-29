
export interface Subcategory {
  name: string;
  slug: string;
  description: string;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  subcategories: Subcategory[];
}

export const categories: Category[] = [
  {
    name: "Artificial Intelligence",
    slug: "ai",
    description:
      "Discover AI products, intelligent tools, and emerging technologies.",
    subcategories: [
      {
        name: "AI Agents",
        slug: "ai-agents",
        description: "Autonomous AI agents and intelligent assistants.",
      },
      {
        name: "Generative AI",
        slug: "generative-ai",
        description: "AI-powered content and media generation.",
      },
      {
        name: "Machine Learning",
        slug: "machine-learning",
        description: "Machine learning tools and platforms.",
      },
      {
        name: "Natural Language Processing",
        slug: "natural-language-processing",
        description: "Tools for understanding and processing language.",
      },
      {
        name: "Computer Vision",
        slug: "computer-vision",
        description: "AI tools for image and video understanding.",
      },
      {
        name: "AI Automation",
        slug: "ai-automation",
        description: "Automate workflows using artificial intelligence.",
      },
      {
        name: "AI Infrastructure",
        slug: "ai-infrastructure",
        description: "Infrastructure for building and deploying AI.",
      },
      {
        name: "AI Research",
        slug: "ai-research",
        description: "AI research tools and innovations.",
      },
      {
        name: "Voice AI",
        slug: "voice-ai",
        description: "Voice recognition and AI-powered speech.",
      },
      {
        name: "Robotics AI",
        slug: "robotics-ai",
        description: "Artificial intelligence for robotics.",
      },
    ],
  },
  {
    name: "Commerce",
    slug: "commerce",
    description:
      "Explore commerce platforms, marketplaces, and business solutions.",
    subcategories: [
      { name: "E-commerce", slug: "e-commerce", description: "Online selling platforms and tools." },
      { name: "Marketplaces", slug: "marketplaces", description: "Digital marketplace platforms." },
      { name: "Retail Technology", slug: "retail-technology", description: "Technology for modern retail." },
      { name: "Social Commerce", slug: "social-commerce", description: "Commerce through social platforms." },
      { name: "B2B Commerce", slug: "b2b-commerce", description: "Business-to-business commerce solutions." },
      { name: "D2C Commerce", slug: "d2c-commerce", description: "Direct-to-consumer platforms." },
      { name: "Payment Commerce", slug: "payment-commerce", description: "Commerce payment solutions." },
      { name: "Subscription Commerce", slug: "subscription-commerce", description: "Recurring commerce platforms." },
      { name: "Inventory Management", slug: "inventory-management", description: "Inventory tracking and management." },
      { name: "Point of Sale (POS)", slug: "point-of-sale", description: "Point-of-sale software and systems." },
    ],
  },
  {
    name: "Customer Support",
    slug: "customer-support",
    description:
      "Discover tools that improve customer service and relationships.",
    subcategories: [
      { name: "Customer Service", slug: "customer-service", description: "Customer service management tools." },
      { name: "Help Desk", slug: "help-desk", description: "Help desk and support platforms." },
      { name: "Live Chat", slug: "live-chat", description: "Real-time customer communication." },
      { name: "Chatbots", slug: "chatbots", description: "Automated customer conversations." },
      { name: "Customer Experience", slug: "customer-experience", description: "Improve customer experiences." },
      { name: "Contact Center", slug: "contact-center", description: "Contact center management solutions." },
      { name: "Customer Feedback", slug: "customer-feedback", description: "Collect and analyze customer feedback." },
      { name: "Ticket Management", slug: "ticket-management", description: "Customer support ticket systems." },
      { name: "Knowledge Base", slug: "knowledge-base", description: "Knowledge management platforms." },
      { name: "Customer Success", slug: "customer-success", description: "Customer success management tools." },
    ],
  },
];
