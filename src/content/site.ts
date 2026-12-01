// Edit this file to update site copy, links, images and the résumé.
// resumeUrl: put the PDF in /public (e.g. /resume.pdf) and set the path; null hides the button.
export const profile = {
  name: "Padmasri Srivatsan",
  title: "Data Scientist | Machine Learning & People Analytics",
  intro:
    "I use data to answer practical questions about who to target in an ad campaign, how to plan appointment capacity, and what’s driving workforce turnover. My background in people analytics shapes how I approach machine learning: I start with the decision someone needs to make, then work out what the data can tell us.",
  email: "padmasrisrivatsan@gmail.com",
  github: "https://github.com/padmasri-srivatsan",
  linkedin: "https://www.linkedin.com/in/padmasri-srivatsan",
  resumeUrl: null as string | null,
};

export type CaseStudy = {
  slug: string;
  title: string;
  question: string;
  summary: string;
  metric: { value: string; label: string };
  github: string;
  demoUrl?: string; // add only when a working link exists
  image?: { src: string; alt: string; caption: string }; // authentic screenshot/chart
  tags: string[];
  problem: string;
  data: string;
  approach: string[];
  evaluation: string[];
  decision: string;
  diagram?: string[];
};

export const featured: CaseStudy[] = [
  {
    slug: "ad-incrementality-uplift",
    title: "Advertising Incrementality & Uplift Modeling",
    question: "Who is more likely to respond because they saw an ad?",
    summary:
      "I used DuckDB and LightGBM to analyze 2 million randomized ad records, then benchmarked uplift, propensity, and random targeting at 20% audience reach.",
    metric: { value: "2M", label: "randomized ad records analyzed" },
    github: "https://github.com/padmasri-srivatsan/ad-incrementality-uplift-modeling",
    tags: ["Uplift modeling", "LightGBM", "DuckDB"],
    problem:
      "A model that predicts who will convert isn’t the same as one that predicts who will convert because of an ad. Many likely buyers would respond anyway. I wanted to find the people whose behavior the ad actually changes, so a campaign’s budget goes where it makes a difference.",
    data:
      "2 million ad records from a randomized experiment, where exposure to the ad was assigned at random. Randomization is what makes it possible to estimate the incremental effect of seeing the ad rather than just correlation. I used DuckDB to query and prepare the data efficiently.",
    approach: [
      "Framed the question as estimating incremental response: the difference in response with and without the ad.",
      "Trained LightGBM models to estimate uplift for each record.",
      "Built a propensity-style model that predicts response alone, as the approach most campaigns use by default.",
      "Used random targeting as a baseline to show what no model at all would achieve.",
    ],
    evaluation: [
      "Compared uplift, propensity, and random targeting at the same 20% audience reach, so every strategy works with the same budget.",
      "Judged each strategy by the incremental response it captures within that reach, not by raw conversion accuracy.",
    ],
    decision:
      "If a team can only reach a fifth of its audience, this comparison shows which targeting rule to use. It helps a marketer explain why the people most likely to buy aren’t always the people worth paying to reach.",
  },
  {
    slug: "appointment-noshow-forecasting",
    title: "Appointment No-Show Prediction & Demand Forecasting",
    question: "How can a clinic anticipate missed appointments and plan capacity?",
    summary:
      "I analyzed 109,593 appointment records. My no-show classifier reached 0.782 ROC-AUC, and I separately compared demand forecasts using rolling validation.",
    metric: { value: "0.782", label: "ROC-AUC for no-show prediction" },
    github:
      "https://github.com/padmasri-srivatsan/medical_appointment_noshow_prediction_and_demand_forecasting",
    tags: ["Classification", "Forecasting", "Rolling validation"],
    problem:
      "Missed appointments waste clinic time, and demand that isn’t planned for creates long waits. These are two different scheduling questions: which booked patients might not show up, and how many appointments to expect in the coming days.",
    data:
      "109,593 medical appointment records, covering patient and appointment attributes along with whether each patient attended.",
    approach: [
      "Built a classifier that estimates each appointment’s likelihood of being missed.",
      "Separately aggregated appointments over time and compared forecasting approaches for future demand.",
      "Kept the two tasks distinct, because each answers a different scheduling question.",
    ],
    evaluation: [
      "The no-show classifier achieved 0.782 ROC-AUC, measuring how well it ranks likely no-shows above likely attendees.",
      "Compared demand forecasts using rolling validation, so each forecast is tested only on dates after the data it learned from, as it would be used in practice.",
    ],
    decision:
      "The classifier helps staff decide who to remind or where careful overbooking makes sense. The forecast helps managers decide how much capacity and staffing to plan. Together they support both day-to-day and longer-range scheduling.",
  },
  {
    slug: "financial-news-sentiment",
    title: "Financial News Sentiment Classification",
    question: "Can a model distinguish sentiment in financial news?",
    summary:
      "I fine-tuned BERT and built a Streamlit app for interactive predictions. The model reached 86.35% accuracy and 0.830 macro F1 on 2,388 validation examples.",
    metric: { value: "86.35%", label: "accuracy on 2,388 validation examples" },
    github: "https://github.com/padmasri-srivatsan/financialn_news_sentiment_prediction",
    tags: ["NLP", "BERT", "Streamlit"],
    problem:
      "Financial news language is subtle: a headline can sound neutral yet carry a clear signal. I wanted to see whether a fine-tuned language model could reliably tell positive, negative, and neutral sentiment apart.",
    data: "Labeled financial news text, with 2,388 examples held out for validation.",
    approach: [
      "Fine-tuned a pretrained BERT model for sentiment classification.",
      "Built a Streamlit app where anyone can enter text and see the model’s prediction.",
    ],
    evaluation: [
      "86.35% accuracy on the 2,388 validation examples.",
      "0.830 macro F1, which weights each sentiment class equally, so a model can’t score well by only getting the most common class right.",
    ],
    decision:
      "A classifier like this could help an analyst triage a large volume of news, surfacing negative or positive coverage for a closer human read rather than replacing judgment.",
  },
  {
    slug: "multi-hop-rag",
    title: "Multi-Hop RAG Research Assistant",
    question: "Can a research assistant connect evidence across papers and cite its sources?",
    summary:
      "I combined Chroma retrieval with BM25 and reranking, and verified retrieval across 483 passages from six papers.",
    metric: { value: "483", label: "passages from six papers verified" },
    github: "https://github.com/padmasri-srivatsan/multi_hop_rag",
    tags: ["RAG", "Retrieval", "Reranking"],
    problem:
      "Some research questions can’t be answered from a single passage. The answer depends on linking evidence from more than one paper, and a useful assistant has to show where each piece came from.",
    data: "483 passages drawn from six research papers.",
    approach: [
      "Used Chroma for semantic (meaning-based) retrieval.",
      "Combined it with BM25 keyword search, so exact terms aren’t missed.",
      "Reranked the combined candidates to keep the most relevant passages.",
      "Generated answers grounded in the retrieved passages, with citations back to the sources.",
    ],
    evaluation: [
      "Verified retrieval across all 483 passages from the six papers.",
      "Checked that answers are traceable to cited passages.",
    ],
    decision:
      "Citations let a reader check every claim. That matters when someone will act on a summary, because they can verify it rather than trust it.",
    diagram: [
      "Question",
      "Chroma + BM25 retrieval",
      "Reranking",
      "Evidence from multiple papers",
      "Answer with citations",
    ],
  },
];

