# Padmasri Srivatsan

Create a polished, responsive portfolio website for Padmasri Srivatsan. Use “Data Scientist | Machine Learning & People Analytics” as my professional title.

The audience is recruiters and hiring managers for data science, machine learning, and people analytics roles. Use my projects to show how I frame questions, evaluate models, and communicate findings. Use my HR experience to show how I’ve worked with leaders, used workforce data to inform decisions, and delivered changes across an organization. Write in the first person using clear, natural language.

HOMEPAGE

Lead with my name, title, and this introduction:

“I use data to answer practical questions about who to target in an ad campaign, how to plan appointment capacity, and what’s driving workforce turnover. My background in people analytics shapes how I approach machine learning: I start with the decision someone needs to make, then work out what the data can tell us.”

Add a prominent “Explore Projects” button, a “Download Résumé” button once I provide a public PDF, and visible GitHub and LinkedIn links. Use simple navigation for Projects, Experience, About, and Contact.

FEATURED PROJECTS

Feature the four projects below on the homepage. Give each card a question, a short description, and one prominent metric or measure of scale. Link to a case study that explains the problem, data, approach, evaluation, and how the work could inform a decision. Include the GitHub link on each case study.

1. Advertising Incrementality & Uplift Modeling
   Lead question: Who is more likely to respond because they saw an ad?
   I used DuckDB and LightGBM to analyze 2 million randomized ad records. I benchmarked uplift, propensity, and random targeting at 20% audience reach.
   GitHub: https://github.com/padmasri-srivatsan/ad-incrementality-uplift-modeling

2. Appointment No-Show Prediction & Demand Forecasting
   Lead question: How can a clinic anticipate missed appointments and plan capacity?
   I analyzed 109,593 appointment records. The no-show classifier achieved 0.782 ROC-AUC. I separately compared appointment demand forecasts using rolling validation. Explain what each task contributes to scheduling.
   GitHub: https://github.com/padmasri-srivatsan/medical_appointment_noshow_prediction_and_demand_forecasting

3. Financial News Sentiment Classification
   Lead question: Can a model distinguish sentiment in financial news?
   I fine-tuned BERT and built a Streamlit app for interactive predictions. The model achieved 86.35% accuracy and 0.830 macro F1 on 2,388 validation examples.
   GitHub: https://github.com/padmasri-srivatsan/financialn_news_sentiment_prediction

4. Multi-Hop RAG Research Assistant
   Lead question: Can a research assistant connect evidence across papers and cite its sources?
   I combined Chroma retrieval with BM25 and reranking. I verified retrieval across 483 passages from six papers. Use a simple diagram to show how a question becomes an answer with citations.
   GitHub: https://github.com/padmasri-srivatsan/multi_hop_rag

ADDITIONAL PROJECTS

Show four compact cards with a short description and a GitHub link.

- Telangana Public Distribution Analytics. Analyzed 7.5 years of data, used K-means to segment ration shops, and used DBSCAN to flag unusual transaction patterns.
  https://github.com/padmasri-srivatsan/telangana_govt_ration_distribution_clustering
- Marketing Campaign Analytics. Segmented 56,000 customer records and used SQLite and Streamlit to explore campaign response, spending, and channel performance.
  https://github.com/padmasri-srivatsan/marketing-campaign-analysis
- Image Generation with a Diffusion Model. Trained a custom PyTorch U-Net on CIFAR-10 and implemented DDPM and DDIM sampling.
  https://github.com/padmasri-srivatsan/DDPM-from-Scratch-from-Image-Generation
- Flight Analytics Dashboard. Loaded AeroDataBox API records into SQLite and built a Streamlit dashboard for exploring flight delays, routes, and airport activity.
  https://github.com/padmasri-srivatsan/flight-analytics

ABOUT AND EXPERIENCE

Write a short About section that connects my work in workforce analytics and stakeholder consulting to my current data science projects. Follow it with a two-role timeline. Give each role a short summary and let visitors expand it for more detail.

HCM Coordinator, HRBP & HR Operations
Ameex Technologies (part of Perficient India) | January 2022 – September 2025

Lead with three contributions:
- Analyzed attrition trends to develop targeted retention programs, maintained dashboards on headcount, diversity, and turnover, and presented workforce findings to leaders. Partnered with department heads on organizational design and workforce planning.
- Led development, user acceptance testing, and company-wide rollout of HRMS and ATS modules. Customized features to meet organizational needs.
- Integrated AI tools into HR workflows, reducing manual documentation effort by 20%. Standardized procedures to improve turnaround for employee requests and strengthen data integrity.

Use the expanded section to cover the breadth of the role: managing performance appraisal cycles, coaching managers on feedback and performance improvement plans, designing and evaluating training, overseeing the employee lifecycle, and handling payroll, compensation, engagement, grievances, and compliance. Describe retention and turnaround improvements qualitatively.

Senior HR Recruiter, IT & BFSI
Covenant Consultants | September 2019 – December 2021

Summarize how I managed high-volume and specialist recruitment for IT and financial services clients, sourced technical talent through LinkedIn Recruiter, GitHub, and specialist portals, and served as the point of contact for key accounts. Mention that I used Excel to analyze recruitment data, consistently exceeded quarterly placement targets, and maintained low drop-off between offer and joining.

SKILLS AND EDUCATION

Organize skills into three compact groups:
- Modeling: classification, forecasting, uplift modeling, NLP, RAG, and model evaluation.
- Data and analytics: Python, SQL, pandas, NumPy, and Excel.
- Libraries and tools: scikit-learn, LightGBM, PyTorch, DuckDB, SQLite, and Streamlit.

Include the GUVI Master Data Science Program, six-month Certificate of Completion, September 2026, and my B.Sc. in Computer Science from Anna Adarsh College for Women, 2019. SSLC and HSC from Anna adarsh mat.hr.sec.school in 2014 and 2016 

DESIGN AND CONTENT

Use a warm off-white background, deep navy text, and teal accents. Give the project questions and results strong visual hierarchy. Use one authentic screenshot, chart, or sample output per case study where I can provide it. Keep the site easy to scan on mobile, with readable type, accessible contrast, visible keyboard focus, and subtle motion.

Use the supplied facts for all claims and preserve the context of each metric. Keep employer dashboards, employee records, and client details private. Add live demos only when I provide working links. Make project copy, images, links, and the résumé PDF easy to update.

CONTACT

GitHub: https://github.com/padmasri-srivatsan
LinkedIn: https://www.linkedin.com/in/padmasri-srivatsan
Email: padmasrisrivatsan@gmail.com

Show email, GitHub, and LinkedIn in the contact section. Use a public résumé PDF with my phone number removed.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://padmasri-srivatsan.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a44aafd7-9ce0-5fa7-b35a-e62670b78d2e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
