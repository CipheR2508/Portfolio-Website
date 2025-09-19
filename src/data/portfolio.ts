import { Experience, Project, Education, Certification, Achievement, Skill } from '../types/portfolio';

export const personalInfo = {
  name: "Ishan Nerli",
  title: "Full Stack Developer",
  email: "nerli.ishan@gmail.com",
  phone: "9511652199",
  location: "Your Location",
  bio: "Passionate full-stack developer with expertise in modern web technologies. I create elegant solutions that bridge the gap between design and functionality, delivering exceptional user experiences.",
  profileImage: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
  resumeUrl: "/ForPortfolio.pdf"
};

export const skills: Skill[] = [
  { name: "JavaScript", level: 90, category: "Frontend" },
  { name: "TypeScript", level: 85, category: "Frontend" },
  { name: "React", level: 90, category: "Frontend" },
  { name: "Vue.js", level: 80, category: "Frontend" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "Python", level: 80, category: "Backend" },
  { name: "PostgreSQL", level: 75, category: "Database" },
  { name: "MongoDB", level: 80, category: "Database" },
  { name: "AWS", level: 70, category: "Cloud" },
  { name: "Docker", level: 75, category: "DevOps" },
  { name: "Git", level: 90, category: "Tools" },
  { name: "Figma", level: 70, category: "Design" }
];

export const experiences: Experience[] = [
  {
    id: "1",
    title: "Senior Full Stack Developer",
    company: "Tech Solutions Inc.",
    location: "Remote",
    duration: "2022 - Present",
    description: [
      "Led development of scalable web applications serving 100k+ users",
      "Architected microservices infrastructure reducing response time by 40%",
      "Mentored junior developers and established coding standards",
      "Collaborated with cross-functional teams to deliver projects on time"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"]
  },
  {
    id: "2",
    title: "Full Stack Developer",
    company: "Digital Innovations Ltd.",
    location: "New York, NY",
    duration: "2020 - 2022",
    description: [
      "Developed and maintained multiple client-facing applications",
      "Implemented responsive designs improving mobile user engagement by 60%",
      "Optimized database queries reducing load times by 35%",
      "Participated in agile development processes and code reviews"
    ],
    technologies: ["Vue.js", "Express.js", "MongoDB", "Redis"]
  }
];

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Redis"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    imageUrl: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, team collaboration features, and analytics dashboard.",
    technologies: ["Vue.js", "Firebase", "Tailwind CSS", "Chart.js"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    imageUrl: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: "3",
    title: "Weather Analytics Dashboard",
    description: "Real-time weather analytics dashboard with data visualization, forecasting, and location-based insights.",
    technologies: ["React", "D3.js", "Python", "FastAPI", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    imageUrl: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

export const education: Education[] = [
  {
    id: "1",
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    location: "Your City, State",
    duration: "2016 - 2020",
    gpa: "3.8/4.0",
    achievements: [
      "Magna Cum Laude",
      "Dean's List for 6 semesters",
      "Computer Science Department Award"
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "1",
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialUrl: "https://aws.amazon.com/certification/"
  },
  {
    id: "2",
    name: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    date: "2022",
    credentialUrl: "https://cloud.google.com/certification"
  },
  {
    id: "3",
    name: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "2021",
    credentialUrl: "https://university.mongodb.com/"
  }
];

export const achievements: Achievement[] = [
  {
    id: "1",
    title: "Best Innovation Award",
    description: "Recognized for developing an AI-powered customer service solution that improved response time by 70%",
    date: "2023",
    category: "Professional"
  },
  {
    id: "2",
    title: "Open Source Contributor",
    description: "Active contributor to popular open-source projects with 500+ GitHub stars across repositories",
    date: "2022-Present",
    category: "Community"
  },
  {
    id: "3",
    title: "Hackathon Winner",
    description: "First place in TechCrunch Disrupt Hackathon for developing a sustainable tech solution",
    date: "2022",
    category: "Competition"
  }
];