export const additional = [
  {
    title: "Telangana Public Distribution Analytics",
    summary:
      "Analyzed 7.5 years of data, used K-means to segment ration shops, and used DBSCAN to flag unusual transaction patterns.",
    github: "https://github.com/padmasri-srivatsan/telangana_govt_ration_distribution_clustering",
  },
  {
    title: "Marketing Campaign Analytics",
    summary:
      "Segmented 56,000 customer records and used SQLite and Streamlit to explore campaign response, spending, and channel performance.",
    github: "https://github.com/padmasri-srivatsan/marketing-campaign-analysis",
  },
  {
    title: "Image Generation with a Diffusion Model",
    summary: "Trained a custom PyTorch U-Net on CIFAR-10 and implemented DDPM and DDIM sampling.",
    github: "https://github.com/padmasri-srivatsan/DDPM-from-Scratch-from-Image-Generation",
  },
  {
    title: "Flight Analytics Dashboard",
    summary:
      "Loaded AeroDataBox API records into SQLite and built a Streamlit dashboard for exploring flight delays, routes, and airport activity.",
    github: "https://github.com/padmasri-srivatsan/flight-analytics",
  },
];

export const about = [
  "Before I moved into data science, I spent several years in HR, first in recruitment and then in HR business partnering and operations. In that work I analyzed attrition and headcount, built workforce reports, and presented findings to leaders who had real decisions to make about retention, structure, and hiring.",
  "That experience taught me that analysis only matters if it helps someone act. Today I bring the same habit to machine learning: I start by clarifying the decision, choose an evaluation that reflects how the model will be used, and explain the results in plain language for the people who need them.",
];

