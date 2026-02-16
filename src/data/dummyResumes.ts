import { ResumeData } from "../types/resume";

/**
 * Dummy resume data for template previews
 */

export const softwareEngineerResume: ResumeData = {
  personalInfo: {
    fullName: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexjohnson",
    website: "alexjohnson.dev",
    github: "github.com/alexjohnson",
  },
  summary:
    "Experienced Senior Software Engineer with 6+ years specializing in Full-Stack Development and Cloud Architecture. Proven expertise in React, Node.js, Python, and AWS with strong foundation in Computer Science. Demonstrated success in building scalable applications serving millions of users.",
  experience: [
    {
      id: "1",
      position: "Senior Software Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      startDate: "2021-06",
      endDate: "",
      current: true,
      description: [
        "Led development of microservices architecture handling 5M+ daily users, improving system reliability by 40%",
        "Architected and deployed React/Node.js applications with 99.9% uptime SLA",
        "Mentored team of 5 junior developers, establishing code review best practices and improving code quality by 35%",
        "Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes",
      ],
    },
    {
      id: "2",
      position: "Software Engineer",
      company: "StartupXYZ",
      location: "San Francisco, CA",
      startDate: "2018-01",
      endDate: "2021-05",
      current: false,
      description: [
        "Developed responsive web applications using React, TypeScript, and Redux serving 500K+ users",
        "Optimized database queries and API endpoints, reducing response time by 60%",
        "Collaborated with product and design teams to deliver 15+ features in agile sprints",
        "Implemented automated testing achieving 85% code coverage",
      ],
    },
  ],
  education: [
    {
      id: "1",
      degree: "Bachelor of Science",
      field: "Computer Science",
      school: "Stanford University",
      location: "Stanford, CA",
      graduationDate: "2017-06",
      gpa: "3.8",
    },
  ],
  skills: [
    {
      id: "1",
      category: "Programming Languages",
      skills: ["JavaScript", "TypeScript", "Python", "Java", "Go"],
    },
    {
      id: "2",
      category: "Frontend",
      skills: ["React", "Vue.js", "Redux", "Tailwind CSS", "Next.js"],
    },
    {
      id: "3",
      category: "Backend",
      skills: ["Node.js", "Express", "Django", "PostgreSQL", "MongoDB"],
    },
    {
      id: "4",
      category: "Cloud & DevOps",
      skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform"],
    },
  ],
  projects: [
    {
      id: "1",
      name: "E-Commerce Platform",
      description:
        "Built full-stack e-commerce platform with React, Node.js, and PostgreSQL. Features include payment integration, inventory management, and real-time analytics.",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      link: "github.com/alexjohnson/ecommerce",
    },
    {
      id: "2",
      name: "AI-Powered Task Manager",
      description:
        "Developed task management app with AI-powered priority suggestions using Python and machine learning algorithms.",
      technologies: ["Python", "TensorFlow", "React", "MongoDB"],
      link: "taskmaster-ai.com",
    },
  ],
};

export const marketingManagerResume: ResumeData = {
  personalInfo: {
    fullName: "Sarah Mitchell",
    email: "sarah.mitchell@email.com",
    phone: "+1 (555) 987-6543",
    location: "New York, NY",
    linkedin: "linkedin.com/in/sarahmitchell",
    website: "sarahmitchell.com",
  },
  summary:
    "Results-driven Marketing Manager with 5+ years leading digital marketing campaigns and brand strategy. Proven track record of increasing brand awareness by 200% and driving $2M+ in revenue growth through data-driven campaigns and creative storytelling.",
  experience: [
    {
      id: "1",
      position: "Marketing Manager",
      company: "GrowthTech Solutions",
      location: "New York, NY",
      startDate: "2020-03",
      endDate: "",
      current: true,
      description: [
        "Led cross-functional team of 8 in developing and executing integrated marketing campaigns, increasing lead generation by 150%",
        "Managed $500K annual marketing budget, optimizing ROI by 45% through data-driven decision making",
        "Launched successful product campaigns resulting in $2M revenue growth within first year",
        "Implemented marketing automation tools reducing manual work by 60% and improving campaign efficiency",
      ],
    },
    {
      id: "2",
      position: "Digital Marketing Specialist",
      company: "BrandCo Agency",
      location: "New York, NY",
      startDate: "2018-06",
      endDate: "2020-02",
      current: false,
      description: [
        "Developed and executed social media strategies for 10+ clients, growing follower base by average of 300%",
        "Created content marketing campaigns that increased website traffic by 200%",
        "Managed Google Ads and Facebook campaigns with average CTR improvement of 85%",
        "Conducted market research and competitor analysis to inform strategy decisions",
      ],
    },
  ],
  education: [
    {
      id: "1",
      degree: "Master of Business Administration",
      field: "Marketing",
      school: "Columbia Business School",
      location: "New York, NY",
      graduationDate: "2018-05",
    },
    {
      id: "2",
      degree: "Bachelor of Arts",
      field: "Communications",
      school: "NYU",
      location: "New York, NY",
      graduationDate: "2016-05",
    },
  ],
  skills: [
    {
      id: "1",
      category: "Digital Marketing",
      skills: [
        "SEO/SEM",
        "Content Marketing",
        "Social Media",
        "Email Marketing",
        "PPC",
      ],
    },
    {
      id: "2",
      category: "Analytics & Tools",
      skills: [
        "Google Analytics",
        "HubSpot",
        "Salesforce",
        "Hootsuite",
        "Tableau",
      ],
    },
    {
      id: "3",
      category: "Creative",
      skills: [
        "Copywriting",
        "Brand Strategy",
        "Storytelling",
        "Adobe Creative Suite",
      ],
    },
  ],
  projects: [
    {
      id: "1",
      name: "Product Launch Campaign",
      description:
        "Led end-to-end campaign for SaaS product launch resulting in 5,000+ signups in first month and 35% conversion rate.",
      technologies: ["HubSpot", "Google Ads", "Content Strategy"],
    },
  ],
};

