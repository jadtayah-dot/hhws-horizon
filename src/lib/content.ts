/**
 * Single source of truth for all site copy.
 * Transcribed verbatim from HHWS_Concept_Note_Website_Brief.md.
 * Bracketed [placeholders] and "to be confirmed" notes are intentional — do not fabricate.
 */

export const SITE = {
  series: "Horizon Hub Workshop Series (HHWS)",
  university: "Hamad Bin Khalifa University (HBKU)",
  title:
    "From Evidence to Action: Data Storytelling for Inclusive and Sustainable Education Policy in Qatar",
  tagline:
    "A two-day interdisciplinary workshop turning education data into evidence that decision-makers can act on.",
  primaryCta: { label: "Nominate a speaker", target: "nominate" },
} as const;

/** §1 — Key facts strip */
export const KEY_FACTS = [
  { label: "Format", value: "Two-day workshop" },
  { label: "Dates", value: "17–18 January 2027", note: "Sunday–Monday" },
  {
    label: "Venue",
    value: "Hamad Bin Khalifa University, Education City, Doha",
    note: "HBKU / Qatar Foundation premises",
  },
  {
    label: "Lead Principal Investigator",
    value: "Dr. Evren Tok",
    note: "College of Public Policy, HBKU",
  },
  {
    label: "Convened by",
    value: "Four HBKU colleges",
    note: "College of Public Policy, College of Islamic Studies, College of Law, and College of Science & Engineering",
  },
  { label: "Flagship alignment", value: "Global Transformation: Future of Governance" },
] as const;

/** §2 — Overview */
export const OVERVIEW = {
  paragraphs: [
    "Inclusive and sustainable education is a national priority for the State of Qatar, backed by strong legal and policy foundations. Yet a persistent gap remains between policy intent and implementation — driven in part by uneven data literacy, fragmented monitoring and evaluation, and reporting formats that do not make evidence usable for the people who make decisions.",
    "This two-day workshop brings together HBKU researchers from public policy, Islamic studies, law, and engineering, alongside Qatar's education and climate institutions and leading international experts, to tackle a concrete governance challenge: how Qatar translates its inclusive and sustainable education commitments into evidence that decision-makers can interpret, communicate, and act on.",
    "The workshop treats data storytelling (DST) — the practice of translating complex indicators into clear, credible, human-centred narratives — together with emerging AI tools as practical instruments of governance, not just communication techniques. Over two days, participants move from international best practice, to Qatar-specific needs, to the co-design of a shared framework that organizations across the country can use.",
  ],
  pull: "how Qatar translates its inclusive and sustainable education commitments into evidence that decision-makers can interpret, communicate, and act on.",
} as const;

/** §3.1 — Concept & Rationale */
export const RATIONALE = {
  paragraphs: [
    "Qatar reports against ambitious education and sustainability commitments — national development strategies, SDG and Voluntary National Review (VNR) frameworks, and sector plans for inclusive and green education. The data exists. What is often missing is the connective tissue: the ability to turn that data into narratives that are accurate, ethically framed, and genuinely useful to policymakers, school leaders, and the public.",
    "This workshop is built on a simple premise: evidence only changes outcomes when people can understand and act on it. Data storytelling and AI-enabled tools, applied responsibly, can close the distance between a dataset and a decision. Doing this well for inclusive and sustainable education requires more than one discipline — it needs governance and policy expertise, a grounding in rights and ethics, legal clarity, and the data, visualization, and engineering capability to build usable tools. That is why this is a deliberately interdisciplinary convening.",
  ],
  premise: "evidence only changes outcomes when people can understand and act on it.",
} as const;

/** §3.2 — Themes */
export const THEMES = [
  {
    title: "Data storytelling as an instrument of governance",
    body: "How narrative and visualization make evidence usable for policy development, communication, and reporting.",
  },
  {
    title: "Inclusive education: the right, the data, and the reporting gap",
    body: "Measuring and communicating access, participation, and outcomes for all learners, including students with disabilities and marginalized groups.",
  },
  {
    title: "Sustainable and green education",
    body: "Integrating climate and sustainability into education policy and curriculum, and reporting credibly against environmental commitments.",
  },
  {
    title: "The legal and ethical architecture",
    body: "The right to inclusive education, Qatar's environmental obligations, data ethics, and values-based narrative framing.",
  },
  {
    title: "Data systems, visualization, and AI-enabled tools",
    body: "The technical foundations of trustworthy DST, including the role and limits of AI-assisted guidance tools.",
  },
  {
    title: "From evidence to action",
    body: "Monitoring and evaluation, the SDG/VNR reporting frame, and the pathway from data to decisions.",
  },
] as const;

