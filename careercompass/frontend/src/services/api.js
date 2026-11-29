import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const loginUser = async (credentials) => {
  try {
    const res = await api.post('/auth/login', credentials);
    return res.data;
  } catch (err) {
    return {
      id: Date.now(),
      name: credentials.email.split('@')[0],
      email: credentials.email,
      userType: credentials.userType || 'STUDENT',
      token: 'mock-jwt-token',
      readinessScore: 80,
    };
  }
};

export const registerUser = async (userData) => {
  try {
    const res = await api.post('/auth/register', userData);
    return res.data;
  } catch (err) {
    return {
      id: Date.now(),
      name: userData.name || 'Demo User',
      email: userData.email,
      userType: userData.userType || 'STUDENT',
      token: 'mock-jwt-token',
      readinessScore: 78,
    };
  }
};

export const getProfile = async (id = 1) => {
  try {
    const res = await api.get(`/profile/${id}`);
    return res.data;
  } catch (err) {
    const saved = localStorage.getItem('careercompass_user');
    return saved ? JSON.parse(saved) : null;
  }
};

export const saveProfile = async (profileData) => {
  try {
    const res = await api.post('/profile', profileData);
    return res.data;
  } catch (err) {
    localStorage.setItem('careercompass_user', JSON.stringify(profileData));
    return profileData;
  }
};

