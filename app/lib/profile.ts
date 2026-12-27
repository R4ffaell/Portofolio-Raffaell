/** CV data. Edit here and the home + experience pages update together. */

export const summary =
  "Computer Engineering graduate and AI & Data Analyst at Deloitte Indonesia. I build GenAI and LLM applications for telecommunications clients and support production data pipelines in a 24/7 environment.";

export const technologies = [
  "Python", "SQL", "Dify", "RAG", "LangChain", "FAISS", "Hugging Face",
  "AWS", "Apache Airflow", "PostgreSQL", "Hadoop", "Hive", "Spark", "Huawei Cloud",
  "Datadog", "Splunk",
  "TensorFlow", "Scikit-learn", "OpenCV", "MediaPipe", "Flask", "Streamlit",
  "JavaScript", "HTML/CSS", "Pandas", "NumPy", "DBeaver", "Git",
];

type Job = {
  org: string;
  shortOrg: string;
  place: string;
  role: string;
  shortRole: string;
  period: string;
  /** One-liner used on the home page. */
  summary: string;
  points: string[];
  current?: boolean;
};

export const jobs: Job[] = [
  {
    org: "Deloitte Indonesia",
    shortOrg: "Deloitte Indonesia",
    place: "Jakarta, Indonesia",
    role: "Analyst – Technology & Transformation (AI & Data)",
    shortRole: "Analyst, AI & Data",
    period: "Sep 2025 – Present",
    current: true,
    summary:
      "GenAI sales assistant for a telco client (est. 5–10% revenue uplift), LLM workflows on Dify, and 24/7 L2 support for ~200 production data assets.",
    points: [
      "Built a GenAI-powered mobile sales assistant for a telco client's door-to-door sales force, with household and visit-route recommendations, product recommendations, and a Q&A chatbot, contributing to an estimated 5–10% revenue uplift over six months.",
      "Build LLM-powered workflows on Dify for a telecommunications client to automate enterprise knowledge retrieval and support operations.",
      "Build data and AI pipelines on AWS scheduled with Apache Airflow, connecting PostgreSQL sources (via DBeaver) to Python ETL, model evaluation, and automation scripts on EdgeNode compute environments.",
      "Serve as Level 2 Managed Operations (MO L2) engineer in a 24/7 production environment, owning ~200 data assets (pipelines and data flows) and resolving hundreds of mission-critical issues each month.",
      "Troubleshoot pipeline failures across Hadoop, Hive, Spark, PostgreSQL, and Huawei Cloud (OBS, DataArts Studio, MRS) using SQL tuning and Linux shell scripting, and built internal monitoring scripts and alerts alongside Datadog and Splunk.",
      "Deliver AI and data work for multiple Indonesian telecommunications clients, running requirements sessions and presenting findings to technical and non-technical stakeholders.",
    ],
  },
  {
    org: "Freelance",
    shortOrg: "Freelance",
    place: "Remote",
    role: "Machine Learning Engineer",
    shortRole: "Machine Learning Engineer",
    period: "Jun 2025 – Sep 2025",
    summary:
      "Flask web app that classifies Traveloka and Agoda reviews with SVM and Naive Bayes models.",
    points: [
      "Built a Flask web app that classifies Indonesian Traveloka and Agoda reviews as positive, neutral, or negative, running SVM and Gaussian Naive Bayes models (scikit-learn) side by side.",
      "Wrote the text preprocessing: regex cleaning of URLs, mentions, numbers, and punctuation, Sastrawi stopword removal and stemming, then TF-IDF vectorization.",
      "Added a JSON /predict endpoint for single reviews, CSV upload for batch scoring, a /health check, login-protected pages, and a Bootstrap and Chart.js results dashboard.",
    ],
  },
  {
    org: "Bangkit Academy (Google, GoTo, Tokopedia, Traveloka)",
    shortOrg: "Bangkit Academy",
    place: "Jakarta, Indonesia",
    role: "Machine Learning Intern",
    shortRole: "Machine Learning Intern",
    period: "Feb 2024 – Jul 2024",
    summary: "Led a 5-person capstone team building a food recommendation system.",
    points: [
      "Led a 5-person team to build a capstone food recommendation system that reached 89% prediction accuracy, using scikit-learn and content-based filtering, and presented it on schedule to a panel of senior industry reviewers.",
      "Completed 500+ hours of ML training across TensorFlow, deep learning, and model deployment.",
    ],
  },
  {
    org: "Telkomsel (PT Telekomunikasi Selular)",
    shortOrg: "Telkomsel",
    place: "Jakarta, Indonesia",
    role: "Cloud Architecture Intern",
    shortRole: "Cloud Architecture Intern",
    period: "Jul 2023 – Aug 2023",
    summary: "Bare Metal vs. VM cloud architecture benchmarking.",
    points: [
      "Benchmarked Bare Metal vs. Virtual Machine cloud architectures on performance, cost, and scalability.",
      "Wrote a report for 10+ senior engineers that informed infrastructure adoption decisions.",
    ],
  },
];

