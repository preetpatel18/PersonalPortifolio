export const experiences = [
  {
    id: "american-express",
    company: "American Express",
    monogram: "AMEX",
    title: "Software Engineer Intern",
    dates: "Incoming Summer 2027",
    location: "Sunrise, FL",
    employmentType: "Internship",
    accent: "#1E56A0",
    summary:
      "developing scalable enterprise applications, rest apis, and microservices with java and go.",
    highlights: [
      "Develop, test, and deploy scalable enterprise applications, REST APIs, and microservices across cloud platforms and user interfaces within an Agile Scrum team using Java and Go.",
    ],
    metrics: [{ value: "Java · Go", label: "Enterprise Microservices" }],
    technologies: ["Java", "Go", "REST APIs", "Microservices", "Agile Scrum"],
  },
  {
    id: "ge-appliances",
    company: "GE Appliances",
    monogram: "GE",
    title: "Software Engineer Intern",
    dates: "Aug 2026 – Dec 2026",
    location: "Louisville, KY",
    employmentType: "Internship",
    accent: "#1B6B5A",
    summary:
      "refactored an android timer app with 100+ kotlin tests, cut ci/cd runtime by 70 minutes, and added flutter/firebase logging across 10,000+ appliances.",
    highlights: [
      "Refactored an Android-based timer application into modular, maintainable components and developed 100+ automated tests in Kotlin to validate functionality and prevent software regressions.",
      "Optimized shared CI/CD pipelines across Android devices using GitHub Actions, Docker, Linux, and shell scripting, reducing workflow execution time by an average of 70 minutes.",
      "Implemented Firebase logging using Flutter and Dart across software features used by 10,000+ connected appliances, improving system observability and debugging capabilities.",
    ],
    metrics: [
      { value: "100+", label: "Automated Kotlin Tests" },
      { value: "-70 min", label: "Avg CI/CD Runtime" },
      { value: "10,000+", label: "Connected Appliances" },
    ],
    technologies: [
      "Kotlin",
      "Flutter",
      "Dart",
      "Firebase",
      "GitHub Actions",
      "Docker",
      "Linux",
      "Shell Scripting",
    ],
  },
  {
    id: "ups",
    company: "UPS",
    monogram: "UPS",
    title: "Freelance Software Developer",
    dates: "Dec 2025 – Aug 2026",
    location: "Bridgewater, NJ",
    employmentType: "Freelance",
    accent: "#8A5A2B",
    summary:
      "built a react and express operations portal with 4-level rbac and multi-store mongodb isolation, making daily workflows 75% faster.",
    highlights: [
      "Built an operations portal using React and Express to streamline repetitive processes at a store such as inventory management, employee scheduling, and email communications, making daily workflows 75% faster.",
      "Implemented role-based access control (RBAC) using object-oriented programming (OOP) principles to enforce a hierarchy of 4 permission levels.",
      "Designed a multi-store database architecture using store-specific IDs in MongoDB to enforce data isolation and access control across individual stores and users.",
    ],
    metrics: [
      { value: "75%", label: "Faster Workflows" },
      { value: "4 Levels", label: "RBAC Hierarchy" },
    ],
    technologies: ["React", "Express", "MongoDB", "RBAC", "OOP", "Node.js"],
  },
];
