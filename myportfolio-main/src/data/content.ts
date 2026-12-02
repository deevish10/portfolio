export interface Project {
    id: number;
    title: string;
    description: string;
    highlights: string[];
    tags: string[];
}

export interface Skill {
    name: string;
    level: number;
    category: string;
}

export interface EducationItem {
    year: string;
    degree: string;
    institution: string;
    grade: string;
}

export const profile = {
    name: "Deepak Vishakan K M",
    location: "Tamil Nadu, India",
    phone: "8675014674",
    email: "deevish07@gmail.com",
    linkedin: "https://www.linkedin.com/in/deevish",
    linkedinLabel: "linkedin.com/in/deevish",
    github: "https://github.com/deevish10",
    githubLabel: "github.com/deevish10",
    objective:
        "A Goal-oriented graduate looking to work in an esteemed organization which provides me challenging opportunities for growth and development. I’m passionate and willing to learn new technologies and skills required for the field of work."
};

export const education: EducationItem[] = [
    {
        year: "2025 – 2027",
        degree: "Master of Computer Application (MCA)",
        institution: "K.S.Rangasamy College of Technology",
        grade: "Currently Pursuing | CGPA: 8.0"
    },
    {
        year: "2022 – 2025",
        degree: "B.Sc. Computer Science (Artificial Intelligence & Data Science)",
        institution: "VET Institute of Arts and Science, Erode",
        grade: "CGPA: 7.6"
    },
    {
        year: "2022",
        degree: "Higher Secondary Certificate (HSC)",
        institution: "Carmel Matric Higher Secondary School",
        grade: "63%"
    },
    {
        year: "2020",
        degree: "SSLC",
        institution: "Carmel Matric Higher Secondary School",
        grade: "58%"
    }
];

export const industrialVisit = {
    company: "Spectrum Software Solutions",
    details: "Learned Linux OS configuration, networking basics, user management, and data storage optimization."
};

export const languages = ["English", "Tamil", "French"];

export const interests = ["Photography", "Dancing", "Music", "Traveling", "Cricket"];

export const projects: Project[] = [
    {
        id: 1,
        title: "File Sharing from PC to Mobile Using QR Code",
        description:
            "Developed a Python-based solution for wireless file transfer using QR technology, enabling efficient file sharing between devices over Wi-Fi.",
        highlights: [
            "Developed a Python-based solution for wireless file transfer using QR technology.",
            "Enabled efficient file sharing between devices over Wi-Fi."
        ],
        tags: ["Python", "QR Code", "Wi-Fi Networking"]
    },
    {
        id: 2,
        title: "Blood Donation Mobile Application",
        description:
            "Designed an AI-assisted application concept connecting donors and recipients to improve accessibility and response time for blood requirements.",
        highlights: [
            "Designed an AI-assisted application concept connecting donors and recipients.",
            "Improved accessibility and response time for blood requirements."
        ],
        tags: ["AI", "Mobile App", "Healthcare"]
    },
    {
        id: 3,
        title: "KSR Smart Bus for Tracking College Bus",
        description:
            "Developed a smart college bus tracking application using Google AI Studio with live GPS tracking and smart transport monitoring concepts.",
        highlights: [
            "Developed a smart college bus tracking application using Google AI Studio.",
            "Implemented live GPS tracking and smart transport monitoring concepts."
        ],
        tags: ["Google AI Studio", "GPS Tracking", "Smart Transport"]
    }
];

export const skills: Skill[] = [
    { name: "Python", level: 90, category: "Programming" },
    { name: "C / C++", level: 80, category: "Programming" },
    { name: "HTML & CSS", level: 80, category: "Web Technologies" },
    { name: "Android Studio", level: 75, category: "Mobile App Dev" },
    { name: "Basic AI Tools", level: 80, category: "Tools & Concepts" },
    { name: "Office Automation (COA)", level: 85, category: "Tools & Concepts" },
    { name: "Linux Fundamentals", level: 70, category: "Operating Systems" },
    { name: "Tamil & English Higher", level: 90, category: "Typing Skills" }
];

export const certifications = [
    "Python Developer Course – MSME Development",
    "Machine Learning & NLP Course – MSME Development",
    "NPTEL – The Joy of Computing Using Python",
    "Mind Luster – Big Data Analytics",
    "be10x – AI Tools and ChatGPT Workshop",
    "Typewriting English Higher – First Class",
    "Typewriting Tamil Higher – Distinction",
    "Computer on Office Automation (COA)"
];
