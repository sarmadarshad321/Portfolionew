/**
 * Projects with live deployments and public source.
 * Descriptions reflect what each live app does; `stack` and `highlights`
 * are taken from each repository's actual dependencies. No usage metrics
 * are listed because none are publicly verifiable — add real ones here
 * if you have analytics for a project.
 */

export type ProjectCategory = "Business" | "Fintech" | "Health" | "AI" | "Community" | "Productivity";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  highlights: string[];
  image: string;
  live: string;
  repo: string;
  featured?: boolean;
};

const gh = (repo: string) => `https://github.com/sarmadarshad321/${repo}`;
const img = (file: string) => `/project-images/${file}.webp`;

export const projects: Project[] = [
  {
    slug: "job-application-tracker",
    name: "Job Application Tracker",
    tagline: "Track job applications and interviews",
    description: "A full-stack application to manage job applications, track interview dates, company details and application status in one place.",
    category: "Productivity",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    highlights: [
      "Complete MERN stack implementation",
      "Track application status and interview dates",
      "Organized job search management",
      "Responsive design for all devices",
    ],
    image: img("job-application-tracker"),
    live: "https://job-application-tracker-zeta-lake.vercel.app/",
    repo: gh("JobApplicationTracker"),
    featured: true,
  },
  {
    slug: "zakat-care",
    name: "ZakatCare",
    tagline: "Zakat calculation and distribution platform",
    description: "A web application for calculating Zakat, managing donations and distributing to those in need using Islamic principles.",
    category: "Community",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    highlights: [
      "Zakat calculation based on Islamic standards",
      "Donation management system",
      "Full MERN stack architecture",
      "User-friendly interface",
    ],
    image: img("zakat-care"),
    live: "https://zakat-care-swart.vercel.app/",
    repo: gh("ZakatCare"),
    featured: true,
  },
  {
    slug: "devxcript-student-portal",
    name: "Devxcript Student Portal",
    tagline: "Learning management system for students",
    description: "A comprehensive student portal for managing courses, assignments, grades and academic resources in one centralized platform.",
    category: "Productivity",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    highlights: [
      "Course and assignment management",
      "Grade tracking system",
      "Resource library access",
      "Student dashboard",
    ],
    image: img("devxcript-student-portal"),
    live: "https://devxcript-student-portal-main.vercel.app/",
    repo: gh("Devxcript-Student-Portal---main"),
    featured: true,
  },
  {
    slug: "indoor-arena-booking",
    name: "Indoor Arena Booking System",
    tagline: "Sports venue reservation platform",
    description: "A complete booking system for indoor sports arenas with real-time availability, schedule management and reservation confirmation.",
    category: "Business",
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    highlights: [
      "Real-time availability updates",
      "Booking management system",
      "Schedule optimization",
      "Payment integration ready",
    ],
    image: img("indoor-arena-booking"),
    live: "https://indoor-arena-booking-system.vercel.app/",
    repo: gh("Indoor-arena-booking-system"),
    featured: true,
  },
  {
    slug: "ai-project",
    name: "AI Project",
    tagline: "AI-powered web application",
    description: "An innovative project leveraging AI capabilities to solve real-world problems with machine learning and intelligent automation.",
    category: "AI",
    stack: ["React", "Node.js", "OpenAI API", "Tailwind CSS"],
    highlights: [
      "AI integration and automation",
      "Intelligent problem solving",
      "Modern tech stack",
      "Scalable architecture",
    ],
    image: img("ai-project"),
    live: "https://ai-project-two-jet.vercel.app/",
    repo: gh("AI--Project"),
  },
  {
    slug: "bluemondsolutions",
    name: "BlueMoon Solutions",
    tagline: "Corporate business solutions platform",
    description: "A professional business solutions platform providing services, portfolio showcase and client engagement tools.",
    category: "Business",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    highlights: [
      "Corporate portfolio showcase",
      "Client management tools",
      "Service offerings display",
      "Professional design",
    ],
    image: img("bluemondsolutions"),
    live: "https://bluemondsolutions-k3el.vercel.app/",
    repo: gh("bluemondsolutions"),
  },
  {
    slug: "gaming-web-zone",
    name: "Gaming Web Zone",
    tagline: "Gaming community and resource hub",
    description: "A community platform for gamers featuring game reviews, news, forums and gaming resources all in one place.",
    category: "Community",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    highlights: [
      "Gaming community hub",
      "Game reviews and ratings",
      "Discussion forums",
      "News aggregation",
    ],
    image: img("gaming-web-zone"),
    live: "https://gaming-web-zone.vercel.app/",
    repo: gh("GamingWebZone"),
  },
  {
    slug: "eye-opticsweb",
    name: "Eye Optics Web",
    tagline: "Optical store e-commerce platform",
    description: "A modern e-commerce platform for eyeglasses and optical products with product catalog, shopping cart and online ordering.",
    category: "Business",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    highlights: [
      "Product catalog and filtering",
      "Shopping cart functionality",
      "Online ordering system",
      "Responsive design",
    ],
    image: img("eye-opticsweb"),
    live: "https://eye-opticsweb.vercel.app/",
    repo: gh("Eye-opticsweb"),
  },
  {
    slug: "meditics-medical",
    name: "Meditics Medical Page",
    tagline: "Medical clinic and healthcare platform",
    description: "A healthcare platform for medical services, appointment booking, doctor profiles and patient information management.",
    category: "Health",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    highlights: [
      "Doctor profiles and specializations",
      "Appointment booking system",
      "Patient portal",
      "Healthcare information",
    ],
    image: img("meditics-medical"),
    live: "https://meditics-medical-page.vercel.app/",
    repo: gh("Meditics-Medical-Page"),
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  ...(Array.from(new Set(projects.map((p) => p.category))) as ProjectCategory[]),
];