export const uxDesignerResume: ResumeData = {
  personalInfo: {
    fullName: "Maya Patel",
    email: "maya.patel@email.com",
    phone: "+1 (555) 456-7890",
    location: "Seattle, WA",
    linkedin: "linkedin.com/in/mayapatel",
    website: "mayapatel.design",
  },
  summary:
    "Creative UX/UI Designer with 4+ years crafting user-centered digital experiences. Specialized in design systems, user research, and accessibility. Led design initiatives that improved user engagement by 180% and reduced user friction by 40%.",
  experience: [
    {
      id: "1",
      position: "Senior UX Designer",
      company: "DesignLab Studios",
      location: "Seattle, WA",
      startDate: "2021-08",
      endDate: "",
      current: true,
      description: [
        "Led UX design for mobile app serving 100K+ users, achieving 4.8-star rating and 180% increase in user engagement",
        "Created comprehensive design system adopted across 5 product teams, reducing design time by 50%",
        "Conducted user research with 200+ participants, informing product strategy and feature prioritization",
        "Collaborated with developers implementing responsive designs meeting WCAG 2.1 AA standards",
      ],
    },
    {
      id: "2",
      position: "UX/UI Designer",
      company: "Creative Agency",
      location: "Seattle, WA",
      startDate: "2019-03",
      endDate: "2021-07",
      current: false,
      description: [
        "Designed user interfaces for 15+ client projects ranging from e-commerce to SaaS platforms",
        "Created wireframes, prototypes, and high-fidelity mockups using Figma and Adobe XD",
        "Performed usability testing and A/B testing, improving conversion rates by average of 25%",
        "Presented design concepts to stakeholders and incorporated feedback iteratively",
      ],
    },
  ],
  education: [
    {
      id: "1",
      degree: "Bachelor of Fine Arts",
      field: "Digital Design",
      school: "Rhode Island School of Design",
      location: "Providence, RI",
      graduationDate: "2019-05",
    },
  ],
  skills: [
    {
      id: "1",
      category: "Design Tools",
      skills: ["Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator"],
    },
    {
      id: "2",
      category: "Skills",
      skills: [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Design Systems",
        "Accessibility",
      ],
    },
    {
      id: "3",
      category: "Technical",
      skills: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],
    },
  ],
  projects: [
    {
      id: "1",
      name: "Healthcare Mobile App",
      description:
        "Designed patient-facing healthcare app with focus on accessibility and ease of use. Won 'Best Healthcare Design' award at Design Conference 2023.",
      technologies: ["Figma", "User Research", "Prototyping"],
    },
    {
      id: "2",
      name: "E-commerce Redesign",
      description:
        "Complete redesign of e-commerce platform resulting in 35% increase in conversion rate and 50% reduction in cart abandonment.",
      technologies: ["Figma", "A/B Testing", "Analytics"],
    },
  ],
};