/** §3.3 — Objectives */
export const OBJECTIVES = [
  {
    title: "Build a shared interdisciplinary language",
    body: "Build a shared, interdisciplinary language for evidence-based education governance by convening four HBKU entities: public policy (governance, policy reporting, and DST), Islamic studies (values-based and ethically grounded narrative framing, including Islamic perspectives on environmental responsibility), law (the legal architecture of the right to inclusive education and Qatar's environmental obligations), and engineering (data systems, visualization, and AI-enabled tools).",
  },
  {
    title: "Establish international and regional best practice",
    body: "Establish international and regional best practice in data storytelling for inclusive and sustainable education policy development and reporting, drawing on UN SDG and Voluntary National Review reporting frameworks and on leading academic and practitioner expertise.",
  },
  {
    title: "Surface Qatar-specific needs and gaps",
    body: "Surface Qatar-specific needs and gaps in data literacy, monitoring and evaluation, and reporting through structured dialogue with governmental entities and national enterprises, including the Ministry of Environment and Climate Change (MECC), Earthna, and education authorities.",
  },
  {
    title: "Co-develop a practical DST framework",
    body: "Co-develop the direction of a practical DST framework and toolkit for inclusive and green education reporting, including the role of AI-enabled guidance tools and identified pilot pathways.",
  },
  {
    title: "Generate durable outcomes",
    body: "Generate durable outcomes — an interdisciplinary community of practice, an actionable governance roadmap, and new research partnerships and joint funding proposals that strengthen national research capacity and Qatar's global research network.",
  },
] as const;

/** §3.4 — Expected Outcomes */
export const OUTCOMES = [
  "A workshop synthesis and roadmap for strengthening evidence-based inclusive and sustainable education governance in Qatar.",
  "An established interdisciplinary community of practice spanning four HBKU entities and national and international partners.",
  "Defined design principles and a clear direction for a DST toolkit and an AI-enabled guidance tool, with identified pilot pathways.",
  "New or strengthened research collaborations and at least one concrete joint funding proposal (national or international).",
  "Deepened engagement between HBKU and Qatar's governmental entities and national enterprises on education and sustainability reporting.",
  "Increased visibility of HBKU research and a contribution to Qatar's standing in education governance and data-driven policy.",
] as const;

/** §3.5 — Flagship Alignment */
export const FLAGSHIP = {
  area: "Global Transformation: Future of Governance",
  body: 'This workshop is submitted under the HBKU flagship research area "Global Transformation: Future of Governance." It advances that agenda by treating data storytelling and AI as instruments of modern, evidence-based governance — strengthening how a state interprets, communicates, and acts on its commitments to inclusive and sustainable education.',
} as const;