export const education = {
  school: "Universitas Diponegoro",
  place: "Semarang, Indonesia",
  degree: "Bachelor of Computer Engineering",
  gpa: "3.82 / 4.00",
  period: "Aug 2021 – Aug 2025",
  thesis:
    "AI-Based Driver Behaviour Monitoring System Using Computer Vision on Universitas Diponegoro Buses",
};

export const organization = {
  name: "Himpunan Mahasiswa Teknik Komputer, Universitas Diponegoro",
  role: "Treasurer, Division of Interests, Talents, and Hobbies",
  period: "Jun 2023 – Jun 2024",
  points: [
    "Managed the divisional budget end-to-end with transparent financial records across all student events.",
    "Planned and executed skill-development workshops and community events with committee members.",
  ],
};

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "DeepLearning.AI TensorFlow Developer Professional Certificate",
  "Machine Learning Specialization (Coursera & DeepLearning.AI)",
  "Google Data Analytics Professional Certificate",
  "Mathematics for Machine Learning and Data Science Specialization",
  "Google IT Automation with Python Professional Certificate",
];

export const highlights = [
  { value: "3.82", label: "GPA", detail: "B.Eng Computer Engineering, Undip" },
  { value: "500+", label: "Hours of ML training", detail: "Bangkit Academy" },
  { value: "AWS", label: "Certified", detail: "Cloud Practitioner" },
  { value: String(certifications.length), label: "Certifications", detail: "Google, DeepLearning.AI and more" },
];

export const languages = "Indonesian (Native), English (Professional)";

export const skills: Record<string, string[]> = {
  "Programming & Software Engineering": [
    "Python", "SQL", "JavaScript", "HTML", "CSS", "REST APIs", "Linux", "Shell Scripting",
  ],
  "Machine Learning & Data Science": [
    "Scikit-learn", "TensorFlow", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SVM", "Naive Bayes", "Recommendation Systems", "Model Evaluation",
  ],
  "AI, LLM & NLP": [
    "Generative AI", "Dify", "LLM Workflow Design", "RAG", "Prompt Engineering", "LangChain", "FAISS", "Vector Embeddings", "Sentence Transformers", "Hugging Face Transformers", "TF-IDF", "Sastrawi", "Sentiment Analysis", "Text Classification",
  ],
  "Computer Vision": [
    "OpenCV", "MediaPipe", "Face & Landmark Detection", "Real-time Video Processing",
  ],
  "Databases & Data Engineering": [
    "AWS", "Apache Airflow", "PostgreSQL", "Hadoop", "Hive", "Spark", "Huawei Cloud (OBS, DataArts Studio, MRS)", "DBeaver", "ETL/ELT Pipelines", "SQL Tuning", "EdgeNode", "Web Scraping",
  ],
  "Tools & Delivery": [
    "Datadog", "Splunk", "Cron", "Git", "GitHub", "Jira", "Jupyter", "Google Colab", "Flask", "Streamlit", "Agile", "Stakeholder Management", "Requirements Gathering",
  ],
};
