/**
 * Contact Information
 * Bipasa Maji - Full-Stack Engineer
 */

export interface ContactInfo {
  name: string;
  title: string;
  email: string;
  location: string;
  links: {
    github: string;
    linkedin: string;
    resume: string;
  };
  availability: {
    status: string;
    interests: string[];
  };
}

export const contact: ContactInfo = {
  name: "Bipasa Maji",
  title: "Computer Engineer | Open Source Enthusiast | Full-Stack Developer",
  email: "bipasamaji73@gmail.com",
  location: "Pune, India",
  
  links: {
    github: "https://github.com/bipasamaji",
    linkedin: "https://linkedin.com/in/bipasa-maji",
    resume: "https://drive.google.com/drive/folders/1A8Y5GOQyIRlLWjZjOSeVyroDVoCwbvE-?usp=sharing"
  },
  
  availability: {
    status: "Available for internships and oppurtunities",
    interests: [
      "AI research & evaluation",
      "Full-stack development",
      "ML-powered products",
      "Open source contribution",
      "Research collaboration"
    ]
  }
};

// Helper function to generate mailto link
export const getMailtoLink = (subject?: string): string => {
  const sub = subject || "Hello from your portfolio!";
  return `mailto:${contact.email}?subject=${encodeURIComponent(sub)}`;
};

// Social media links
export const socialLinks = {
  github: contact.links.github,
  linkedin: contact.links.linkedin,
  email: getMailtoLink()
};

// Professional interests
export const professionalInterests = [
  "Full-Stack Web Development",
  "Machine Learning & AI",
  "Distributed Systems Architecture",
  "Algorithm Optimization",
  "Open Source Software",
  "Technical Leadership"
];

// Currently learning
export const currentlyLearning = [
  "Advanced System Design",
  "Cloud Architecture (AWS/GCP)",
  "Deep Learning",
  "WebAssembly",
  "GraphQL"
];

export default contact;
