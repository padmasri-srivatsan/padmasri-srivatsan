// Edit this file to update site copy, links, images and the résumé.
// Store the résumé PDF in public/resources. Set resumeUrl to null to hide the download links.
import portfolioLogo from "@/assets/portfolio-logo-complete.png.asset.json";

export const profile = {
  name: "Padmasri Srivatsan",
  logo: { src: portfolioLogo.url, alt: "PS portfolio logo" },
  title: "Data Scientist | Machine Learning & People Analytics",
  intro:
    "A model can be right on average and still get the cases you care about wrong. That’s the part of data science I like digging into.\n\nI start with the decision someone needs to make and work backward to a question I can test. When I build a model, I look at where it gets things wrong and whether those mistakes would change what we do next. My years in People analytics taught me to ask who gets lost in the average. I bring that instinct to the models I build, and I explain what I find in plain English so people know when they can rely on the results.",
  email: "padmasrisrivatsan@gmail.com",
  github: "https://github.com/padmasri-srivatsan",
  linkedin: "https://www.linkedin.com/in/padmasri-srivatsan",
  resumeUrl: "/resources/Padmasri_Srivatsan_Data_Scientist_Resume.pdf" as string | null,
};

export type CaseStudy = {
  slug: string;
  title: string;
  question: string;
  summary: string;
  metric: { kind: "Result" | "Scale"; value: string; label: string };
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
  // "What I found": only results documented in the linked repository
  findings?: {
    points: string[];
    table?: { caption: string; headers: string[]; rows: string[][] };
    example?: { question: string; note: string };
  };
  limitation?: string;
};

