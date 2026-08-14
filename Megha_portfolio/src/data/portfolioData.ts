import { EducationItem, ProjectItem, SkillItem, StrengthItem } from '../types';

export const personalInfo = {
  name: 'Megha S R',
  label: 'BCA Graduate • Aspiring IT Professional',
  heroHeading: "Hello, I'm Megha S R",
  heroBio:
    'I am a passionate and enthusiastic BCA graduate from Bengaluru University. I am interested in programming and technology, enjoy learning new skills, and have a strong interest in problem-solving.',
  aboutBio:
    'Hello! I am Megha S R, a passionate and enthusiastic BCA graduate from Bengaluru University. I am interested in programming and technology and enjoy learning new skills. I am a quick learner with a positive attitude, good communication skills, and a strong interest in problem-solving.',
  careerGoal:
    'My goal is to begin my professional career in the IT field, where I can use my technical knowledge and continuously develop my skills. I want to work in a challenging environment, gain practical experience, and contribute positively to the organization.',
  email: 'megharajesh43@gmail.com',
  phone: '6363888702',
  linkedIn: 'Megha Rajesh',
  location: 'Bengaluru, Karnataka',
  detailedLocation: 'Sadappanahalli, Hosakote Taluk, Bengaluru Rural District',
  languages: ['Kannada', 'English'],
  interests: [
    {
      name: 'Programming',
      description: 'Building logical algorithms and writing clean, functional code.',
      icon: 'Code2',
    },
    {
      name: 'Reading',
      description: 'Exploring tech blogs, articles, and educational literature.',
      icon: 'BookOpen',
    },
    {
      name: 'Listening to Music',
      description: 'Enhancing focus, creativity, and analytical concentration.',
      icon: 'Headphones',
    },
  ],
  interestsNote:
    'These interests help improve knowledge, creativity, and mental concentration during complex problem-solving.',
  skillsNote:
    'I am interested in improving my programming skills and learning new technologies that can help me build a successful career in the IT field.',
};

export const quickHighlights = [
  {
    title: 'BCA Graduate',
    detail: '8.17 CGPA Aggregate',
    icon: 'GraduationCap',
    badge: 'Bengaluru Univ.',
  },
  {
    title: 'Python & Java',
    detail: 'Core Fundamentals & OOP',
    icon: 'Code',
    badge: 'Programming',
  },
  {
    title: 'SQL & HTML',
    detail: 'Database & Web Design',
    icon: 'Database',
    badge: 'Technical',
  },
  {
    title: 'Quick Learner',
    detail: 'Positive & Team Player',
    icon: 'Users',
    badge: 'Soft Skills',
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'bca',
    degree: 'BCA (Bachelor of Computer Applications)',
    institution: 'Bengaluru University',
    boardOrUniversity: 'Bengaluru University',
    score: '8.17 CGPA',
    year: 'Graduated',
    highlights: [
      'Strong academic performance with 8.17 CGPA aggregate score.',
      'Studied Object-Oriented Programming, Data Structures, and Database Management Systems.',
      'Completed coursework in Web Technology (HTML/CSS), Python Programming, and Software Engineering.',
    ],
  },
  {
    id: 'puc',
    degree: 'PUC (Pre-University Course)',
    institution: 'Karnataka State Board',
    boardOrUniversity: 'Karnataka State Board',
    score: '89.6%',
    year: 'Completed',
    highlights: [
      'Achieved a high distinction score of 89.6%.',
      'Solid background in Science/Mathematics building logical and analytical reasoning.',
      'Active participant in academic seminars and problem-solving workshops.',
    ],
  },
  {
    id: 'sslc',
    degree: 'SSLC (Secondary School Leaving Certificate)',
    institution: 'Karnataka State Board',
    boardOrUniversity: 'Karnataka State Board',
    score: '80%',
    year: 'Completed',
    highlights: [
      'Passed with 80% distinction.',
      'Constructed strong foundational skills in mathematics, science, and communication.',
    ],
  },
];