export const experience = [
  {
    role: "HCM Coordinator, HRBP & HR Operations",
    org: "Ameex Technologies (part of Perficient India)",
    period: "January 2022 – September 2025",
    summary:
      "I partnered with leaders on workforce decisions, led HR system rollouts, and improved how HR work got done.",
    highlights: [
      "Analyzed attrition trends to develop targeted retention programs, maintained dashboards on headcount, diversity, and turnover, and presented workforce findings to leaders. Partnered with department heads on organizational design and workforce planning.",
      "Led development, user acceptance testing, and company-wide rollout of HRMS and ATS modules, customizing features to meet organizational needs.",
      "Integrated AI tools into HR workflows, reducing manual documentation effort by 20%. Standardized procedures to improve turnaround for employee requests and strengthen data integrity.",
    ],
    details: [
      "Managed performance appraisal cycles from planning through completion.",
      "Coached managers on giving feedback and on running performance improvement plans.",
      "Designed training programs and evaluated how well they worked.",
      "Oversaw the employee lifecycle, from onboarding through exit.",
      "Handled payroll, compensation, engagement, grievances, and compliance.",
      "Retention programs grounded in attrition analysis helped keep valued people, and standardized procedures made responses to employee requests noticeably faster and more consistent.",
    ],
  },
  {
    role: "Senior HR Recruiter, IT & BFSI",
    org: "Covenant Consultants",
    period: "September 2019 – December 2021",
    summary:
      "I managed high-volume and specialist recruitment for IT and financial services clients.",
    highlights: [
      "Sourced technical talent through LinkedIn Recruiter, GitHub, and specialist portals.",
      "Served as the point of contact for key client accounts.",
    ],
    details: [
      "Used Excel to analyze recruitment data and track pipeline performance.",
      "Consistently exceeded quarterly placement targets.",
      "Maintained low drop-off between offer and joining.",
    ],
  },
];

export const skills = [
  { group: "Modeling", items: ["Classification", "Forecasting", "Uplift modeling", "NLP", "RAG", "Model evaluation"] },
  { group: "Data and analytics", items: ["Python", "SQL", "pandas", "NumPy", "Excel"] },
  { group: "Libraries and tools", items: ["scikit-learn", "LightGBM", "PyTorch", "DuckDB", "SQLite", "Streamlit"] },
];

export const education = [
  { name: "Master Data Science Program", org: "GUVI", detail: "Six-month Certificate of Completion", year: "September 2026" },
  { name: "B.Sc. in Computer Science", org: "Anna Adarsh College for Women", detail: "", year: "2019" },
  { name: "HSC", org: "Anna Adarsh Matriculation Higher Secondary School", detail: "", year: "2016" },
  { name: "SSLC", org: "Anna Adarsh Matriculation Higher Secondary School", detail: "", year: "2014" },
];