export const featured: CaseStudy[] = [
  {
    slug: "ad-incrementality-uplift",
    title: "Advertising Incrementality & Uplift Modeling",
    question: "Who is more likely to respond because they saw an ad?",
    summary:
      "I analyzed 2 million randomized ad records with DuckDB and LightGBM, then compared uplift, propensity, and random targeting at the same 20% audience reach.",
    metric: { kind: "Scale", value: "2M", label: "randomized ad records analyzed" },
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
      "With a 20% reach cap, the holdout didn’t give enough evidence to replace propensity targeting with uplift targeting. My recommendation was to keep the propensity policy and, if the choice matters, run a prospective pilot at equal reach with a randomized no-ad holdout.",
    findings: {
      points: [
        "Ads had a measurable effect: conversion was 0.304% for users assigned ads versus 0.197% in control, a +0.107 percentage point difference (95% CI +0.084 to +0.130).",
        "Both models clearly beat random targeting. Uplift beat random by 7.32 incremental conversions per 10,000 users (paired 95% CI +4.42 to +9.96).",
        "Uplift did not beat propensity: the difference was −0.95 (paired 95% CI −3.08 to +1.42), so the two can’t be separated on this holdout.",
      ],
      table: {
        caption: "Estimated incremental conversions per 10,000 eligible users at 20% reach, on 398,713 held-out records",
        headers: ["Targeting policy", "Incremental conversions"],
        rows: [["Conversion propensity", "10.43"], ["Uplift", "9.48"], ["Random selection", "2.17"]],
      },
    },
    limitation:
      "Campaign identifiers and assignment probabilities weren’t available, so uncertainty is estimated per row rather than per campaign, and the results may not carry over across advertisers or time periods.",
  },
  {
    slug: "appointment-noshow-forecasting",
    title: "Appointment No-Show Prediction & Demand Forecasting",
    question: "How can a clinic anticipate missed appointments and plan capacity?",
    summary:
      "I built a no-show classifier on 109,593 appointment records and, as a separate task, compared daily demand forecasts using rolling validation.",
    metric: { kind: "Result", value: "0.782", label: "ROC-AUC for no-show prediction" },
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
      "Forecasting was evaluated separately. I compared 14 forecasting candidates using rolling validation, so each forecast is tested only on dates after the data it learned from, as it would be used in practice.",
    ],
    decision:
      "The classifier helps staff decide who to remind or where careful overbooking makes sense. The forecast helps managers decide how much capacity and staffing to plan. Together they support both day-to-day and longer-range scheduling.",
    findings: {
      points: [
        "No-show classification: 0.782 ROC-AUC on a 20% held-out set, with 70.1% accuracy and 0.637 no-show F1. About 31.8% of appointments in the data were no-shows.",
        "Demand forecasting: the original forecaster reached test R² 0.650, but it relied on same-day weather and its percentage error (MAPE) was very high, partly because small-demand days inflate percentage errors.",
        "When I removed same-day weather and reran the comparison with rolling validation, no candidate met both the R² and error goals, so I reported the forecast as exploratory rather than ready to use.",
      ],
    },
    limitation:
      "The classifier was tested on a random split, not on future dates or separate patients, and no reduction in no-shows or staffing savings has been measured.",
  },
  {
    slug: "financial-news-sentiment",
    title: "Financial News Sentiment Classification",
    question: "Can a model distinguish sentiment in financial news?",
    summary:
      "I compared a simple RNN, an LSTM, and fine-tuned BERT, then built a Streamlit app for interactive predictions with the best model.",
    metric: { kind: "Result", value: "86.35%", label: "accuracy on 2,388 validation examples" },
    github: "https://github.com/padmasri-srivatsan/financialn_news_sentiment_prediction",
    tags: ["NLP", "BERT", "Streamlit"],
    problem:
      "Financial news language is subtle: a headline can sound neutral yet carry a clear signal. I wanted to see whether a fine-tuned language model could reliably tell positive, negative, and neutral sentiment apart.",
    data: "Labeled financial news text, with 2,388 examples held out for validation.",
    approach: [
      "Trained a simple RNN and an LSTM as baselines.",
      "Fine-tuned a pretrained BERT model for sentiment classification.",
      "Built a Streamlit app where anyone can enter text and see the model’s prediction.",
    ],
    evaluation: [
      "86.35% accuracy on the 2,388 validation examples.",
      "0.830 macro F1, which weights each sentiment class equally, so a model can’t score well by only getting the most common class right.",
    ],
    decision:
      "A classifier like this could help an analyst triage a large volume of news, surfacing negative or positive coverage for a closer human read rather than replacing judgment.",
    findings: {
      points: [
        "BERT was selected on internal development macro F1 before final validation, then clearly outperformed both baselines on the 2,388 validation examples.",
      ],
      table: {
        caption: "Results on the 2,388-example official validation set",
        headers: ["Model", "Accuracy", "Macro F1"],
        rows: [["Simple RNN", "76.26%", "0.673"], ["LSTM", "77.05%", "0.682"], ["BERT", "86.35%", "0.830"]],
      },
    },
    limitation:
      "The data is financial tweets, so performance on longer articles needs separate testing. Model probabilities aren’t calibrated, and sentiment doesn’t predict stock-price direction.",
  },
  {
    slug: "multi-hop-rag",
    title: "Multi-Hop RAG Research Assistant",
    question: "Can a research assistant connect evidence across papers and cite its sources?",
    summary:
      "I combined Chroma retrieval with BM25 keyword search and reranking, and ran the full retrieval pipeline over 483 passages across six papers.",
    metric: { kind: "Scale", value: "483", label: "passages across six papers" },
    github: "https://github.com/padmasri-srivatsan/multi_hop_rag",
    tags: ["RAG", "Retrieval", "Reranking"],
    problem:
      "Some research questions can’t be answered from a single passage. The answer depends on linking evidence from more than one paper, and a useful assistant has to show where each piece came from.",
    data: "483 passages across six research papers, parsed from the original PDFs.",
    approach: [
      "Used Chroma for semantic (meaning-based) retrieval.",
      "Combined it with BM25 keyword search, so exact terms aren’t missed.",
      "Reranked the combined candidates to keep the most relevant passages.",
      "Broke questions into sub-questions, so evidence from one search can guide the next.",
      "Designed answers to be grounded in the retrieved passages, with citations back to the sources.",
    ],
    evaluation: [
      "Confirmed that PDF parsing, embeddings, Chroma retrieval, BM25, and reranking ran end to end on the 483 passages across six papers.",
      "Set up evaluation against human-verified gold questions, with per-hop retrieval recall and answer faithfulness checks.",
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
    findings: {
      points: [
        "The retrieval pipeline ran successfully on the full six-paper corpus, from PDF parsing through reranking.",
      ],
      example: {
        question: "How does Self-RAG change retrieval and generation compared with the original RAG approach?",
        note: "This is a real example question from the project. A recorded answer with citations isn’t published yet, so I’m not showing one here.",
      },
    },
    limitation:
      "Answer generation needs a local language model, and evaluation waits on a reviewed set of gold questions, so answer quality hasn’t been measured yet.",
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

export const peopleAnalytics = {
  heading: "From people analytics to machine learning",
  body: "At Ameex Technologies, I used workforce data on attrition and headcount to inform retention programs and workforce planning with department heads. I also integrated AI tools into HR workflows, which reduced manual documentation effort by 20%.",
};

export const about = [
  "Before I moved into data science, I spent several years in HR, first in recruitment and then in HR business partnering and operations. In that work I analyzed attrition and headcount, built workforce reports, and presented findings to leaders who had real decisions to make about retention, structure, and hiring.",
  "That experience taught me that analysis only matters if it helps someone act. Today I bring the same habit to machine learning: I start by clarifying the decision, choose an evaluation that reflects how the model will be used, and explain the results in plain language for the people who need them.",
  "Working with stakeholders also shapes how I communicate. I lead with the answer and what it means for the decision, show the evidence behind it, and say clearly what the analysis can’t yet tell us.",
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
