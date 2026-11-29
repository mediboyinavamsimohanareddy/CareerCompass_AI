package com.careercompass.service;

import com.careercompass.dto.ResourceDTO;
import com.careercompass.dto.SkillAnalysisResponseDTO;
import com.careercompass.dto.RoadmapResponseDTO;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CareerDataService {

    public static final Set<String> VALID_CAREER_IDS = new HashSet<>(Arrays.asList(
            "full-stack-developer",
            "ai-ml-engineer",
            "data-scientist",
            "cybersecurity-analyst",
            "cybersecurity-engineer",
            "cloud-engineer",
            "java-backend-developer",
            "ui-ux-designer",
            "devops-engineer",
            "data-analyst",
            "software-engineer"
    ));

    public boolean isValidCareerId(String careerId) {
        if (careerId == null) return false;
        String cid = careerId.toLowerCase().trim();
        return VALID_CAREER_IDS.contains(cid);
    }

    public List<Map<String, Object>> getAllCareersCatalogue() {
        List<Map<String, Object>> list = new ArrayList<>();
        for (String id : Arrays.asList(
                "data-scientist",
                "cybersecurity-engineer",
                "java-backend-developer",
                "full-stack-developer",
                "ai-ml-engineer",
                "cloud-engineer",
                "devops-engineer",
                "data-analyst",
                "software-engineer",
                "ui-ux-designer")) {
            list.add(getCareerDetails(id));
        }
        return list;
    }

    public Map<String, Object> getCareerDetails(String careerId) {
        if (!isValidCareerId(careerId)) {
            throw new IllegalArgumentException("Invalid Career ID: '" + careerId + "'. Supported careers: " + VALID_CAREER_IDS);
        }

        String cid = careerId.toLowerCase().trim();
        Map<String, Object> c = new HashMap<>();
        c.put("careerId", cid);

        switch (cid) {
            case "full-stack-developer":
                c.put("title", "Full Stack Developer");
                c.put("description", "Design, build and ship complete web applications from user interface to backend services and databases.");
                c.put("matchPercentage", 92);
                c.put("jobRoles", Arrays.asList("Full Stack Developer", "Frontend Developer", "Backend Developer", "React Developer", "Java Full Stack Developer", "Web Application Developer"));
                c.put("technologies", Arrays.asList("HTML", "CSS", "JavaScript", "React.js", "Java", "Spring Boot", "REST APIs", "MySQL", "Hibernate", "Git and GitHub", "Docker"));
                c.put("requiredSkills", Arrays.asList("HTML/CSS", "JavaScript", "React.js", "Java", "Spring Boot", "REST APIs", "MySQL", "Git"));
                c.put("beginnerSkills", Arrays.asList("HTML5 & CSS3 Layouts", "JavaScript ES6+ Syntax", "Git Basics", "Basic SQL Queries"));
                c.put("intermediateSkills", Arrays.asList("React Hooks & Router", "Spring Boot REST Controllers", "Spring Data JPA", "Axios Integration"));
                c.put("advancedSkills", Arrays.asList("Full-Stack Authentication (JWT)", "Docker Containerization", "CI/CD Pipeline Setup", "Performance Tuning"));
                c.put("responsibilities", Arrays.asList("Develop responsive user interfaces using React.js", "Architect Spring Boot RESTful APIs and microservices", "Design and optimize MySQL database schemas", "Integrate third-party services and security authentication"));
                c.put("industries", Arrays.asList("SaaS Technology", "E-commerce & Retail", "FinTech & Banking", "HealthTech", "EdTech"));
                c.put("projects", Arrays.asList("Personal portfolio website", "Student management system", "Task management app", "E-commerce platform", "Appointment booking platform"));
                c.put("careerOpportunities", Arrays.asList("Frontend Engineer", "Backend Developer", "Full Stack Software Engineer"));
                c.put("tools", Arrays.asList("VS Code", "IntelliJ IDEA", "Postman", "Git", "Docker"));
                break;

            case "ai-ml-engineer":
                c.put("title", "AI/ML Engineer");
                c.put("description", "Build, train and deploy machine learning and deep learning models that power intelligent automated products.");
                c.put("matchPercentage", 88);
                c.put("jobRoles", Arrays.asList("AI Engineer", "Machine Learning Engineer", "Deep Learning Engineer", "NLP Engineer", "Computer Vision Engineer", "MLOps Engineer", "Generative AI Engineer"));
                c.put("technologies", Arrays.asList("Python", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "PyTorch", "Jupyter Notebook", "Hugging Face", "OpenCV", "MLflow", "SQL"));
                c.put("requiredSkills", Arrays.asList("Python", "Linear Algebra", "Statistics", "NumPy", "Pandas", "Scikit-Learn", "PyTorch/TensorFlow", "MLOps"));
                c.put("beginnerSkills", Arrays.asList("Python Programming", "Linear Algebra Basics", "Statistics & Probability", "NumPy & Pandas Dataframes"));
                c.put("intermediateSkills", Arrays.asList("Feature Engineering", "Scikit-learn Supervised Learning", "Model Evaluation Metrics", "Data Preprocessing"));
                c.put("advancedSkills", Arrays.asList("Neural Networks & PyTorch", "Computer Vision (OpenCV)", "NLP & Transformers", "MLOps & Model Deployment"));
                c.put("responsibilities", Arrays.asList("Design and implement machine learning pipelines", "Preprocess large unstructured datasets for feature extraction", "Fine-tune deep learning models for NLP and computer vision", "Deploy trained ML models via REST APIs using FastAPI and Docker"));
                c.put("industries", Arrays.asList("Artificial Intelligence Labs", "Autonomous Systems", "Healthcare & Diagnostics", "FinTech Fraud Detection", "Retail Recommendations"));
                c.put("projects", Arrays.asList("House price prediction model", "Spam email classifier", "Customer churn prediction", "Image classification app", "Recommendation system", "Sentiment analysis tool"));
                c.put("careerOpportunities", Arrays.asList("Machine Learning Engineer", "AI Researcher", "NLP Specialist", "Computer Vision Engineer"));
                c.put("tools", Arrays.asList("Jupyter Notebooks", "PyTorch", "TensorFlow", "Scikit-Learn", "MLflow"));
                break;

            case "data-scientist":
                c.put("title", "Data Scientist");
                c.put("description", "Turn raw datasets into actionable business insights using statistics, exploratory data analysis, and predictive modeling.");
                c.put("matchPercentage", 84);
                c.put("jobRoles", Arrays.asList("Data Scientist", "Junior Data Scientist", "Data Science Analyst", "Applied Data Scientist", "Predictive Analytics Specialist", "Business Intelligence Analyst"));
                c.put("technologies", Arrays.asList("Python", "SQL", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "Power BI", "Tableau", "Jupyter Notebook"));
                c.put("requiredSkills", Arrays.asList("Python", "SQL", "Statistics", "Pandas", "Matplotlib/Seaborn", "Exploratory Data Analysis", "Power BI/Tableau"));
                c.put("beginnerSkills", Arrays.asList("Python Data Structures", "SQL Aggregations & Joins", "Descriptive Statistics", "Pandas Data Cleaning"));
                c.put("intermediateSkills", Arrays.asList("Exploratory Data Analysis (EDA)", "Data Visualization (Seaborn)", "A/B Testing & Hypothesis Testing", "Power BI Dashboards"));
                c.put("advancedSkills", Arrays.asList("Predictive Analytics Algorithms", "Time Series Forecasting", "Customer Segmentation Clustering", "Business Storytelling"));
                c.put("responsibilities", Arrays.asList("Perform exploratory data analysis on complex business datasets", "Write advanced SQL queries for data extraction and transformation", "Build predictive statistical models using Python and Scikit-learn", "Develop interactive Power BI and Tableau dashboards for executives"));
                c.put("industries", Arrays.asList("Business Intelligence", "Banking & Risk Analysis", "Marketing Analytics", "Supply Chain", "E-commerce"));
                c.put("projects", Arrays.asList("Sales data analysis dashboard", "Customer segmentation analysis", "Stock data forecasting", "Data visualization dashboard", "Customer churn analytics"));
                c.put("careerOpportunities", Arrays.asList("Data Scientist", "Data Analyst", "Business Intelligence Engineer", "Predictive Analyst"));
                c.put("tools", Arrays.asList("Python", "SQL Workbench", "Pandas", "Power BI", "Tableau"));
                break;

            case "cybersecurity-analyst":
                c.put("title", "Cybersecurity Analyst");
                c.put("description", "Protect infrastructure, networks, and applications by monitoring threats, analyzing vulnerabilities, and responding to incidents.");
                c.put("matchPercentage", 79);
                c.put("jobRoles", Arrays.asList("Cybersecurity Analyst", "SOC Analyst", "Security Operations Analyst", "Information Security Analyst", "Vulnerability Analyst", "Incident Response Analyst", "Security Engineer"));
                c.put("technologies", Arrays.asList("Linux", "Wireshark", "Nmap", "SIEM platforms", "Splunk", "Security Onion", "Burp Suite", "Python", "Windows Security", "OWASP tools and resources"));
                c.put("requiredSkills", Arrays.asList("Computer Networks", "TCP/IP", "Linux CLI", "Security Monitoring", "Log Analysis", "SIEM Concepts", "OWASP Top 10"));
                c.put("beginnerSkills", Arrays.asList("Computer Networking (TCP/IP, DNS)", "Linux Command Line Basics", "Security Fundamentals (CIA Triad)", "System Permissions"));
                c.put("intermediateSkills", Arrays.asList("Packet Inspection with Wireshark", "Network Scanning with Nmap", "Log Analysis & SIEM Configuration", "Vulnerability Assessment"));
                c.put("advancedSkills", Arrays.asList("OWASP Web Security Assessment", "Incident Response Playbooks", "Threat Intelligence Mapping", "Security Automation with Python"));
                c.put("responsibilities", Arrays.asList("Monitor SIEM alerts for security threats and malicious activity", "Analyze network packet captures using Wireshark and Nmap", "Conduct web security assessments based on OWASP Top 10", "Document security incidents and execute containment playbooks"));
                c.put("industries", Arrays.asList("Cybersecurity Operations Centers (SOC)", "Defense & Government", "FinTech & Banking", "IT Managed Services", "Enterprise Security"));
                c.put("projects", Arrays.asList("Home cybersecurity virtual lab", "SIEM Splunk log monitoring dashboard", "Security awareness analysis report", "Authorized web security assessment", "Incident response documentation"));
                c.put("careerOpportunities", Arrays.asList("Cybersecurity Analyst", "SOC Analyst", "Information Security Officer", "Penetration Tester"));
                c.put("tools", Arrays.asList("Wireshark", "Nmap", "Splunk", "Linux Terminal", "Metasploit (Lab)"));
                break;

            case "cloud-engineer":
                c.put("title", "Cloud Engineer");
                c.put("description", "Architect, deploy, and manage scalable cloud infrastructure, storage, databases, and microservices on AWS, Azure, or GCP.");
                c.put("matchPercentage", 82);
                c.put("jobRoles", Arrays.asList("Cloud Engineer", "AWS Cloud Engineer", "Azure Cloud Engineer", "Cloud Support Engineer", "Cloud Infrastructure Engineer", "Cloud Security Engineer", "Cloud Operations Engineer"));
                c.put("technologies", Arrays.asList("AWS", "Microsoft Azure", "Google Cloud", "Linux", "Docker", "Kubernetes", "Terraform", "Git", "Jenkins", "Cloud IAM", "Cloud Monitoring"));
                c.put("requiredSkills", Arrays.asList("Linux", "Networking", "AWS/Azure Cloud", "IAM Security", "Docker Containers", "Infrastructure as Code", "CI/CD"));
                c.put("beginnerSkills", Arrays.asList("Linux Administration", "Cloud Computing Models (IaaS/PaaS)", "Networking & Subnets (VPC)", "Basic AWS Console Usage"));
                c.put("intermediateSkills", Arrays.asList("AWS EC2 & S3 Configuration", "Docker Containerization", "IAM Policy Management", "CloudWatch Alarms"));
                c.put("advancedSkills", Arrays.asList("Infrastructure as Code with Terraform", "Kubernetes Cluster Management", "Multi-Region Cloud Architecture", "Cloud Cost Optimization"));
                c.put("responsibilities", Arrays.asList("Provision and manage AWS cloud virtual servers and storage", "Configure virtual private clouds (VPC), subnets, and security groups", "Automate infrastructure provisioning using Terraform", "Ensure cloud security compliance using IAM roles and encryption"));
                c.put("industries", Arrays.asList("Cloud SaaS Platforms", "Enterprise Infrastructure", "E-commerce Hosting", "FinTech Cloud Solutions", "Managed Cloud Services"));
                c.put("projects", Arrays.asList("Deploy web application on AWS EC2/S3", "Cloud-hosted portfolio website", "Containerized microservice stack", "Automated deployment pipeline", "Cloud monitoring dashboard"));
                c.put("careerOpportunities", Arrays.asList("Cloud Engineer", "AWS Solutions Architect", "Cloud Systems Administrator", "Infrastructure Engineer"));
                c.put("tools", Arrays.asList("AWS Console", "Docker", "Terraform", "Kubernetes", "CloudWatch"));
                break;

            case "java-backend-developer":
                c.put("title", "Java Backend Developer");
                c.put("description", "Build high-throughput, enterprise-grade backend microservices, REST APIs, and database integrations using Java and Spring Boot.");
                c.put("matchPercentage", 90);
                c.put("jobRoles", Arrays.asList("Java Developer", "Java Backend Developer", "Spring Boot Developer", "Backend Software Engineer", "Java API Developer", "Enterprise Application Developer"));
                c.put("technologies", Arrays.asList("Java", "OOP", "Collections", "JDBC", "Spring Framework", "Spring Boot", "Spring MVC", "REST APIs", "Spring Data JPA", "Hibernate", "MySQL", "Maven", "JUnit"));
                c.put("requiredSkills", Arrays.asList("Core Java", "OOP", "Collections Framework", "Spring Boot", "REST APIs", "Spring Data JPA", "MySQL", "Spring Security"));
                c.put("beginnerSkills", Arrays.asList("Core Java Syntax & OOP", "Java Collections Framework", "SQL Queries & JDBC", "Maven Project Setup"));
                c.put("intermediateSkills", Arrays.asList("Spring Boot REST Controllers", "Spring Data JPA Repositories", "Entity Relationship Mapping", "DTO Patterns"));
                c.put("advancedSkills", Arrays.asList("Spring Security & JWT Authentication", "Unit Testing with JUnit & Mockito", "Microservice Architecture", "Database Query Optimization"));
                c.put("responsibilities", Arrays.asList("Design and implement RESTful API endpoints using Spring Boot", "Map database tables to domain models using Hibernate and JPA", "Secure backend endpoints with Spring Security and JWT authentication", "Write comprehensive JUnit unit and integration test suites"));
                c.put("industries", Arrays.asList("Enterprise Software", "Financial Systems", "E-commerce Platforms", "Healthcare IT", "Government Tech"));
                c.put("projects", Arrays.asList("Employee management REST API", "Library management system", "Student management API", "Secure JWT authentication server", "Order management backend"));
                c.put("careerOpportunities", Arrays.asList("Java Backend Engineer", "Spring Boot Developer", "Enterprise Java Architect"));
                c.put("tools", Arrays.asList("IntelliJ IDEA", "Postman", "Maven", "MySQL Workbench", "Git"));
                break;

            case "ui-ux-designer":
                c.put("title", "UI/UX Designer");
                c.put("description", "Craft intuitive, beautiful user interfaces, wireframes, user journeys, and interactive prototypes for desktop and mobile apps.");
                c.put("matchPercentage", 75);
                c.put("jobRoles", Arrays.asList("UI Designer", "UX Designer", "Product Designer", "UX Researcher", "Interaction Designer", "Visual Designer", "UX/UI Developer"));
                c.put("technologies", Arrays.asList("Figma", "FigJam", "Adobe XD", "Adobe Illustrator", "Photoshop", "Miro", "Framer", "HTML", "CSS", "Design systems", "Prototyping tools"));
                c.put("requiredSkills", Arrays.asList("User Research", "User Personas", "Wireframing", "Visual Design", "Typography", "Figma", "Interactive Prototyping", "Usability Testing"));
                c.put("beginnerSkills", Arrays.asList("Color Theory & Typography", "Visual Hierarchy Basics", "Figma Frame & Vector Tools", "User Persona Basics"));
                c.put("intermediateSkills", Arrays.asList("Figma Auto Layout & Components", "Low/High Fidelity Wireframing", "User Journey Mapping", "Interactive Prototyping"));
                c.put("advancedSkills", Arrays.asList("Design System Creation", "Usability Testing & UX Audits", "Micro-interactions & Animations", "Developer Handoff Specs"));
                c.put("responsibilities", Arrays.asList("Conduct user research interviews and define user personas", "Create low and high-fidelity wireframes in Figma", "Build responsive interactive design component libraries", "Perform usability testing sessions and iterate on user feedback"));
                c.put("industries", Arrays.asList("Digital Product Agencies", "SaaS Tech Companies", "Mobile App Development", "E-commerce", "EdTech UI/UX"));
                c.put("projects", Arrays.asList("Mobile app UI design", "Student dashboard redesign", "E-commerce UI prototype", "Responsive SaaS website design", "Comprehensive UX case study"));
                c.put("careerOpportunities", Arrays.asList("UI/UX Designer", "Product Designer", "User Researcher", "Interaction Designer"));
                c.put("tools", Arrays.asList("Figma", "Adobe XD", "Miro", "Balsamiq", "FigJam"));
                break;

            case "devops-engineer":
                c.put("title", "DevOps Engineer");
                c.put("description", "Automate software delivery, CI/CD build pipelines, container orchestration, monitoring, and infrastructure deployment.");
                c.put("matchPercentage", 80);
                c.put("jobRoles", Arrays.asList("DevOps Engineer", "Site Reliability Engineer", "Build and Release Engineer", "Cloud DevOps Engineer", "Platform Engineer", "Automation Engineer", "Infrastructure Engineer"));
                c.put("technologies", Arrays.asList("Linux", "Git", "GitHub Actions", "Jenkins", "Docker", "Kubernetes", "Terraform", "Ansible", "AWS", "Prometheus", "Grafana", "Bash", "Python"));
                c.put("requiredSkills", Arrays.asList("Linux", "Bash Scripting", "Git", "Docker", "Kubernetes", "Jenkins/GitHub Actions", "Terraform", "Monitoring (Prometheus/Grafana)"));
                c.put("beginnerSkills", Arrays.asList("Linux System Administration", "Bash Shell Scripting", "Git Version Control", "Basic Networking"));
                c.put("intermediateSkills", Arrays.asList("Docker Containerization", "Jenkins & GitHub Actions CI/CD", "Infrastructure Provisioning", "AWS Core Services"));
                c.put("advancedSkills", Arrays.asList("Kubernetes Deployment & Scaling", "Terraform Infrastructure as Code", "Prometheus & Grafana Monitoring", "Security Automation"));
                c.put("responsibilities", Arrays.asList("Build and maintain automated CI/CD deployment pipelines", "Containerize applications using Docker and compose files", "Manage container orchestration clusters using Kubernetes", "Implement real-time monitoring and alerting using Prometheus and Grafana"));
                c.put("industries", Arrays.asList("SaaS Operations", "Cloud Infrastructure", "FinTech Systems", "Telecommunications", "Enterprise IT"));
                c.put("projects", Arrays.asList("Automated CI/CD build pipeline", "Containerized web application deployment", "Kubernetes cluster management", "Grafana monitoring dashboard", "Terraform infrastructure automation"));
                c.put("careerOpportunities", Arrays.asList("DevOps Engineer", "Site Reliability Engineer (SRE)", "Build & Release Engineer"));
                c.put("tools", Arrays.asList("Docker", "Kubernetes", "GitHub Actions", "Jenkins", "Grafana"));
                break;
        }

        return c;
    }

    public SkillAnalysisResponseDTO getCareerSkillGap(String careerId, Long studentId) {
        if (!isValidCareerId(careerId)) {
            throw new IllegalArgumentException("Invalid career ID: " + careerId);
        }

        String cid = careerId.toLowerCase().trim();
        Map<String, Object> details = getCareerDetails(cid);
        String title = (String) details.get("title");

        List<SkillAnalysisResponseDTO.SkillDetail> strong = new ArrayList<>();
        List<SkillAnalysisResponseDTO.SkillDetail> improve = new ArrayList<>();
        List<SkillAnalysisResponseDTO.SkillDetail> missing = new ArrayList<>();
        List<SkillAnalysisResponseDTO.PriorityGapItem> priority = new ArrayList<>();

        switch (cid) {
            case "ai-ml-engineer":
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Python Fundamentals", 75, 70, "Strong", 0));
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("SQL", 70, 60, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Linear Algebra & Stats", 40, 80, "Improve", 40));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("NumPy & Pandas", 50, 85, "Improve", 35));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Scikit-Learn ML", 30, 80, "Improve", 50));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Deep Learning (PyTorch)", 0, 75, "Missing", 75));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Model Deployment", 0, 70, "Missing", 70));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("MLOps Fundamentals", 0, 60, "Missing", 60));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "Linear Algebra & Statistics", "Mathematical foundation necessary for machine learning model optimization."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "NumPy & Pandas", "Essential libraries for data manipulation and feature engineering."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "Scikit-Learn ML", "Core toolkit for building classification models."));
                break;

            case "data-scientist":
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("SQL Queries", 80, 75, "Strong", 0));
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Python Basics", 70, 65, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Applied Statistics", 45, 85, "Improve", 40));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Exploratory Data Analysis", 40, 80, "Improve", 40));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Data Visualization (Seaborn)", 0, 75, "Missing", 75));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Power BI / Tableau", 0, 70, "Missing", 70));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Hypothesis Testing", 0, 65, "Missing", 65));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "Applied Statistics & Probability", "Required to validate hypotheses and build predictive analytics models."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "Exploratory Data Analysis (EDA)", "Core skill for uncovering trends, outliers, and data distributions."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "Power BI / Tableau", "Key business tool for sharing dashboards with stakeholders."));
                break;

            case "cybersecurity-analyst":
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Git & Linux Basics", 75, 70, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Computer Networking (TCP/IP)", 40, 85, "Improve", 45));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Security Fundamentals", 35, 80, "Improve", 45));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Log Analysis & SIEM", 0, 75, "Missing", 75));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("OWASP Top 10 Security", 0, 80, "Missing", 80));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Incident Response Playbooks", 0, 70, "Missing", 70));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "Computer Networking (TCP/IP, DNS)", "Foundation needed to understand network traffic and packet analysis."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "Security Monitoring & SIEM", "Core responsibility for SOC analysts monitoring real-time security events."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "OWASP Web Security", "Essential knowledge for identifying web application vulnerabilities."));
                break;

            case "cloud-engineer":
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Linux Command Line", 70, 65, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("AWS Core Services (EC2, S3)", 40, 85, "Improve", 45));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Docker Containerization", 30, 80, "Improve", 50));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Terraform (IaC)", 0, 70, "Missing", 70));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Kubernetes Orchestration", 0, 65, "Missing", 65));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Cloud IAM Security", 0, 75, "Missing", 75));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "AWS Compute & Storage (EC2, S3, VPC)", "Fundamental building blocks of cloud infrastructure architecture."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "Docker Containers", "Required for packaging microservices for scalable cloud deployment."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "Infrastructure as Code (Terraform)", "Automates infrastructure provisioning across cloud environments."));
                break;

            case "java-backend-developer":
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Core Java & OOP", 85, 80, "Strong", 0));
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("SQL & Databases", 78, 70, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Spring Boot 3 REST APIs", 40, 85, "Improve", 45));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Spring Data JPA & Hibernate", 45, 80, "Improve", 35));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Spring Security & JWT", 0, 75, "Missing", 75));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Unit Testing (JUnit 5/Mockito)", 0, 70, "Missing", 70));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "Spring Boot REST Controller Architecture", "Industry framework for building enterprise microservice endpoints."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "Spring Data JPA Repositories", "Eliminates boilerplate SQL queries and manages ORM entity mapping."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "Spring Security & JWT", "Required for securing REST API endpoints with token authentication."));
                break;

            case "ui-ux-designer":
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Visual Design Basics", 70, 65, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Figma Wireframing & Components", 45, 85, "Improve", 40));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("User Research & Personas", 35, 80, "Improve", 45));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Interactive Prototyping", 0, 75, "Missing", 75));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Usability Testing & Design Systems", 0, 70, "Missing", 70));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "Figma Auto Layout & Design Tokens", "Primary tool for building responsive application user interface prototypes."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "User Personas & Journey Mapping", "Essential research techniques to design human-centered digital products."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "Usability Testing & UX Audits", "Validates interface designs against real user feedback."));
                break;

            case "devops-engineer":
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Linux Administration", 75, 70, "Strong", 0));
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Git Version Control", 80, 75, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("CI/CD (GitHub Actions / Jenkins)", 40, 85, "Improve", 45));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Docker Containerization", 35, 85, "Improve", 50));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Kubernetes Orchestration", 0, 75, "Missing", 75));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Terraform IaC", 0, 70, "Missing", 70));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Monitoring (Prometheus & Grafana)", 0, 70, "Missing", 70));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "CI/CD Automated Pipelines", "Core practice for automated building, testing, and shipping code."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "Docker Containers", "Standard technology for containerizing applications across environments."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "Kubernetes Container Orchestration", "Manages automated scaling and health of containerized applications."));
                break;

            default: // full-stack-developer
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("HTML/CSS", 85, 80, "Strong", 0));
                strong.add(new SkillAnalysisResponseDTO.SkillDetail("Java & SQL", 80, 70, "Strong", 0));

                improve.add(new SkillAnalysisResponseDTO.SkillDetail("JavaScript ES6+", 70, 85, "Improve", 15));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("React.js Frontend", 45, 80, "Improve", 35));
                improve.add(new SkillAnalysisResponseDTO.SkillDetail("Spring Boot REST APIs", 40, 80, "Improve", 40));

                missing.add(new SkillAnalysisResponseDTO.SkillDetail("TypeScript", 0, 60, "Missing", 60));
                missing.add(new SkillAnalysisResponseDTO.SkillDetail("Docker Deployment", 0, 55, "Missing", 55));

                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(1, "Spring Boot REST APIs", "Backend framework connecting web frontend with MySQL database."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(2, "React.js Functional Components", "Core frontend framework for building modern web user interfaces."));
                priority.add(new SkillAnalysisResponseDTO.PriorityGapItem(3, "Full-stack REST Integration", "Bridge connecting React state with Spring Boot controller endpoints."));
                break;
        }

        return SkillAnalysisResponseDTO.builder()
                .id(1L)
                .studentId(studentId != null ? studentId : 1L)
                .targetCareer(title)
                .totalExistingSkills(strong.size() + improve.size())
                .totalRequiredSkills(strong.size() + improve.size() + missing.size())
                .strongSkillsCount(strong.size())
                .improveSkillsCount(improve.size())
                .missingSkillsCount(missing.size())
                .strongSkills(strong)
                .improveSkills(improve)
                .missingSkills(missing)
                .priorityLearnNext(priority)
                .demoMode(true)
                .build();
    }

    public RoadmapResponseDTO getCareerRoadmap(String careerId, Long studentId, Integer durationWeeks) {
        if (!isValidCareerId(careerId)) {
            throw new IllegalArgumentException("Invalid career ID: " + careerId);
        }

        String cid = careerId.toLowerCase().trim();
        Map<String, Object> details = getCareerDetails(cid);
        String title = (String) details.get("title");
        int weeks = (durationWeeks != null && durationWeeks > 0) ? durationWeeks : 12;

        List<RoadmapResponseDTO.RoadmapPhaseDTO> phases = new ArrayList<>();

        switch (cid) {
            case "ai-ml-engineer":
                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(1)
                        .phaseTitle("Python & Math Foundations")
                        .weeksText("Weeks 1–3")
                        .status("Not Started")
                        .isLocked(false)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Mini project: Linear Algebra & Matrix operations set")
                        .skillsCovered(Arrays.asList("Python Basics", "Linear Algebra", "Statistics & Probability"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(201L, 1, "Python Programming for Data Science", "Control flow, functions, OOP, list comprehensions.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(202L, 2, "Linear Algebra & Probability", "Vectors, matrices, dot products, Bayes theorem.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(203L, 3, "Statistics & Hypothesis Testing", "Mean, variance, standard deviation, normal distribution.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(2)
                        .phaseTitle("Data Analysis with NumPy & Pandas")
                        .weeksText("Weeks 4–6")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Portfolio project: Customer Churn EDA Notebook")
                        .skillsCovered(Arrays.asList("NumPy Vectorization", "Pandas Data Cleaning", "Seaborn Visualization"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(204L, 4, "NumPy Arrays & Mathematical Operations", "Vectorized calculations, indexing, broadcasting.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(205L, 5, "Pandas DataFrames & Data Preprocessing", "Handling missing values, group-by, merging datasets.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(206L, 6, "Data Visualization with Matplotlib & Seaborn", "Distribution plots, correlation heatmaps, feature analysis.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(3)
                        .phaseTitle("Machine Learning Algorithms")
                        .weeksText("Weeks 7–9")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Capstone ML project: House price prediction with Scikit-Learn")
                        .skillsCovered(Arrays.asList("Supervised Learning", "Random Forests & SVM", "K-Means Clustering"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(207L, 7, "Supervised Learning: Linear & Logistic Regression", "Loss functions, gradient descent, train/test split.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(208L, 8, "Decision Trees, Random Forests & SVM", "Ensemble learning, hyperparameter tuning, cross-validation.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(209L, 9, "Unsupervised Learning: K-Means & PCA", "Clustering, dimensionality reduction, feature selection.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(4)
                        .phaseTitle("Deep Learning & MLOps")
                        .weeksText("Weeks 10–12")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Deployed AI model API on Cloud")
                        .skillsCovered(Arrays.asList("PyTorch Neural Networks", "Model Evaluation", "FastAPI & Docker Deployment"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(210L, 10, "Neural Networks & PyTorch Fundamentals", "Tensors, autograd, activation functions, CNNs.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(211L, 11, "Model Evaluation & Hyperparameter Tuning", "Precision, recall, ROC-AUC score, confusion matrix.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(212L, 12, "Model Deployment with FastAPI & Docker", "Serving ML models via REST endpoint and Docker containers.", false)
                        )).build());
                break;

            case "data-scientist":
                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(1)
                        .phaseTitle("Python & Advanced SQL")
                        .weeksText("Weeks 1–3")
                        .status("Not Started")
                        .isLocked(false)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Mini project: SQL Analytics Benchmark")
                        .skillsCovered(Arrays.asList("Python Basics", "SQL Window Functions", "Query Optimization"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(301L, 1, "Python Data Structure Essentials", "Lists, dicts, tuples, lambdas.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(302L, 2, "Advanced SQL Window Functions", "RANK(), DENSE_RANK(), OVER(), GROUP BY, CTEs.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(303L, 3, "Database Joins & Query Optimization", "Inner/outer joins, indexing, query execution plans.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(2)
                        .phaseTitle("Exploratory Data Analysis")
                        .weeksText("Weeks 4–6")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Retail Sales Analysis Dashboard")
                        .skillsCovered(Arrays.asList("Pandas Aggregations", "Data Storytelling", "Power BI / Tableau"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(304L, 4, "Pandas Aggregations & Data Cleaning", "Outlier detection, data type conversions.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(305L, 5, "Data Storytelling & Visualization", "Seaborn plots, storyboards, trend lines.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(306L, 6, "Power BI / Tableau Dashboard Development", "DAX queries, interactive slicers, calculated fields.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(3)
                        .phaseTitle("Predictive Analytics")
                        .weeksText("Weeks 7–9")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Customer Segmentation & Clustering")
                        .skillsCovered(Arrays.asList("Hypothesis Testing", "Regression Modeling", "Customer Clustering"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(307L, 7, "Hypothesis Testing & A/B Testing", "P-values, t-tests, chi-square tests.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(308L, 8, "Predictive Modeling with Regression", "Multi-variable regression, R-squared evaluation.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(309L, 9, "Classification & Customer Segmentation", "Logistic regression, K-means clustering.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(4)
                        .phaseTitle("Business Analytics Portfolio")
                        .weeksText("Weeks 10–12")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Capstone: Deployed Interactive Data Science Dashboard")
                        .skillsCovered(Arrays.asList("Time Series Forecasting", "Streamlit Web Apps", "Portfolio Presentation"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(310L, 10, "Time Series Analysis & Forecasting", "ARIMA, seasonality, moving averages.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(311L, 11, "Streamlit / Dash Web App Creation", "Building interactive Python web apps for data models.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(312L, 12, "Data Science Portfolio & Interview Prep", "GitHub documentation, dataset presentation, case studies.", false)
                        )).build());
                break;

            case "cybersecurity-analyst":
                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("Networking & OS Fundamentals")
                        .weeksText("Weeks 1–3")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Mini project: Wireshark packet capture analysis")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(401L, 1, "TCP/IP Suite & OSI Model Protocols", "IPv4/IPv6, TCP/UDP ports, subnets, routing.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(402L, 2, "Linux CLI & System Administration", "Permissions, process management, bash commands, SSH.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(403L, 3, "Network Inspection with Wireshark & Nmap", "Packet captures, port scanning, service detection.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("Security Fundamentals & Threat Analysis")
                        .weeksText("Weeks 4–6")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Virtual SOC lab monitoring setup")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(404L, 4, "CIA Triad, Cryptography & PKI", "Symmetric/asymmetric encryption, hashing, SSL/TLS.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(405L, 5, "Identity & Access Management (IAM)", "Authentication mechanisms, MFA, RBAC, OAuth 2.0.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(406L, 6, "Vulnerability Assessment & Scanning", "Nessus, CVE databases, CVSS risk scoring.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("SIEM & Defensive Operations")
                        .weeksText("Weeks 7–9")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Splunk log analysis dashboard")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(407L, 7, "Log Analysis & SIEM Operations (Splunk)", "Ingesting Windows event logs, syslog, alert creation.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(408L, 8, "Web Application Security (OWASP Top 10)", "SQL injection, XSS, CSRF, broken access control.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(409L, 9, "Incident Response & Playbooks", "NIST incident response framework, containment strategies.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("Defensive Security Capstone")
                        .weeksText("Weeks 10–12")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Capstone: Comprehensive SOC Analyst Portfolio")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(410L, 10, "Network Defense & Firewall Rules", "Snort IDS/IPS rules, iptables, threat mitigation.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(411L, 11, "Threat Intelligence & MITRE ATT&CK", "Mapping adversary tactics, IOC extraction.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(412L, 12, "Security Audit & Interview Prep", "CompTIA Security+ concepts, practical lab writeups.", false)
                        )).build());
                break;

            case "cloud-engineer":
                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("Linux & Cloud Computing Fundamentals")
                        .weeksText("Weeks 1–3")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Mini project: Linux cloud web server configuration")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(501L, 1, "Linux Administration & SSH Management", "Bash scripting, systemd, user permissions.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(502L, 2, "Networking in Cloud Environments", "CIDR blocks, subnets, VPCs, security groups.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(503L, 3, "Cloud Architecture Models (IaaS, PaaS, SaaS)", "AWS/Azure service overviews, billing, region availability.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("AWS Core Services & IAM")
                        .weeksText("Weeks 4–6")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Highly Available Web App on AWS EC2 & S3")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(504L, 4, "Compute & Storage: AWS EC2, EBS, S3", "Instance types, AMI creation, bucket policies.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(505L, 5, "Cloud Databases: AWS RDS & DynamoDB", "Relational database setup, replication, backup retention.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(506L, 6, "IAM Permissions & Cloud Security", "Least privilege policies, roles, KMS encryption.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("Containers & Infrastructure as Code")
                        .weeksText("Weeks 7–9")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Terraform Automated Infrastructure Deployment")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(507L, 7, "Docker Containerization Fundamentals", "Dockerfiles, docker-compose, volume mounting.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(508L, 8, "Terraform (IaC) Basics", "Providers, state files, HCL syntax, plan/apply workflow.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(509L, 9, "Kubernetes Orchestration Overview", "Pods, deployments, services, ingress controllers.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseTitle("Serverless & Cloud Monitoring")
                        .weeksText("Weeks 10–12")
                        .status("Not Started")
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Capstone: Automated Cloud Application Stack")
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(510L, 10, "Serverless Architecture (AWS Lambda & API Gateway)", "Event-driven functions, triggers, serverless REST APIs.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(511L, 11, "Cloud Monitoring & Logging (CloudWatch)", "Metric alarms, log insights, auto-scaling groups.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(512L, 12, "AWS Solutions Architect Portfolio", "Architecture diagrams, cloud cost optimization, deployment.", false)
                        )).build());
                break;

            default: // full-stack-developer, java-backend-developer, ui-ux-designer, devops-engineer
                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(1)
                        .phaseTitle("Foundations & Core Language")
                        .weeksText("Weeks 1–3")
                        .status("Not Started")
                        .isLocked(false)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Mini project: Core application module")
                        .skillsCovered(Arrays.asList("Syntax & Control Flow", "SQL Schema Design", "Git Workflow"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(101L, 1, "Core Language Fundamentals & Syntax", "Variables, control flow, functions, OOP.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(102L, 2, "Data Structures & SQL Queries", "Lists, maps, database schema design, joins.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(103L, 3, "Git Version Control & Workflow", "Branches, pull requests, commits, remote repositories.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(2)
                        .phaseTitle("Core Framework & Components")
                        .weeksText("Weeks 4–6")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Interactive application prototype")
                        .skillsCovered(Arrays.asList("Framework Setup", "API Integration", "Form Validation"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(104L, 4, "Framework Architecture & Setup", "Project scaffolding, dependency injection, state management.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(105L, 5, "API Integration & Data Flow", "REST controllers, Axios/HTTP requests, error handling.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(106L, 6, "Form Processing & Validation", "Client-side validation, server-side entity validation.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(3)
                        .phaseTitle("Advanced Architecture & Security")
                        .weeksText("Weeks 7–9")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Project: Secure authenticated REST microservice")
                        .skillsCovered(Arrays.asList("ORM / JPA Persistence", "JWT Authentication", "Query Performance"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(107L, 7, "Database Persistence with ORM/JPA", "Entities, relationships, repository interfaces.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(108L, 8, "Authentication & Security", "JWT tokens, user sessions, role-based access.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(109L, 9, "Performance Optimization", "Caching, query tuning, state optimizations.", false)
                        )).build());

                phases.add(RoadmapResponseDTO.RoadmapPhaseDTO.builder()
                        .phaseNumber(4)
                        .phaseTitle("Testing, CI/CD & Production Deployment")
                        .weeksText("Weeks 10–12")
                        .status("Locked")
                        .isLocked(true)
                        .progressSummary("0 of 3 tasks done")
                        .milestone("Capstone: Live Deployed Production Application")
                        .skillsCovered(Arrays.asList("Unit & Integration Testing", "Docker Containers", "Production Deployment"))
                        .tasks(Arrays.asList(
                                new RoadmapResponseDTO.RoadmapTaskDTO(110L, 10, "Unit & Integration Testing", "JUnit 5 / Jest testing suites, test coverage.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(111L, 11, "Containerization with Docker", "Dockerfiles, docker-compose configuration.", false),
                                new RoadmapResponseDTO.RoadmapTaskDTO(112L, 12, "Production Hosting & Interview Prep", "Deploying to cloud hosting, GitHub showcase.", false)
                        )).build());
                break;
        }

        return RoadmapResponseDTO.builder()
                .id(1L)
                .studentId(studentId != null ? studentId : 1L)
                .targetCareer(title)
                .durationWeeks(weeks)
                .weeklyHours(10)
                .completionPercentage(0)
                .phases(phases)
                .demoMode(true)
                .build();
    }
}