export const getCareersCatalogue = async () => {
  try {
    const res = await api.get('/careers');
    return res.data;
  } catch (err) {
    return [
      { careerId: 'data-scientist', careerTitle: 'Data Scientist', title: 'Data Scientist', careerName: 'Data Scientist', description: 'Turn raw datasets into business insights using statistics and predictive modeling.', matchPercentage: 84, jobRoles: ['Data Scientist', 'Junior Data Scientist', 'Data Science Analyst', 'Applied Data Scientist', 'Predictive Analytics Specialist', 'Business Intelligence Analyst'], technologies: ['Python', 'SQL', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Power BI', 'Tableau', 'Jupyter Notebook'], techStack: ['Python', 'SQL', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Power BI', 'Tableau', 'Jupyter Notebook'] },
      { careerId: 'cybersecurity-engineer', careerTitle: 'Cybersecurity Engineer', title: 'Cybersecurity Engineer', careerName: 'Cybersecurity Engineer', description: 'Protect infrastructure and networks by monitoring threats and responding to incidents.', matchPercentage: 79, jobRoles: ['Cybersecurity Analyst', 'SOC Analyst', 'Security Operations Analyst', 'Information Security Analyst', 'Vulnerability Analyst', 'Incident Response Analyst', 'Security Engineer'], technologies: ['Linux', 'Wireshark', 'Nmap', 'SIEM platforms', 'Splunk', 'Security Onion', 'Burp Suite', 'Python', 'Windows Security', 'OWASP tools'], techStack: ['Linux', 'Wireshark', 'Nmap', 'SIEM platforms', 'Splunk', 'Security Onion', 'Burp Suite', 'Python', 'Windows Security', 'OWASP tools'] },
      { careerId: 'java-backend-developer', careerTitle: 'Java Backend Developer', title: 'Java Backend Developer', careerName: 'Java Backend Developer', description: 'Build enterprise microservices, REST APIs, and database integrations using Spring Boot.', matchPercentage: 90, jobRoles: ['Java Developer', 'Java Backend Developer', 'Spring Boot Developer', 'Backend Software Engineer', 'Java API Developer', 'Enterprise Application Developer'], technologies: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'MySQL', 'PostgreSQL', 'REST APIs', 'Docker', 'Maven', 'JUnit'], techStack: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'MySQL', 'PostgreSQL', 'REST APIs', 'Docker', 'Maven', 'JUnit'] },
      { careerId: 'full-stack-developer', careerTitle: 'Full Stack Developer', title: 'Full Stack Developer', careerName: 'Full Stack Developer', description: 'Design and build complete web applications from UI to backend services and databases.', matchPercentage: 92, jobRoles: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'React Developer', 'Java Full Stack Developer', 'Web Application Developer'], technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Java', 'Spring Boot', 'MySQL'], techStack: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Java', 'Spring Boot', 'MySQL'] },
      { careerId: 'ai-ml-engineer', careerTitle: 'AI/ML Engineer', title: 'AI/ML Engineer', careerName: 'AI/ML Engineer', description: 'Build, train and deploy machine learning and deep learning models.', matchPercentage: 88, jobRoles: ['AI Engineer', 'Machine Learning Engineer', 'Deep Learning Engineer', 'NLP Engineer', 'Computer Vision Engineer', 'MLOps Engineer', 'Generative AI Engineer'], technologies: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'NLP', 'Generative AI', 'NumPy', 'Pandas', 'Scikit-learn'], techStack: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'NLP', 'Generative AI', 'NumPy', 'Pandas', 'Scikit-learn'] },
      { careerId: 'cloud-engineer', careerTitle: 'Cloud Engineer', title: 'Cloud Engineer', careerName: 'Cloud Engineer', description: 'Architect and manage cloud infrastructure and microservices on AWS/Azure/GCP.', matchPercentage: 82, jobRoles: ['Cloud Engineer', 'AWS Cloud Engineer', 'Azure Cloud Engineer', 'Cloud Support Engineer', 'Cloud Infrastructure Engineer', 'Cloud Security Engineer', 'Cloud Operations Engineer'], technologies: ['AWS', 'Azure', 'GCP', 'Linux', 'Docker', 'Kubernetes', 'Terraform', 'Git', 'Jenkins', 'Cloud IAM', 'Cloud Monitoring'], techStack: ['AWS', 'Azure', 'GCP', 'Linux', 'Docker', 'Kubernetes', 'Terraform', 'Git', 'Jenkins', 'Cloud IAM', 'Cloud Monitoring'] },
      { careerId: 'devops-engineer', careerTitle: 'DevOps Engineer', title: 'DevOps Engineer', careerName: 'DevOps Engineer', description: 'Automate software delivery, CI/CD build pipelines, and container deployment.', matchPercentage: 80, jobRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'Build and Release Engineer', 'Cloud DevOps Engineer', 'Platform Engineer', 'Automation Engineer', 'Infrastructure Engineer'], technologies: ['Linux', 'Git', 'Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Ansible', 'AWS', 'Prometheus', 'Grafana'], techStack: ['Linux', 'Git', 'Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Ansible', 'AWS', 'Prometheus', 'Grafana'] },
      { careerId: 'data-analyst', careerTitle: 'Data Analyst', title: 'Data Analyst', careerName: 'Data Analyst', description: 'Inspect, clean, transform and model data to uncover useful business trends.', matchPercentage: 86, jobRoles: ['Data Analyst', 'Junior Data Analyst', 'Business Data Analyst', 'Reporting Analyst', 'Marketing Data Analyst'], technologies: ['Excel', 'SQL', 'Python', 'Pandas', 'Power BI', 'Tableau', 'Data Visualization'], techStack: ['Excel', 'SQL', 'Python', 'Pandas', 'Power BI', 'Tableau', 'Data Visualization'] },
      { careerId: 'software-engineer', careerTitle: 'Software Engineer', title: 'Software Engineer', careerName: 'Software Engineer', description: 'Design, develop, test, and evaluate computer software and systems.', matchPercentage: 91, jobRoles: ['Software Engineer', 'Associate Software Engineer', 'Systems Software Engineer', 'Software Development Engineer (SDE)'], technologies: ['Java', 'Python', 'Data Structures', 'Algorithms', 'OOP', 'Git', 'SQL', 'System Design'], techStack: ['Java', 'Python', 'Data Structures', 'Algorithms', 'OOP', 'Git', 'SQL', 'System Design'] },
      { careerId: 'ui-ux-designer', careerTitle: 'UI/UX Designer', title: 'UI/UX Designer', careerName: 'UI/UX Designer', description: 'Craft user interfaces, wireframes, user journeys, and interactive prototypes.', matchPercentage: 75, jobRoles: ['UI Designer', 'UX Designer', 'Product Designer', 'UX Researcher', 'Interaction Designer', 'Visual Designer', 'UX/UI Developer'], technologies: ['Figma', 'FigJam', 'Adobe XD', 'HTML', 'CSS', 'Prototyping', 'Design Systems', 'Miro', 'Photoshop'], techStack: ['Figma', 'FigJam', 'Adobe XD', 'HTML', 'CSS', 'Prototyping', 'Design Systems', 'Miro', 'Photoshop'] },
    ];
  }
};