/** §4.1 — Organizing Team */
export const ORGANIZERS = [
  {
    name: "Dr. Evren Tok",
    role: "Lead Principal Investigator / Workshop Chair",
    college: "College of Public Policy, HBKU",
    image: "https://www.hbku.edu.qa/sites/default/files/staff/dr_etok_0_copy_1_0.jpg",
    bio: "Dr. M. Evren Tok is Associate Dean for Community Engagement and Associate Professor at the College of Public Policy, HBKU. He is also the regional coordinator for the Executive Master's Program (Development Policies and Practices) jointly offered by the Graduate Institute of Geneva and Hamad Bin Khalifa University. He co-edited Policy-Making in a Transformative State: The Case of Qatar (Palgrave Macmillan, 2016) and has published Global Governance and Muslim Organizations and Innovating South-South Cooperation. He is the director of a QNRF-funded cluster (2021–2026) entitled “SDG Education and Global Citizenship in Qatar” and founded the Maker Majlis: Islam in a Global World initiative. He holds a collaborative PhD in Public Policy and Political Economy from Carleton University, with research interests in sustainability, education for sustainable development, and policy analysis.",
  },
  {
    name: "Dr. Dalal Aassouli",
    role: "Co-organizer",
    college: "College of Islamic Studies, HBKU",
    image: "https://www.hbku.edu.qa/sites/default/files/staff/Resize%20image%20project%20%281%29.jpeg",
    bio: "Dr. Dalal Aassouli is a distinguished academic and development finance leader with extensive international experience across Europe, Southeast Asia, the Middle East, and North Africa. She is Assistant Professor of Islamic Finance and serves in an associate dean capacity at the College of Islamic Studies. Her work focuses on innovative solutions in SME finance, humanitarian finance, sustainable food systems, Islamic and sustainable finance, and digital transformation, including the use of emerging technologies such as blockchain and artificial intelligence. She previously worked at the International Islamic Liquidity Management Corporation (IILM) in Malaysia and was a visiting academic at the Durham Centre for Islamic Economics and Finance. She holds master's degrees from NEOMA Business School and Paris Dauphine University and a PhD from ENS de Lyon, France.",
  },
  {
    name: "Dr. Damilola S. Olawuyi",
    role: "Co-organizer",
    college: "College of Law, HBKU",
    image: "https://www.hbku.edu.qa/sites/default/files/staff/3-_damilola_s._olawuyi_1.jpg",
    bio: "Professor Damilola S. Olawuyi, SAN, FCIArb, is a Professor and Associate Dean for Research, and UNESCO Chairholder on Environmental Law and Sustainable Development at the College of Law. He is also Chancellor's Fellow and Director of the Institute for Oil, Gas, Energy, Environment and Sustainable Development (OGEES Institute) at Afe Babalola University, Nigeria, and has practiced and taught law in Europe, North America, Asia, Africa, and the Middle East. He holds a DPhil in energy and environmental law from the University of Oxford, an LLM from Harvard University, and another LLM from the University of Calgary. His book Environmental Law in Arab States (Oxford University Press, 2022) received the 2023 ASIL Certificate of Merit, and he received the H.E. Judge Weeramantry International Justice Award in 2024.",
  },
  {
    name: "Dr. Kamilla Swart-Arries",
    role: "Co-organizer",
    college: "College of Science and Engineering, HBKU",
    image: "https://www.hbku.edu.qa/sites/default/files/staff/kamilla_swart-arries_1.jpg",
    bio: "Dr. Kamilla Swart-Arries is Associate Professor and Director of the Master's in Sport and Entertainment Management program — a joint degree with the University of South Carolina — with around 30 years of experience in sport, tourism, and event management spanning academia and the private sector. She was instrumental in driving the 2010 FIFA World Cup research agenda and has led major research projects at the 2008, 2012, and 2016 Olympic Games and the 2010 and 2014 FIFA World Cups. She worked closely with Qatar Foundation's 2022 FIFA World Cup master program and the Supreme Committee for Delivery and Legacy, and served as Co-Chair of the World Association of Sport Management Conference Qatar 2023. She holds an EdD in sport tourism from Illinois State University.",
  },
  {
    name: "Dr. Fella Lahmar",
    role: "Co-organizer",
    college: "College of Islamic Studies, HBKU",
    image: "https://www.hbku.edu.qa/sites/default/files/staff/dr._fella_lahmar_0.jpg",
    bio: "Dr. Fella Lahmar is an Assistant Professor of Education at the College of Islamic Studies and a Senior Fellow of the Higher Education Academy, UK, with expertise in comparative education, Islamic education, decolonial methodologies, and identity formation. She also serves as Director of Graduate Programmes in Comparative and Islamic Education at HBKU. She holds a PhD in Education and an MA in Educational Research Methods from the University of Nottingham, an MA in Islamic Studies from Loughborough University, and a BA in Quran and Sunnah Sciences from Emir Abdelkader Islamic University, Algeria. She has held academic and research positions at The Open University, the University of Nottingham, and the University of Bolton.",
  },
] as const;

/** Convening colleges — logo strip (white logos for the dark Organizers panel). */
export const COLLEGES = [
  {
    name: "College of Public Policy",
    logo: "https://www.hbku.edu.qa/sites/default/files/2025-05/cpp%20white%20logo.svg",
    type: "svg",
  },
  {
    name: "College of Islamic Studies",
    logo: "https://www.hbku.edu.qa/sites/default/files/2025-01/cis_white-en.svg",
    type: "svg",
  },
  {
    name: "College of Law",
    logo: "https://www.hbku.edu.qa/sites/default/files/2025-04/cl%20white%20logo.svg",
    type: "svg",
  },
  {
    name: "College of Science & Engineering",
    logo: "https://www.hbku.edu.qa/sites/default/files/2025-04/cx9a6319.jpg",
    type: "image",
  },
] as const;

/** §4.2 — Supporting Partners */
export const PARTNERS = [
  {
    name: "Ministry of Environment and Climate Change (MECC)",
    body: "Climate policy, environmental education, and national reporting.",
    logo: "/logos/mecc.svg",
  },
  {
    name: "Earthna Center for a Sustainable Future (Qatar Foundation)",
    body: "Sustainability and green education.",
    logo: "https://www.earthna.qa/themes/ecova/earthna-logo.png",
  },
] as const;

/** §4.3 — Engaged National Stakeholders */
export const STAKEHOLDERS = {
  body: "The workshop also convenes national education and knowledge institutions, including the Ministry of Education and Higher Education (MOEHE) and WISE (Qatar Foundation), alongside school leaders and monitoring, evaluation, and communications professionals.",
  named: ["Ministry of Education and Higher Education (MOEHE)", "WISE (Qatar Foundation)"],
} as const;

/** §5 — Agenda placeholder */
export const AGENDA_PLACEHOLDER = {
  headline: "The detailed two-day agenda is being finalized and will be published here shortly.",
  body: "The workshop runs across two days (17–18 January 2027), moving from international best practice and the Qatar landscape on Day 1 to co-design working sessions and an outcomes roadmap on Day 2.",
} as const;

