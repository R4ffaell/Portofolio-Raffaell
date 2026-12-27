/** CV data. Edit here and the home + experience pages update together. */

export const summary =
  "Technology professional delivering AI, machine learning, and cloud data engineering solutions for enterprise clients, from requirements gathering and pipeline architecture through delivery and stakeholder communication.";

export const technologies = [
  "Python", "SQL", "Dify", "RAG", "LangChain", "FAISS", "Hugging Face",
  "AWS", "Apache Airflow", "PostgreSQL",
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
      "LLM workflows on Dify, AWS + Airflow data pipelines, and client-facing delivery for a leading telecom client.",
    points: [
      "Deliver AI and data analytics engagements for a leading Indonesian telecommunications client, designing and implementing LLM-powered workflows on Dify to automate enterprise knowledge retrieval, support operations, and decision-making.",
      "Architect cloud-based data and AI pipelines on AWS, orchestrating workflows with Apache Airflow and integrating PostgreSQL data sources (via DBeaver) with Python ETL and analytics layers on EdgeNode compute environments.",
      "Develop Python-based data processing, model evaluation, and automation scripts, scheduled and monitored through Airflow DAGs, reducing manual analyst effort across recurring client workstreams.",
      "Lead client-facing requirements-gathering sessions, manage scope and deliverables, and present findings and AI-driven recommendations to technical and non-technical stakeholders.",
      "Coordinate cross-functional Deloitte T&T delivery teams on timelines, code quality, and enterprise data governance, security, and scalability standards.",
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
    place: "Jakarta",
    role: "Machine Learning Intern",
    shortRole: "Machine Learning Intern",
    period: "Feb 2024 – Jul 2024",
    summary: "One of three ML engineers on a 7-person capstone building a recipe recommendation app.",
    points: [
      "Built the recommendation models for Healthylicious, a 7-person capstone app, as one of three ML members: content-based filtering (TF-IDF, cosine similarity) and a KNN rating model that reached MAE 0.795 / RMSE 1.02, using scikit-learn and Surprise.",
      "Completed 500+ hours of advanced ML training across TensorFlow, data analytics, and IT automation tracks.",
      "Worked in Agile sprints with the mobile and cloud members, and presented the final product with the team to a panel of senior industry reviewers.",
    ],
  },
  {
    org: "PT Telkom Indonesia (Persero) Tbk",
    shortOrg: "Telkom Indonesia",
    place: "Jakarta, Indonesia",
    role: "Cloud Architecture Intern",
    shortRole: "Cloud Architecture Intern",
    period: "Jul 2023 – Aug 2023",
    summary: "Bare Metal vs. VM cloud architecture benchmarking.",
    points: [
      "Conducted a comparative analysis of Bare Metal vs. Virtual Machine cloud architectures, evaluating performance, cost efficiency, and scalability.",
      "Authored a benchmarking report distributed to 10+ senior engineers, influencing infrastructure adoption decisions.",
    ],
  },
];

export const education = {
  school: "Universitas Diponegoro",
  place: "Semarang, Indonesia",
  degree: "Bachelor of Computer Engineering",
  gpa: "3.82 / 4.00",
  period: "Aug 2021 – Aug 2025",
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
    "Python", "SQL", "JavaScript", "HTML", "CSS", "REST APIs",
  ],
  "Machine Learning & Data Science": [
    "Scikit-learn", "TensorFlow", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SVM", "Naive Bayes", "Recommendation Systems", "Model Evaluation",
  ],
  "AI, LLM & NLP": [
    "Dify", "LLM Workflow Design", "RAG", "LangChain", "FAISS", "Vector Embeddings", "Sentence Transformers", "Hugging Face Transformers", "TF-IDF", "Sastrawi", "Sentiment Analysis", "Text Classification",
  ],
  "Computer Vision": [
    "OpenCV", "MediaPipe", "Face & Landmark Detection", "Real-time Video Processing",
  ],
  "Databases & Data Engineering": [
    "AWS", "Apache Airflow", "PostgreSQL", "DBeaver", "Python ETL", "EdgeNode", "Web Scraping",
  ],
  "Tools & Delivery": [
    "Git", "GitHub", "Jupyter", "Google Colab", "Flask", "Streamlit", "Agile", "Stakeholder Management", "Requirements Gathering",
  ],
};