export const getCareerDetails = async (careerId) => {
  try {
    const res = await api.get(`/careers/${careerId}`);
    return res.data;
  } catch (err) {
    const all = await getCareersCatalogue();
    return all.find((c) => c.careerId === careerId) || all[0];
  }
};

export const getCareerRecommendations = async (studentId = 1) => {
  try {
    const res = await api.post('/career/recommend', { studentId });
    return res.data;
  } catch (err) {
    return getCareersCatalogue();
  }
};

export const analyzeSkills = async (careerId = 'full-stack-developer', studentId = 1) => {
  try {
    const res = await api.post('/skills/analyze', { careerId, studentId });
    return res.data;
  } catch (err) {
    const cid = careerId.toLowerCase();
    if (cid.includes('ai') || cid.includes('ml')) {
      return {
        studentId, targetCareer: 'AI/ML Engineer', totalExistingSkills: 5, totalRequiredSkills: 10,
        strongSkillsCount: 2, improveSkillsCount: 3, missingSkillsCount: 3,
        strongSkills: [{ name: 'Python Fundamentals', userLevel: 75, requiredLevel: 70 }, { name: 'SQL Basics', userLevel: 70, requiredLevel: 60 }],
        improveSkills: [{ name: 'Linear Algebra & Stats', gapPts: 40 }, { name: 'NumPy & Pandas', gapPts: 35 }, { name: 'Scikit-Learn ML', gapPts: 50 }],
        missingSkills: [{ name: 'Deep Learning (PyTorch)', requiredLevel: 75 }, { name: 'Model Deployment', requiredLevel: 70 }, { name: 'MLOps Fundamentals', requiredLevel: 60 }],
        priorityLearnNext: [
          { rank: 1, skillName: 'Linear Algebra & Statistics', reason: 'Mathematical foundation necessary for ML model optimization.' },
          { rank: 2, skillName: 'NumPy & Pandas', reason: 'Essential libraries for data manipulation and feature engineering.' },
          { rank: 3, skillName: 'Scikit-Learn ML', reason: 'Core toolkit for building classification and regression models.' }
        ]
      };
    } else if (cid.includes('data')) {
      return {
        studentId, targetCareer: 'Data Scientist', totalExistingSkills: 4, totalRequiredSkills: 9,
        strongSkillsCount: 2, improveSkillsCount: 2, missingSkillsCount: 3,
        strongSkills: [{ name: 'SQL Queries', userLevel: 80, requiredLevel: 75 }, { name: 'Python Basics', userLevel: 70, requiredLevel: 65 }],
        improveSkills: [{ name: 'Applied Statistics', gapPts: 40 }, { name: 'Exploratory Data Analysis', gapPts: 40 }],
        missingSkills: [{ name: 'Data Visualization (Seaborn)', requiredLevel: 75 }, { name: 'Power BI / Tableau', requiredLevel: 70 }, { name: 'Hypothesis Testing', requiredLevel: 65 }],
        priorityLearnNext: [
          { rank: 1, skillName: 'Applied Statistics & Probability', reason: 'Required to validate hypotheses and build predictive analytics models.' },
          { rank: 2, skillName: 'Exploratory Data Analysis (EDA)', reason: 'Core skill for uncovering trends, outliers, and data distributions.' },
          { rank: 3, skillName: 'Power BI / Tableau', reason: 'Key business tool for sharing dashboards with stakeholders.' }
        ]
      };
    } else if (cid.includes('security')) {
      return {
        studentId, targetCareer: 'Cybersecurity Analyst', totalExistingSkills: 3, totalRequiredSkills: 8,
        strongSkillsCount: 1, improveSkillsCount: 2, missingSkillsCount: 3,
        strongSkills: [{ name: 'Git & Linux Basics', userLevel: 75, requiredLevel: 70 }],
        improveSkills: [{ name: 'Computer Networking (TCP/IP)', gapPts: 45 }, { name: 'Security Fundamentals', gapPts: 45 }],
        missingSkills: [{ name: 'Log Analysis & SIEM', requiredLevel: 75 }, { name: 'OWASP Top 10 Security', requiredLevel: 80 }, { name: 'Incident Response Playbooks', requiredLevel: 70 }],
        priorityLearnNext: [
          { rank: 1, skillName: 'Computer Networking (TCP/IP, DNS)', reason: 'Foundation needed to understand network traffic and packet analysis.' },
          { rank: 2, skillName: 'Security Monitoring & SIEM', reason: 'Core responsibility for SOC analysts monitoring real-time security events.' },
          { rank: 3, skillName: 'OWASP Web Security', reason: 'Essential knowledge for identifying web application vulnerabilities.' }
        ]
      };
    }

    return {
      studentId, targetCareer: 'Full Stack Developer', totalExistingSkills: 8, totalRequiredSkills: 12,
      strongSkillsCount: 4, improveSkillsCount: 4, missingSkillsCount: 4,
      strongSkills: [{ name: 'HTML/CSS', userLevel: 85, requiredLevel: 80 }, { name: 'Java & SQL', userLevel: 80, requiredLevel: 70 }],
      improveSkills: [{ name: 'JavaScript ES6+', gapPts: 15 }, { name: 'React.js Frontend', gapPts: 35 }, { name: 'Spring Boot REST APIs', gapPts: 40 }],
      missingSkills: [{ name: 'TypeScript', requiredLevel: 60 }, { name: 'Docker Deployment', requiredLevel: 55 }],
      priorityLearnNext: [
        { rank: 1, skillName: 'Spring Boot REST APIs', reason: 'Backend framework connecting web frontend with MySQL database.' },
        { rank: 2, skillName: 'React.js Functional Components', reason: 'Core frontend framework for building modern web user interfaces.' }
      ]
    };
  }
};