export const technicalSkills: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming Languages',
    level: 'Core Fundamentals',
    description:
      'Proficient in Python syntax, data types, control flow structures, functions, file handling, and basic data manipulation.',
    iconName: 'Code',
    codeSnippet: {
      language: 'python',
      code: `# Student Grade Evaluation Script
def evaluate_student(name, score):
    status = "Passed with Distinction" if score >= 80 else "Passed"
    return f"Student: {name} | Score: {score}% | Status: {status}"

print(evaluate_student("Megha S R", 85))`,
    },
  },
  {
    id: 'java',
    name: 'Fundamentals of Java',
    category: 'Programming Languages',
    level: 'Basic / Conceptual',
    description:
      'Understanding of Object-Oriented Programming (OOP) concepts including classes, objects, inheritance, polymorphism, and standard I/O.',
    iconName: 'Coffee',
    codeSnippet: {
      language: 'java',
      code: `// Simple Java OOP Demonstration
public class Student {
    private String name;
    private double gpa;

    public Student(String name, double gpa) {
        this.name = name;
        this.gpa = gpa;
    }

    public void displayInfo() {
        System.out.println("Candidate: " + name + " | Score: " + gpa + "%");
    }
}`,
    },
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Databases',
    level: 'Database Queries & DDL/DML',
    description:
      'Capable of drafting relational schemas, writing SELECT queries, JOINs, filtering data with WHERE clauses, and managing records.',
    iconName: 'Database',
    codeSnippet: {
      language: 'sql',
      code: `-- Sample SQL Query for IT Graduates
SELECT student_id, name, degree, score
FROM students
WHERE degree = 'BCA' AND score >= 80
ORDER BY score DESC;`,
    },
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Technology',
    level: 'Web Layout & Semantics',
    description:
      'Creating structured, accessible HTML5 web pages using semantic tags, forms, tables, media embeds, and clean markup.',
    iconName: 'FileCode',
    codeSnippet: {
      language: 'html',
      code: `<!-- Semantic HTML Web Structure -->
<section id="hero" class="hero-container">
  <h1>Hello, I'm Megha S R</h1>
  <p>BCA Graduate • Aspiring IT Professional</p>
  <button class="primary-btn">View My Skills</button>
</section>`,
    },
  },
  {
    id: 'msoffice',
    name: 'MS Office',
    category: 'Productivity Tools',
    level: 'Documentation & Analysis',
    description:
      'Hands-on experience with MS Excel for tabular data management, MS Word for professional documentation, and PowerPoint for presentations.',
    iconName: 'FileSpreadsheet',
    codeSnippet: {
      language: 'markdown',
      code: `### MS Excel & Word Skills Overview
- **Excel**: Data formatting, formulas (SUM, AVERAGE, VLOOKUP), chart generation
- **Word**: Document layout, report drafting, formatting standards
- **PowerPoint**: Presentation slide creation, visual layouts`,
    },
  },
];

export const strengthsList: StrengthItem[] = [
  {
    id: 'communication',
    title: 'Good Communication Skills',
    description:
      'Ability to express thoughts clearly, present technical concepts logically, and engage in constructive dialogue.',
    iconName: 'MessageSquare',
  },
  {
    id: 'problem-solving',
    title: 'Problem-solving Ability',
    description:
      'Analytical approach to breaking down complex technical problems into manageable logical steps.',
    iconName: 'Brain',
  },
  {
    id: 'commitment',
    title: 'Commitment to Work',
    description:
      'Dedicated, reliable mindset focused on punctuality, high output quality, and meeting goals.',
    iconName: 'CheckCircle2',
  },
  {
    id: 'positive-attitude',
    title: 'Positive Attitude',
    description:
      'Constructive outlook when facing challenges, open to feedback and continuous self-improvement.',
    iconName: 'Smile',
  },
  {
    id: 'quick-learner',
    title: 'Quick Learner',
    description:
      'Eager and fast to master new tools, frameworks, programming languages, and industry workflows.',
    iconName: 'Zap',
  },
  {
    id: 'teamwork',
    title: 'Teamwork',
    description:
      'Collaborative approach to group tasks, supporting team members to achieve shared goals effectively.',
    iconName: 'Users2',
  },
];

export const projectsList: ProjectItem[] = [
  {
    id: 'portfolio-website',
    title: 'Static Personal Portfolio Website',
    category: 'Web Development',
    description:
      'A clean, responsive static website designed using semantic HTML, CSS styling, and JavaScript for smooth interactive navigation and content display.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Responsive design across desktop, tablet, and mobile devices',
      'Smooth scroll navigation and active section highlights',
      'Interactive skill cards and contact form validation',
    ],
  },
  {
    id: 'student-db',
    title: 'Student Database Management System',
    category: 'Database & Python',
    description:
      'An academic database system designed to record, update, query, and manage student educational profiles and examination marks.',
    technologies: ['Python', 'SQL', 'Relational DB'],
    features: [
      'SQL queries for filtering top-performing students by course',
      'Python script interface for entering and retrieving records',
      'Clean schema layout with primary key indexing',
    ],
  },
  {
    id: 'java-console-app',
    title: 'Console-based Utility Application',
    category: 'Java Programming',
    description:
      'A console application built using core Java OOP principles to simulate basic information management and calculation operations.',
    technologies: ['Java', 'OOP', 'Data Structures'],
    features: [
      'Object-oriented class structures for data encapsulation',
      'Interactive user input handling via Scanner class',
      'Error handling and clean control flow execution',
    ],
  },
];