export const dataAnalystResume: ResumeData = {
  personalInfo: {
    fullName: "David Chen",
    email: "david.chen@email.com",
    phone: "+1 (555) 234-5678",
    location: "Austin, TX",
    linkedin: "linkedin.com/in/davidchen",
  },
  summary:
    "Data Analyst with 3+ years transforming complex datasets into actionable business insights. Expertise in SQL, Python, and data visualization tools. Delivered analytics solutions that increased revenue by $1.5M and improved operational efficiency by 30%.",
  experience: [
    {
      id: "1",
      position: "Data Analyst",
      company: "DataCorp Analytics",
      location: "Austin, TX",
      startDate: "2021-01",
      endDate: "",
      current: true,
      description: [
        "Analyzed datasets of 10M+ records to identify trends and patterns, driving $1.5M revenue increase",
        "Built automated dashboards in Tableau reducing reporting time by 75% and improving decision-making speed",
        "Developed predictive models with 92% accuracy for customer churn, enabling proactive retention strategies",
        "Collaborated with cross-functional teams to define KPIs and implement data-driven solutions",
      ],
    },
    {
      id: "2",
      position: "Junior Data Analyst",
      company: "Tech Innovations",
      location: "Austin, TX",
      startDate: "2020-06",
      endDate: "2020-12",
      current: false,
      description: [
        "Performed data cleaning and transformation on datasets using SQL and Python",
        "Created weekly and monthly reports for stakeholders using Excel and Power BI",
        "Conducted A/B testing analysis resulting in 15% improvement in campaign performance",
        "Supported senior analysts in building machine learning models for business forecasting",
      ],
    },
  ],
  education: [
    {
      id: "1",
      degree: "Bachelor of Science",
      field: "Statistics",
      school: "University of Texas at Austin",
      location: "Austin, TX",
      graduationDate: "2020-05",
      gpa: "3.7",
    },
  ],
  skills: [
    {
      id: "1",
      category: "Programming",
      skills: ["Python", "R", "SQL", "JavaScript"],
    },
    {
      id: "2",
      category: "Data Tools",
      skills: ["Tableau", "Power BI", "Excel", "Google Analytics", "Looker"],
    },
    {
      id: "3",
      category: "Libraries",
      skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    },
    {
      id: "4",
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "BigQuery"],
    },
  ],
  projects: [
    {
      id: "1",
      name: "Customer Segmentation Analysis",
      description:
        "Developed clustering model to segment customers into 5 groups, enabling targeted marketing campaigns with 40% higher conversion rates.",
      technologies: ["Python", "K-Means", "Tableau"],
    },
    {
      id: "2",
      name: "Sales Forecasting Dashboard",
      description:
        "Built interactive dashboard predicting sales trends with 88% accuracy, used by executive team for quarterly planning.",
      technologies: ["Python", "Prophet", "Tableau"],
    },
  ],
};

export const recentGraduateResume: ResumeData = {
  personalInfo: {
    fullName: "Emma Rodriguez",
    email: "emma.rodriguez@email.com",
    phone: "+1 (555) 345-6789",
    location: "Boston, MA",
    linkedin: "linkedin.com/in/emmarodriguez",
    github: "github.com/emmarodriguez",
  },
  summary:
    "Recent Computer Science graduate with strong foundation in software development and passion for creating innovative solutions. Completed 3 internships and 5+ academic projects demonstrating proficiency in full-stack development. Eager to contribute technical skills and fresh perspective to a dynamic team.",
  experience: [
    {
      id: "1",
      position: "Software Engineering Intern",
      company: "Microsoft",
      location: "Redmond, WA",
      startDate: "2023-06",
      endDate: "2023-08",
      current: false,
      description: [
        "Developed features for internal tools using React and C#, improving team productivity by 20%",
        "Collaborated with senior engineers on code reviews and agile development practices",
        "Participated in daily standups and sprint planning meetings",
        "Gained hands-on experience with Azure cloud services and CI/CD pipelines",
      ],
    },
    {
      id: "2",
      position: "Web Development Intern",
      company: "Local Startup",
      location: "Boston, MA",
      startDate: "2023-01",
      endDate: "2023-05",
      current: false,
      description: [
        "Built responsive web pages using HTML, CSS, and JavaScript",
        "Implemented RESTful APIs with Node.js and Express",
        "Fixed bugs and improved website performance by 30%",
        "Learned modern web development frameworks and best practices",
      ],
    },
  ],
  education: [
    {
      id: "1",
      degree: "Bachelor of Science",
      field: "Computer Science",
      school: "Massachusetts Institute of Technology",
      location: "Cambridge, MA",
      graduationDate: "2023-05",
      gpa: "3.6",
    },
  ],
  skills: [
    {
      id: "1",
      category: "Programming",
      skills: ["Python", "Java", "JavaScript", "C++", "SQL"],
    },
    {
      id: "2",
      category: "Web Development",
      skills: ["React", "Node.js", "HTML/CSS", "Express", "MongoDB"],
    },
    {
      id: "3",
      category: "Tools",
      skills: ["Git", "VS Code", "Docker", "Linux", "Agile"],
    },
  ],
  projects: [
    {
      id: "1",
      name: "Social Media Platform",
      description:
        "Built full-stack social media app with user authentication, posts, comments, and likes. Deployed on AWS with 50+ active users.",
      technologies: ["React", "Node.js", "MongoDB", "AWS"],
      link: "github.com/emmarodriguez/social-app",
    },
    {
      id: "2",
      name: "Machine Learning Classifier",
      description:
        "Developed image classification model using TensorFlow achieving 94% accuracy on test dataset. Final year capstone project.",
      technologies: ["Python", "TensorFlow", "Keras"],
      link: "github.com/emmarodriguez/ml-classifier",
    },
    {
      id: "3",
      name: "Task Management App",
      description:
        "Created mobile-responsive task manager with drag-and-drop functionality and local storage.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      link: "task-manager-demo.netlify.app",
    },
  ],
};

// Export all dummy resumes
export const dummyResumes = {
  chronological: softwareEngineerResume,
  functional: marketingManagerResume,
  combination: uxDesignerResume,
  targeted: dataAnalystResume,
  latex: recentGraduateResume,
};

// Get dummy resume by template ID
export const getDummyResumeByTemplate = (
  templateId: string,
): ResumeData | null => {
  return dummyResumes[templateId as keyof typeof dummyResumes] || null;
};