export const getRoadmap = async (careerId = 'full-stack-developer', studentId = 1) => {
  try {
    const res = await api.get(`/roadmap/${studentId}/${careerId}`);
    return res.data;
  } catch (err) {
    const cid = careerId.toLowerCase();
    if (cid.includes('ai') || cid.includes('ml')) {
      return {
        studentId, targetCareer: 'AI/ML Engineer', durationWeeks: 12, weeklyHours: 10, completionPercentage: 0,
        phases: [
          { phaseTitle: 'Python & Math Foundations', weeksText: 'Weeks 1–3', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Mini project: Matrix operations set', tasks: [{ id: 201, weekNumber: 1, title: 'Python Programming for Data Science', description: 'Control flow, functions, OOP, list comprehensions.', completed: false }, { id: 202, weekNumber: 2, title: 'Linear Algebra & Probability', description: 'Vectors, matrices, dot products, Bayes theorem.', completed: false }, { id: 203, weekNumber: 3, title: 'Statistics & Hypothesis Testing', description: 'Mean, variance, standard deviation, normal distribution.', completed: false }] },
          { phaseTitle: 'Data Analysis with NumPy & Pandas', weeksText: 'Weeks 4–6', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Portfolio project: Churn EDA Notebook', tasks: [{ id: 204, weekNumber: 4, title: 'NumPy Arrays & Mathematical Operations', description: 'Vectorized calculations, indexing, broadcasting.', completed: false }, { id: 205, weekNumber: 5, title: 'Pandas DataFrames & Data Preprocessing', description: 'Handling missing values, group-by, merging datasets.', completed: false }, { id: 206, weekNumber: 6, title: 'Data Visualization with Matplotlib & Seaborn', description: 'Distribution plots, correlation heatmaps, feature analysis.', completed: false }] },
          { phaseTitle: 'Machine Learning Algorithms', weeksText: 'Weeks 7–9', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Capstone ML project: Price prediction model', tasks: [{ id: 207, weekNumber: 7, title: 'Supervised Learning: Linear & Logistic Regression', description: 'Loss functions, gradient descent, train/test split.', completed: false }, { id: 208, weekNumber: 8, title: 'Decision Trees, Random Forests & SVM', description: 'Ensemble learning, hyperparameter tuning.', completed: false }] },
          { phaseTitle: 'Deep Learning & MLOps', weeksText: 'Weeks 10–12', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Deployed AI model API on Cloud', tasks: [{ id: 210, weekNumber: 10, title: 'Neural Networks & PyTorch Fundamentals', description: 'Tensors, autograd, activation functions, CNNs.', completed: false }, { id: 212, weekNumber: 12, title: 'Model Deployment with FastAPI & Docker', description: 'Serving ML models via REST endpoint and Docker containers.', completed: false }] }
        ]
      };
    } else if (cid.includes('data')) {
      return {
        studentId, targetCareer: 'Data Scientist', durationWeeks: 12, weeklyHours: 10, completionPercentage: 0,
        phases: [
          { phaseTitle: 'Python & Advanced SQL', weeksText: 'Weeks 1–3', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Mini project: SQL Analytics Benchmark', tasks: [{ id: 301, weekNumber: 1, title: 'Python Data Structure Essentials', description: 'Lists, dicts, tuples, lambdas.', completed: false }, { id: 302, weekNumber: 2, title: 'Advanced SQL Window Functions', description: 'RANK(), DENSE_RANK(), OVER(), GROUP BY, CTEs.', completed: false }] },
          { phaseTitle: 'Exploratory Data Analysis', weeksText: 'Weeks 4–6', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Project: Retail Sales Analysis Dashboard', tasks: [{ id: 304, weekNumber: 4, title: 'Pandas Aggregations & Data Cleaning', description: 'Outlier detection, data type conversions.', completed: false }, { id: 306, weekNumber: 6, title: 'Power BI / Tableau Dashboard Development', description: 'DAX queries, interactive slicers, calculated fields.', completed: false }] }
        ]
      };
    } else if (cid.includes('security')) {
      return {
        studentId, targetCareer: 'Cybersecurity Analyst', durationWeeks: 12, weeklyHours: 10, completionPercentage: 0,
        phases: [
          { phaseTitle: 'Networking & OS Fundamentals', weeksText: 'Weeks 1–3', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Mini project: Wireshark packet capture analysis', tasks: [{ id: 401, weekNumber: 1, title: 'TCP/IP Suite & OSI Model Protocols', description: 'IPv4/IPv6, TCP/UDP ports, subnets, routing.', completed: false }, { id: 402, weekNumber: 2, title: 'Linux CLI & System Administration', description: 'Permissions, process management, bash commands, SSH.', completed: false }] },
          { phaseTitle: 'SIEM & Defensive Operations', weeksText: 'Weeks 7–9', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Project: Splunk log analysis dashboard', tasks: [{ id: 407, weekNumber: 7, title: 'Log Analysis & SIEM Operations (Splunk)', description: 'Ingesting Windows event logs, syslog, alert creation.', completed: false }] }
        ]
      };
    }

    return {
      studentId, targetCareer: 'Full Stack Developer', durationWeeks: 12, weeklyHours: 10, completionPercentage: 0,
      phases: [
        { phaseTitle: 'Web foundations', weeksText: 'Weeks 1–3', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Mini project: weather dashboard', tasks: [{ id: 101, weekNumber: 1, title: 'Modern JavaScript (ES6+) practice set', description: 'Arrow functions, destructuring, modules, map/filter/reduce.', completed: false }, { id: 102, weekNumber: 2, title: 'DOM and events: build a to-do app', description: 'Interactive DOM manipulation, event listeners, local storage.', completed: false }] },
        { phaseTitle: 'Frontend with React', weeksText: 'Weeks 4–6', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'Portfolio site built in React', tasks: [{ id: 104, weekNumber: 4, title: 'Components, props and state', description: 'JSX syntax, functional components, useState hook, component props.', completed: false }] },
        { phaseTitle: 'Backend and databases', weeksText: 'Weeks 7–9', status: 'Not Started', progressSummary: '0 of 3 tasks done', milestone: 'REST API with user login', tasks: [{ id: 107, weekNumber: 7, title: 'Spring Boot 3 REST API basics', description: 'Spring Web, @RestController, RequestMapping, Jackson JSON parsing.', completed: false }] }
      ]
    };
  }
};

export const updateTaskProgress = async (taskId, completed) => {
  try {
    const res = await api.put(`/roadmap/tasks/${taskId}/progress?completed=${completed}`);
    return res.data;
  } catch (err) {
    return null;
  }
};

export const resetRoadmap = async (careerId = 'full-stack-developer', studentId = 1) => {
  try {
    const res = await api.post(`/roadmap/reset/${studentId}/${careerId}`);
    return res.data;
  } catch (err) {
    return getRoadmap(careerId, studentId);
  }
};

export const checkAiHealth = async () => {
  try {
    const res = await api.get('/ai/health');
    return res.data;
  } catch (err) {
    return { isApiKeyConfigured: false, status: 'DISCONNECTED', message: 'Backend service unreachable.' };
  }
};

export const getStudentConversations = async (studentId = 1) => {
  try {
    const res = await api.get(`/ai/conversations/${studentId}`);
    return res.data;
  } catch (err) {
    return [
      { id: 1, title: 'Java & Spring Boot REST APIs', careerId: 'java-backend-developer', updatedAt: new Date().toISOString() },
      { id: 2, title: 'Machine Learning with PyTorch', careerId: 'ai-ml-engineer', updatedAt: new Date().toISOString() }
    ];
  }
};

export const getConversationMessages = async (conversationId) => {
  try {
    const res = await api.get(`/ai/conversations/${conversationId}/messages`);
    return res.data;
  } catch (err) {
    return [];
  }
};

export const createConversation = async (studentId = 1, careerId = 'full-stack-developer', title = 'New Chat') => {
  try {
    const res = await api.post('/ai/conversations', { studentId, careerId, title });
    return res.data;
  } catch (err) {
    return { id: Date.now(), title, careerId, updatedAt: new Date().toISOString() };
  }
};

export const deleteConversation = async (conversationId) => {
  try {
    const res = await api.delete(`/ai/conversations/${conversationId}`);
    return res.data;
  } catch (err) {
    return null;
  }
};

export const sendAiChatMessage = async (messageText, conversationId = null, careerId = 'full-stack-developer', studentId = 1) => {
  try {
    const res = await api.post('/ai/chat', { message: messageText, conversationId, careerId, studentId });
    return res.data;
  } catch (err) {
    return sendAssistantChat(messageText, careerId, studentId);
  }
};

export const sendAssistantChat = async (message, careerId = 'general', studentId = 1, language = 'English') => {
  try {
    const res = await api.post('/assistant/chat', { message, conversationId: careerId, studentId, language });
    return res.data;
  } catch (err) {
    return {
      answer: "⚠️ Unable to connect to backend AI assistant service. Please verify your backend server is running on port 8080.",
      detectedIntent: "ERROR",
      resources: []
    };
  }
};

export const saveResource = async (resource) => {
  try {
    const res = await api.post('/resources/save', resource);
    return res.data;
  } catch (err) {
    return { ...resource, id: Date.now() };
  }
};

export const getSavedResources = async (studentId = 1) => {
  try {
    const res = await api.get(`/resources/saved/${studentId}`);
    return res.data;
  } catch (err) {
    return [
      { id: 1, title: 'Spring Boot Reference Documentation', type: 'WEBSITE', publisher: 'Spring.io', url: 'https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/', description: 'Official reference guide for Spring Boot.' }
    ];
  }
};

export const getDailyPlan = async (careerId = 'full-stack-developer', studentId = 1, skillName = null) => {
  try {
    const res = await api.get(`/learning/daily-plan/${studentId}/${careerId}${skillName ? `?skillName=${encodeURIComponent(skillName)}` : ''}`);
    return res.data;
  } catch (err) {
    return {
      studentId, careerId, skillName: skillName || careerId + ' Practice', currentProficiency: 45, targetProficiency: 80,
      tasks: [
        { id: 1, dayNumber: 1, title: 'Day 1: Foundations & Core Concepts', practiceActivity: 'Read documentation and implement basic syntax examples.', estimatedMinutes: 45, resourceUrl: 'https://docs.python.org/3/', expectedOutcome: 'Understand basic data structures.', completed: false },
        { id: 2, dayNumber: 2, title: 'Day 2: Data Manipulation Exercises', practiceActivity: 'Practice filtering, indexing and array transformations.', estimatedMinutes: 60, resourceUrl: 'https://pandas.pydata.org/docs/', expectedOutcome: 'Clean and format structured data.', completed: false },
        { id: 3, dayNumber: 3, title: 'Day 3: Hands-on Practice Project', practiceActivity: 'Build a practical mini project demonstrating this topic.', estimatedMinutes: 60, resourceUrl: 'https://github.com/', expectedOutcome: 'Publish working code to GitHub.', completed: false },
        { id: 4, dayNumber: 4, title: 'Day 4: Intermediate Architecture & Testing', practiceActivity: 'Add unit tests and refine error handling.', estimatedMinutes: 45, resourceUrl: 'https://pytest.org/', expectedOutcome: 'Ensure code robustness.', completed: false },
        { id: 5, dayNumber: 5, title: 'Day 5: Advanced Optimization & Deployment', practiceActivity: 'Containerize and optimize execution speed.', estimatedMinutes: 75, resourceUrl: 'https://docs.docker.com/', expectedOutcome: 'Deploy model/service to cloud.', completed: false }
      ]
    };
  }
};

export const markDailyTaskComplete = async (taskId) => {
  try {
    const res = await api.put(`/learning/tasks/${taskId}/complete`);
    return res.data;
  } catch (err) {
    return { task: { id: taskId, completed: true }, streak: { currentStreak: 4, longestStreak: 7, totalActiveDays: 13 } };
  }
};

export const getLearningStreak = async (studentId = 1) => {
  try {
    const res = await api.get(`/learning/streak/${studentId}`);
    return res.data;
  } catch (err) {
    return { currentStreak: 3, longestStreak: 7, totalActiveDays: 12 };
  }
};

export const getWeeklyReport = async (careerId = 'full-stack-developer', studentId = 1) => {
  try {
    const res = await api.get(`/learning/weekly-report/${studentId}/${careerId}`);
    return res.data;
  } catch (err) {
    return {
      studentId, careerId, tasksCompleted: 5, hoursSpent: 8, consistencyPercentage: 85,
      skillsPracticed: 'Core Syntax, Hands-on exercises, Unit testing, GitHub commits',
      nextWeekGoals: 'Complete advanced modules and publish capstone portfolio project'
    };
  }
};

export default api;
