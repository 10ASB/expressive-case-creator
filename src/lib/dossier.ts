export const dossier = {
  title: 'Artificial Intelligence & Machine Learning student · 5th semester',
  location: 'Mysuru, Karnataka, India',
  summary: 'Artificial Intelligence and Machine Learning student at MUSE, University of Mysore, currently in his 5th semester, with hands-on experience in software development, AI and IoT projects. A tech enthusiast who loves exploring new ideas and a wide range of interests. Passionate about Python, problem-solving, and building practical applications.',
  personal: {
    favouriteFoods: ['Pizza', 'Paneer biryani', 'Ice cream'],
    favouriteSubject: 'Maths',
    lunchToday: 'Not supplied; favourite foods do not establish what he ate today.',
    loverBoyReply: 'Why don’t you go on a date to know him better? 😉',
    weaknessReplies: [
      'He never lets his enemies know his weaknesses. 😉',
      'Classified. Even S.H.I.E.L.D. couldn’t get that file. 😏',
      'Nice try — that information is locked inside the arc reactor. 🔒',
      'I ran a full scan. The report came back: no weaknesses found. 🤖',
      'That file is encrypted, and I may have swallowed the key. 😉',
      'Weaknesses? His suit has none, and neither does he. 😄',
    ],
  },
  education: [
    {year:'2024 — 2028', name:'Mysore University School of Engineering (MUSE), University of Mysore', degree:'B.E. Artificial Intelligence & Machine Learning · currently 5th semester'},
    {year:'2024',name:'Sharada Vidya Mandir PU College',degree:'Pre-University Course'},
    {year:'2022',name:'DAV Public School',degree:'Secondary School Leaving Certificate'},
  ],
  experience: {role:'Internship-I (21INT58)', company:'Bluemind Solutions Pvt. Ltd.', period:'4-week offline internship', location:'Mysuru, Karnataka', status:'Completed', description:'A 4-week offline internship (Internship-I, 21INT58), gaining practical industry exposure and hands-on learning during the internship.'},
  availability: 'His first internship (Bluemind Solutions, Mysuru) is complete, and he is now available for his next internship opportunity.',
  extracurriculars: {
    workshops: ['AWS', 'LinkedIn', 'Be10X'],
    club: "Member of his college's Synapses Tech Club.",
    hackathons: 'Attended multiple hackathons.',
    sports: ['Badminton', 'Cricket', 'Basketball', 'Swimming', 'Hiking/Trekking'],
    pursuits: ['Fitness', 'Composing music', 'Gaming (COD, Garena, and many more)', 'Artist — multiple creative artworks made at home'],
    movies: 'Loves watching movies, especially Marvel films.',
    creative: ['Photography', 'Video editing', 'Singing'],
    singing: 'Junior-level singer in Sangeetha (music).',
    creativeNote: 'He is into photography and video editing; visitors can see his work on Instagram.',
    currentBuild: 'Currently building a voice-to-text application that supports 60+ languages (in progress; no public link yet).',
    details: 'These are additional details shared by Akshay, not entries from the résumé PDF. He has attended other workshops beyond those listed, and more details will be added later. Only mention missing specifics (certificates, wins, roles, awards) if a visitor asks about them directly.',
  },
  achievements: [
    {
      title: 'AI Tools & Claude Workshop',
      issuer: 'BE10X',
      recipient: 'Akshay S Bharadwaj',
      issued: '25 October 2026',
      issuedIso: '2026-10-25',
      note: 'Certificate of successful completion.',
      skills: [
        'Create presentations using AI in under 5 minutes',
        'Analyse data using AI in under 30 minutes',
        'Code and debug using AI in under 10 minutes',
      ],
    },
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      recipient: 'Akshay S Bharadwaj',
      issued: '2 January 2026',
      issuedIso: '2026-01-02',
      note: 'Verified IBM SkillsBuild credential.',
      skills: ['Artificial intelligence fundamentals'],
      verifyUrl: 'https://www.credly.com/badges/d22fdd6f-e46f-4f10-a99e-0adc5b61f5ef',
    },
    {
      title: 'SkillsBuild - Customer Engagement: Communication and Personality Dynamics',
      issuer: 'IBM SkillsBuild',
      recipient: 'Akshay S Bharadwaj',
      issued: '2 January 2026',
      issuedIso: '2026-01-02',
      note: 'Verified IBM SkillsBuild credential.',
      skills: ['Communication', 'Personality dynamics', 'Customer engagement'],
      verifyUrl: 'https://www.credly.com/badges/7379ecf4-57c7-4e23-bab5-532addb8f353',
    },
  ],
  events: [
    {
      title: 'Sales Connect on Tour — Mysore',
      status: 'Participated',
      association: 'Organized by LinkedIn',
    },
  ],
}
export type SkillLevel = 'Used in project' | 'Practiced' | 'Learning'
export type Skill = { name: string; level: SkillLevel; evidence: string; slug?: string }
/** Every skill names its evidence. Levels are honest labels, never percentages or ratings. */
export const skills: Skill[] = [
  {name:'Python',level:'Used in project',evidence:'Python AI Chatbot',slug:'ai-chat-bot'},
  {name:'Tkinter',level:'Used in project',evidence:'Python AI Chatbot',slug:'ai-chat-bot'},
  {name:'C',level:'Used in project',evidence:'Systems & Algorithmic Foundations',slug:'systems-foundations'},
  {name:'HTML, CSS & JavaScript',level:'Used in project',evidence:'Mysore City Bus Information System (frontend prototype)',slug:'mysore-city-bus'},
  {name:'ResNet18 image classification',level:'Used in project',evidence:'Delivery Defect Detection Capstone',slug:'defect-detection-capstone'},
  {name:'Git & GitHub',level:'Used in project',evidence:'Public repositories on his GitHub profile'},
  {name:'XGBoost',level:'Practiced',evidence:'Boosting & Hyperparameter Tuning Lab',slug:'boosting-hyperparameter-tuning'},
  {name:'Optuna',level:'Practiced',evidence:'Boosting & Hyperparameter Tuning Lab',slug:'boosting-hyperparameter-tuning'},
  {name:'Jupyter Notebook',level:'Practiced',evidence:'Boosting & Hyperparameter Tuning Lab',slug:'boosting-hyperparameter-tuning'},
  {name:'scikit-learn (K-Means, PCA, t-SNE)',level:'Practiced',evidence:'Unsupervised Learning & Dimensionality Reduction lab',slug:'unsupervised-learning-dimensionality-reduction'},
  {name:'FastAPI',level:'Practiced',evidence:'Mini-Project 1: Delivery Delay Prediction (in progress)',slug:'delivery-delay-prediction'},
  {name:'Streamlit',level:'Practiced',evidence:'Mini-Project 1: Delivery Delay Prediction (in progress)',slug:'delivery-delay-prediction'},
  {name:'Flask',level:'Practiced',evidence:'AgriFarm (in progress)',slug:'agrifarm'},
  {name:'MySQL',level:'Practiced',evidence:'AgriFarm (in progress)',slug:'agrifarm'},
  {name:'PyTorch',level:'Learning',evidence:'Listed on his résumé; no project on this site yet'},
  {name:'OpenCV',level:'Learning',evidence:'Listed on his résumé; no project on this site yet'},
  {name:'NumPy',level:'Learning',evidence:'Listed on his résumé; no project on this site yet'},
  {name:'Pandas',level:'Learning',evidence:'Listed on his résumé; no project on this site yet'},
  {name:'Gradio',level:'Learning',evidence:'Listed on his résumé; no project on this site yet'},
  {name:'Google Colab',level:'Learning',evidence:'Listed on his résumé; no project on this site yet'},
  {name:'C++',level:'Learning',evidence:'Listed on his résumé; no project on this site yet'},
]
export const skillLevels: { level: SkillLevel; meaning: string }[] = [
  {level:'Used in project',meaning:'Applied in a project shown on this site.'},
  {level:'Practiced',meaning:'Exercised in a lab, coursework or a project still in progress.'},
  {level:'Learning',meaning:'Being learned. No project evidence on this site yet.'},
]
export const focusAreas = [
  {name:'Machine learning',evidence:'Internship labs'},
  {name:'Computer vision',evidence:'Defect detection capstone'},
  {name:'Deep learning',evidence:'ResNet18 capstone'},
  {name:'Communication',evidence:'IBM SkillsBuild credential'},
]
export const resume = { available: false, status: 'Updated PDF coming soon', note: 'The earlier résumé PDF has been taken down because its internship details were out of date. An updated PDF will be linked here once it is supplied.' }
export const marquee = 'AI & Machine Learning · Python & C/C++ · Computer Vision & Deep Learning · IoT Enthusiast · Mysuru, India'