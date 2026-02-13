import { Album, Award, Book, Briefcase, Code, Mail, User } from 'lucide-react';

export const resumeData = {
    personal: {
        name: "Fahad VB",
        title: "Junior Data Analyst",
        email: "fahadfanu7@gmail.com",
        phone: "+91 7034221270",
        location: "Kerala, India",
        linkedin: "https://www.linkedin.com/in/fahadvb/",
        github: "https://github.com/fanu12343",
        summary: "Junior Data Analyst skilled in Python, SQL, and Power BI with experience in data cleaning, EDA, feature engineering, and dashboard development. Built churn prediction and customer analytics solutions using Scikit-learn and Power BI. Seeking a Data Analyst role to deliver data-driven business insights.",
        images: {
            profile: "/assets/profile-new.jpg", // New profile image
            hero: "/assets/hero.jpg" // Placeholder
        }
    },
    education: [
        {
            degree: "B.Tech Computer Science",
            institution: "APJ Kerala Technological University",
            year: "2021 - 2025",
            details: "Relevant Coursework: Data Structures & Algorithms, DBMS, Probability & Statistics, Artificial Intelligence"
        },
        {
            degree: "Higher Secondary (Biology Science)",
            institution: "St. Francis Mattom",
            year: "2019 - 2021",
            details: ""
        }
    ],
    skills: {
        programming: ["Python", "SQL (Joins, CTEs, Windows Functions, Subqueries)", "PHP"],
        analytics: ["Power BI (Dashboards, DAX, Data Modeling)", "Excel", "KPI", "ETL"],
        dataScience: ["Pandas", "NumPy", "Scikit-learn", "Regression Analysis", "Feature Engineering", "Statistical Modeling"],
        tools: ["Django", "Git", "GitHub", "Jupyter Notebook", "VS Code", "Google Colab", "Kaggle"],
        softSkills: ["Communication", "Analytical Thinking", "Team Collaboration", "Adaptability"]
    },
    experience: [
        {
            role: "Web Development Trainee",
            company: "IIIT Kottayam",
            location: "Kerala, India",
            period: "July 2025 - January 2026",
            achievements: [
                "Developed and enhanced a Leave Management System using SQL and Python, reducing manual leave tracking by 40% and improving approval turnaround time by 35%.",
                "Analyzed and cleaned institutional leave data to ensure data quality, improve system reliability, and support accurate tracking and performance reporting.",
                "Assisted students during SQL lab sessions and provided technical support in campus labs and application issues to ensure smooth hands-on learning."
            ]
        }
    ],
    projects: [
        {
            title: "Customer Churn Analysis & Prediction Dashboard",
            tech: "ML + Power BI",
            description: [
                "Cleaned and analyzed Telco churn data using Python and built a Scikit-learn classification model with 84% accuracy, enabling identification of high-risk customers for targeted retention strategies.",
                "Segmented historical (Stayed/Churned) and new (Joined) customers and built interactive Power BI dashboards for churn analysis and risk prediction."
            ],
            link: "https://github.com/fanu12343", // Placeholder link
            image: "/assets/churn.png"
        },
        {
            title: "AI-Based Answer Sheet Evaluation System",
            tech: "NLP + Python",
            description: [
                "Developed a Django-based automated answer evaluation system using OCR and NLP with TF-IDF and Cosine Similarity for similarity-based scoring.",
                "Automated preprocessing pipelines to reduce manual evaluation time by over 60%."
            ],
            link: "https://github.com/fanu12343",
            image: "/assets/eval.png"
        },
        {
            title: "Consumer Shopping Behavior Analysis",
            tech: "Python + SQL + Power BI",
            description: [
                "Built an end-to-end analytics workflow using Python, SQL (BigQuery), and Power BI to analyze customer behavior and revenue drivers.",
                "Created cleaned, analysis-ready datasets and delivered interactive dashboards covering customer segmentation, subscription impact, and sales trends."
            ],
            link: "https://github.com/fanu12343",
            image: "/assets/shopping_behavior.png"
        }
    ],
    certifications: [
        "Data Analysis with Python – IBM Developer Skills Network",
        "Python for Data Science – IBM Developer Skills Network",
        "Intermediate Machine Learning - Kaggle",
        "HackerRank SQL (Intermediate, Advanced) Certification"
    ],
    extracurricular: [
        "Participated in the South Zone Indian University Football Tournament representing Kerala Technological University",
        "Athletic Champion in college for 3 consecutive times"
    ]
};