/** §6 — Speakers placeholder */
export const SPEAKERS_PLACEHOLDER = {
  headline: "Confirmed speakers will be announced here.",
  body: "The programme brings together international experts and Qatar-based leaders across education, governance, law, sustainability, and data. Know someone who should be on this stage? Use the nomination form.",
} as const;

/** §7 — Horizon 2025 (previous event). Bracketed placeholders preserved verbatim. */
export const HORIZON_2025 = {
  positioning:
    "The 2027 workshop is a distinct new topic, not a repeat of the 2025 event. Horizon 2025 is presented as background and proof of delivery — not as a recurring series instalment.",
  previousTitle:
    "The Role of Data Storytelling and Generative AI in Progressive Education",
  summary: [
    "In February 2026, the team behind this workshop convened the Horizon Hub workshop “The Role of Data Storytelling and Generative AI in Progressive Education” over two days (8–9 February) at Minaretein, Education City. Organized by the College of Public Policy at Hamad Bin Khalifa University, it brought together more than 40 speakers — HBKU researchers from public policy, computing (QCRI), humanities, and law, alongside educators and partners from WISE, the Ministry of Education and Higher Education, Qatar Foundation, and leading universities across the Gulf, Europe, North America, and Asia — to explore how data storytelling and generative AI can strengthen teaching, learning, and education practice.",
    "Across ten panels, keynotes, masterclasses, and hands-on sessions, the event moved beyond the hype around AI to confront the practical conditions for responsible adoption. Discussions ranged from rethinking assessment when AI can draft, solve, and tutor; to scaling EdTech responsibly in Qatar; to protecting student voice and agency in increasingly data-rich classrooms; to the implications of AI for labour markets, accreditation, and the future of credentials. Three parallel competitions — an EdTech hackathon, a data-storytelling challenge, and the TradeLab legal clinic — translated those conversations into applied, student-led work, and a closing high-level policy roundtable distilled the proceedings into concrete pathways forward.",
    "Key takeaways included the recognition that the hardest challenges in AI-enabled education are matters of governance rather than technology; that data storytelling is most powerful when it opens dialogue and shares power with learners rather than reducing them to data points; and that moving from isolated pilots to inclusive, scalable systems depends on shared standards for data governance, privacy, and equity.",
    "This 2027 workshop builds on that foundation, shifting focus from progressive education practice to the governance of inclusive and sustainable education, and broadening the organizing team across public policy, Islamic studies, law, and engineering.",
  ],
  previousFacts: [
    { label: "Dates", value: "8–9 February 2026 (two days)" },
    { label: "Venue", value: "Minaretein, Education City" },
    { label: "Organized by", value: "College of Public Policy, HBKU" },
    { label: "Scale", value: "40+ speakers · 10 panels, keynotes & masterclasses" },
    {
      label: "Competitions",
      value: "EdTech hackathon · Data-storytelling challenge · TradeLab legal clinic",
    },
  ],
  // Featured recap video. Drop the file at public/videos/horizon-2025.mp4
  // (optional poster image too). If the file is absent the block hides itself.
  video: {
    src: "/videos/horizon-2025.mp4",
    poster: "",
    caption: "Workshop recap · Horizon Hub Workshop Series",
  },
} as const;

/** §8 — Nomination form */
export const NOMINATE = {
  intro:
    "We are building an interdisciplinary programme and welcome nominations of speakers, panellists, and facilitators. Please tell us who you have in mind and why they fit. The organizing team reviews all nominations.",
  success: "Thank you — your nomination has been received.",
  themeOptions: [
    "Data storytelling as an instrument of governance",
    "Inclusive education: the right, the data, and the reporting gap",
    "Sustainable and green education",
    "The legal and ethical architecture",
    "Data systems, visualization, and AI-enabled tools",
    "From evidence to action",
  ],
  locationOptions: ["Qatar-based", "International"],
  sessionTypes: ["Panel", "Workshop", "Training", "Keynote"],
  sessionIntro:
    "Have an idea for the programme itself? Suggest a session — a panel, workshop, training, or keynote — and tell us what it would cover.",
  email: "flagship_horizon@hbku.edu.qa",
} as const;

/** §9 — Practical Information */
export const PRACTICAL = [
  { label: "Dates", value: "17–18 January 2027 (Sunday–Monday)" },
  { label: "Format", value: "Two-day in-person workshop" },
  {
    label: "Venue",
    value:
      "Hamad Bin Khalifa University, Education City, Doha. The specific room will be confirmed; only HBKU / Qatar Foundation venues will be used.",
  },
  {
    label: "Host",
    value:
      "Hamad Bin Khalifa University, under the Horizon Hub Workshop Series (HHWS).",
  },
  {
    label: "Contact",
    value: "flagship_horizon@hbku.edu.qa",
    email: true,
  },
] as const;
