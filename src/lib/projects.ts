import delayImage from '@/assets/delay-calculator-live.png.asset.json'
import busImage from '@/assets/mcbi-prototype.png.asset.json'
import voiceImage from '@/assets/voice-scribe.png.asset.json'
import ittigeImage from '@/assets/ittige-concept.jpg'

export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept'
export const projectStatuses: ProjectStatus[] = ['Completed', 'In Progress', 'Concept']
export const statusSlug = (s: ProjectStatus) => s.toLowerCase().replace(' ', '-')
export type ProjectGroup = 'flagship' | 'progress' | 'coursework'
export type ProjectDetails = {
  statusNote?: string
  workflow?: { step: string; text: string }[]
  split?: { label: string; count: number }[]
  metrics?: { label: string; value: string; scope: string }[]
  caveat?: string
  benchmark?: { title: string; intro: string; rows: { group: string; total: number; flagged: number }[]; metrics: string; caveat: string }
  days?: { week: string; items: { day: string; topic: string; url: string }[] }[]
  roles?: { name: string; access: string }[]
  modules?: string[]
  modulesNote?: string
  slots?: { title: string; note: string }[]
}
export type Project = { contribution?: string; challenges?: string; architecture?: string[]; repos?: { label: string; url: string }[]; details?: ProjectDetails; slug: string; status: ProjectStatus; group: ProjectGroup; built: string; stack: string[]; name: string; tagline: string; category: string; year: string; image: string; role: string; duration: string; problem: string; research: string; solution: string; outcome: string; githubUrl?: string; liveUrl?: string }
/** Display order: the five featured projects first, then the rest. */
export const portfolioProjects: Project[] = [
  {
    slug:'defect-detection-capstone', status:'Completed', group:'flagship', name:'Glass Bottle Defect Detection',
    tagline:'ResNet18 image classification on the MVTec AD glass bottle category: good versus defective bottles (internship capstone).',
    built:'A ResNet18-based inspection model for MVTec AD glass bottle images. One run trains ResNet18 with a modified final layer (10 epochs, learning rate 1e-4, 204 / 44 / 44 split); the public repository run scores images with frozen ResNet18 features and shows them in a Streamlit dashboard.',
    stack:['Python','PyTorch','torchvision','ResNet18','NumPy','scikit-learn','Streamlit','MVTec AD'],
    architecture:[
      'Input: MVTec AD glass bottle images, using the official train and test folders',
      'Backbone: a frozen ImageNet ResNet18; layer 2 and layer 3 features on a 14×14 grid',
      'Scoring: each patch is compared with normal examples at the same position; the image score averages the three largest patch distances',
      'Threshold: the 95th percentile of 40 calibration images, fixed before the test images were scored',
      'Output: a defect flag per image, with a Streamlit dashboard for inspection',
    ],
    repos:[
      {label:'Day 18 — feature extraction',url:'https://github.com/10ASB/day18-capstone-build'},
      {label:'Day 19 — calibration and evaluation',url:'https://github.com/10ASB/day19-capstone-evaluation'},
      {label:'Day 20 — final demo and verification',url:'https://github.com/10ASB/day20-final-demo'},
    ],
    githubUrl:'https://github.com/10ASB/day18-capstone-build',
    category:'Machine learning', year:'2026', image:'/thumbs/defect.svg', role:'Internship capstone', duration:'',
    problem:'Spotting defective items by eye is slow and inconsistent; the capstone asks whether a model can separate normal bottle images from anomalous ones.',
    research:'Dataset: MVTec AD glass bottle images. Classification run: 204 training, 44 validation and 44 test images. Public repository run: 209 good training images (169 reference, 40 calibration) and the 83 official test images.',
    solution:'ResNet18 with its final layer modified for the task, trained for 10 epochs with a learning rate of 1e-4.',
    outcome:'Reported results on small test sets. Classification run: test accuracy 1.0 and anomaly recall 1.0 on the 44-image test split. Public repository run: all 63 defect images and none of the 20 good images were flagged on the 83-image official test split. Neither is a guarantee of real-world performance.',
    details:{
      statusNote:'Completed capstone. The code is public in three repositories; the dataset, model weights, confusion matrix and prediction images are not in them and have not been supplied.',
      workflow:[
        {step:'Dataset',text:'MVTec bottle dataset images.'},
        {step:'Split',text:'204 training / 44 validation / 44 test images.'},
        {step:'Model',text:'ResNet18 with a modified final layer.'},
        {step:'Training',text:'10 epochs at a learning rate of 1e-4.'},
        {step:'Evaluation',text:'Accuracy and anomaly recall reported on the 44-image test set.'},
      ],
      split:[{label:'Train',count:204},{label:'Validation',count:44},{label:'Test',count:44}],
      metrics:[
        {label:'Reported test accuracy',value:'1.0',scope:'On the 44-image test set'},
        {label:'Reported anomaly recall',value:'1.0',scope:'On the 44-image test set'},
      ],
      caveat:'These are reported results on a small 44-image test set. They are not a guarantee of real-world performance. How the split was made and how the evaluation was run have not been supplied, so no further claims are made about them.',
      benchmark:{
        title:'Public repository run (Day 18–20)',
        intro:'A separate run documented in the public repositories. Of 209 good training images, 169 form the reference bank and 40 calibrate the threshold; the threshold was fixed before the 83 official test images were scored.',
        rows:[{group:'Good',total:20,flagged:0},{group:'Broken large',total:20,flagged:20},{group:'Broken small',total:22,flagged:22},{group:'Contamination',total:21,flagged:21}],
        metrics:'Image-level accuracy, anomaly precision, recall, F1 and ROC AUC were all 1.00 on this 83-image split.',
        caveat:'This is a benchmark run on aligned top-down images. It does not reproduce the earlier supervised split, and it does not establish performance under other lighting, cameras or defect types. No pixel-level localization metric was evaluated.',
      },
      slots:[
        {title:'Confusion matrix',note:'Artifact not supplied yet'},
        {title:'Prediction gallery',note:'Artifact not supplied yet'},
      ],
    },
  },
  {
    slug:'agrifarm', status:'In Progress', group:'progress', name:'AgriFarm',
    tagline:'Flask and MySQL agriculture-management web app with separate Admin and Farmer dashboards (in progress — not deployed).',
    built:'A multi-role agriculture-management web application with Admin and Farmer roles. It is in progress and not deployed.',
    stack:['Python','Flask','MySQL','HTML','CSS','JavaScript'],
    architecture:['Frontend: HTML, CSS and JavaScript pages','Backend: a Python Flask application','Database: MySQL','Access: the Admin can view all records; each farmer sees their own records'],
    category:'Web development', year:'', image:'/thumbs/agrifarm.svg', role:'', duration:'In development',
    problem:'Agriculture management involves both administrators and farmers, who need different views of the same information.',
    research:'', solution:'A Python Flask and MySQL application with an HTML/CSS/JavaScript frontend. Scope: the Admin can view all records, while each farmer sees their own records. Modules in scope: pesticides, crop market prices, land survey, weather (live + manual), tools list and labour records.',
    outcome:'In progress — not deployed. No results to report yet, and no public link.',
    details:{
      statusNote:'In Progress — not deployed. Nothing on this page is presented as a working screen or module.',
      roles:[
        {name:'Admin',access:'Can view all records.'},
        {name:'Farmer',access:'Sees only their own records.'},
      ],
      modules:['Pesticides','Crop market prices','Land survey','Weather (live + manual)','Tools list','Labour records'],
      modulesNote:'Planned / in scope. None of these is confirmed as working yet.',
      slots:[
        {title:'Admin dashboard',note:'Preview / screenshot not supplied'},
        {title:'Farmer dashboard',note:'Preview / screenshot not supplied'},
        {title:'MySQL schema / ERD',note:'Preview / screenshot not supplied'},
        {title:'Module screenshots',note:'Preview / screenshot not supplied'},
      ],
    },
  },
  {
    slug:'delivery-delay-prediction', status:"In Progress", group:"progress", built:"A partial pipeline: Streamlit input form and FastAPI prediction API. Not yet run end-to-end.", stack:["Python", "FastAPI", "Streamlit"],architecture:["Data: the shared internship delivery dataset","Preparation: EDA and preprocessing of numeric and categorical features","Model: candidate classifiers trained and evaluated; the chosen model is saved as models/best_model.pkl","Serving: a FastAPI prediction API","Interface: a Streamlit form for entering delivery details"],name:'Mini-Project 1: Delivery Delay Prediction',tagline:'Internship mini-project: planned end-to-end ML pipeline — EDA, preprocessing, model evaluation, FastAPI prediction endpoint and Streamlit UI (prototype in progress).',category:'Machine learning',year:'2026',image:'/thumbs/delivery.svg',role:'Internship mini-project',duration:'In progress',
    problem:'Delivery teams need to know before dispatch whether an order is likely to arrive late, so they can plan around it.',
    research:'Working from the shared internship dataset: exploratory analysis and preprocessing of numeric and categorical features (customer city, product category, weight, discount, courier partner, promised delivery days, warehouse zone, payment mode) before training candidate classifiers.',
    solution:'A Streamlit interface for entering delivery details and a FastAPI prediction API; the workflow trains and evaluates candidate classifiers, saves the chosen model as models/best_model.pkl, and serves predictions.',
    outcome:'Prototype in progress — the full files and paths are not all committed yet, and the application has NOT been run end-to-end from this repository.',
    githubUrl:'https://github.com/10ASB/mini-project-1-build-polish-present',
  },
  {
    slug:'internship-20-day-collection', status:'Completed', group:'flagship', name:'20-Day AI/ML Internship Collection',
    tagline:'Twenty daily practical repositories from a 4-week AI & ML internship programme: EDA, classical ML, tuning, deep learning, deployment and a capstone.',
    built:'One public repository per working day, following the programme roadmap from data preprocessing and classical ML to PyTorch, FastAPI, Docker, MLflow and the capstone.',
    stack:['Python','NumPy','Pandas','scikit-learn','XGBoost','Optuna','PyTorch','FastAPI','Docker','MLflow','Streamlit'],
    category:'Machine learning', year:'2026', image:'/thumbs/internship.svg', role:'Internship practicals', duration:'4 weeks · 20 working days',
    githubUrl:'https://github.com/10ASB/intern-akshay-aiml',
    problem:'A 4-week internship programme covers a lot of ground; the daily work needs to stay organised and reviewable.',
    research:'The roadmap repository lists the four weekly themes and each day’s topic.',
    solution:'Each day’s practical lives in its own public repository, linked below by week.',
    outcome:'Twenty daily repositories are public. Several are short practice scripts on synthetic or sample data, and some have no written README yet.',
    details:{
      statusNote:'All twenty daily repositories are public. They are practice exercises, not deployed products.',
      days:[
        {week:'Week 1 — Foundations & classical ML (part 1)',items:[{day:'01',topic:'Onboarding, ML landscape & the data stack',url:'https://github.com/10ASB/day01-onboarding-ml-landscape-data-stack'},{day:'02',topic:'The maths that matters & gradient descent',url:'https://github.com/10ASB/day02-maths-gradient-descent'},{day:'03',topic:'Data preprocessing, EDA & feature engineering',url:'https://github.com/10ASB/day03-data-preprocessing-eda-feature-engineering'},{day:'04',topic:'Linear & logistic regression from scratch',url:'https://github.com/10ASB/day04-linear-logistic-regression'},{day:'05',topic:'Model evaluation & Mini-Project 1 kickoff',url:'https://github.com/10ASB/day05-model-evaluation-mini-project-kickoff'}]},
        {week:'Week 2 — Classical ML (part 2) & first end-to-end project',items:[{day:'06',topic:'Distance & margin based models: KNN, Naive Bayes, SVM',url:'https://github.com/10ASB/Day-6'},{day:'07',topic:'Decision trees, random forest & feature importance',url:'https://github.com/10ASB/Day-7'},{day:'08',topic:'Boosting & hyperparameter tuning',url:'https://github.com/10ASB/boosting-hyperparameter-tuning'},{day:'09',topic:'Unsupervised learning & dimensionality reduction',url:'https://github.com/10ASB/unsupervised-learning-dimensionality-reduction'},{day:'10',topic:'Mini-Project 1: build, polish & present',url:'https://github.com/10ASB/mini-project-1-build-polish-present'}]},
        {week:'Week 3 — Deep learning',items:[{day:'11',topic:'Neural networks from scratch',url:'https://github.com/10ASB/day11-neural-networks-from-scratch'},{day:'12',topic:'PyTorch & training deep models',url:'https://github.com/10ASB/day12-pytorch-deep-learning'},{day:'13',topic:'Computer vision: transfer learning with ResNet18',url:'https://github.com/10ASB/day13-computer-vision'},{day:'14',topic:'NLP: from TF-IDF to transformers',url:'https://github.com/10ASB/day14-nlp-transformers'},{day:'15',topic:'LLMs, embeddings & RAG',url:'https://github.com/10ASB/day15-llm-embeddings-rag'}]},
        {week:'Week 4 — Deployment, MLOps, responsible AI & capstone',items:[{day:'16',topic:'Serving models: FastAPI & Docker',url:'https://github.com/10ASB/day16-model-deployment'},{day:'17',topic:'MLOps essentials & responsible AI: MLflow',url:'https://github.com/10ASB/day17-mlops-responsible-ai'},{day:'18',topic:'Capstone build: feature extraction',url:'https://github.com/10ASB/day18-capstone-build'},{day:'19',topic:'Capstone: calibration & evaluation',url:'https://github.com/10ASB/day19-capstone-evaluation'},{day:'20',topic:'Final demo & verification',url:'https://github.com/10ASB/day20-final-demo'}]}
      ],
      slots:[],
    },
  },
  {
    slug:'synapses-tech-club-website', status:'In Progress', group:'progress', name:'Synapses Tech Club Website',
    tagline:'Website for the college Synapses Tech Club (details not supplied yet).',
    built:'Website work for the Synapses Tech Club. Further details have not been supplied yet.',
    stack:[], category:'Club project', year:'', image:'/thumbs/synapses-site.svg', role:'', duration:'',
    problem:'A college tech club needs a web presence.',
    research:'', solution:'Website work for the Synapses Tech Club. Scope, stack and features have not been supplied yet.',
    outcome:'Not presented as a deployed or completed product. No public link yet.',
  },
  {
    slug: 'delay-calculator', status:"Completed", group:"flagship", built:"An interactive calculator that computes and visualizes transmission, propagation and processing delay across a network path.", stack:["HTML", "Netlify"], name: 'Network Delay Calculator',
    tagline: 'Interactive end-to-end network delay calculator and visualizer.',
    category: 'Web development', year: '2025', image: delayImage.url,
    role: '', duration: '', liveUrl: 'https://delayclac.netlify.app/', githubUrl: 'https://github.com/10ASB/delay-calculator',
    problem: 'Visualizing complex network latencies (transmission, propagation, and processing delays) is often abstract and hard for students and engineers to intuitively understand.',
    research: 'Analyzed existing network simulation tools and identified the friction: clunky interfaces with too many inputs and no live visual feedback loop.',
    solution: 'Designed an interactive, responsive calculator that provides real-time computation and dynamic visual representations of packet flows across simulated topologies.',
    outcome: 'A deployed, interactive tool hosted live on Netlify with positive user feedback on clarity and interface ease of use.',
  },
  {
    slug: 'ai-chat-bot', status:"Completed", group:"flagship", built:"A Python desktop chatbot with a Tkinter interface that answers basic text queries.", stack:["Python", "Tkinter"], architecture:["Interface: a Tkinter desktop window","Logic: Python text responses to basic queries"], name: 'Python AI Chatbot',
    tagline: 'Intelligent conversational assistant with a Python Tkinter desktop interface.',
    category: 'Artificial intelligence', year: '2025', image: '/thumbs/chatbot.svg',
    role: '', duration: '', githubUrl: 'https://github.com/10ASB/AI-CHAT-BOT',
    problem: 'Many chatbot interfaces feel rigid, overwhelming, and unhelpful when answering basic queries.',
    research: 'Reviewed user chat logs and interaction patterns to determine how to format prompts, handle errors gracefully, and maintain conversational clarity.',
    solution: 'Crafted a lightweight, accessible conversational UI with friendly response phrasing, clear guidance, and low cognitive friction.',
    outcome: 'A functional Python-based AI chatbot repository showcasing end-to-end interaction design and conversational architecture.',
  },
  {
    slug:'quiz-building-application', status:"Completed", group:"flagship", built:"A responsive web quiz platform with a built-in timer and automatic score tracking.", stack:["Web"],name:'Quiz Building Application',tagline:'Interactive tests with built-in timers and automatic score tracking.',category:'Web development',year:'',image:'/thumbs/quiz.svg',role:'',duration:'',problem:'Test-taking needs clear time limits and consistent score tracking.',research:'',solution:'A responsive web-based quiz platform featuring a built-in timer and automatic score tracking.',outcome:'An interactive and fair test-taking experience described in Akshay’s résumé.',
  },
  {
    slug:'mysore-city-bus', status:"In Progress", group:"progress", built:"A frontend-only prototype: landing page, route search form and a demo journey response. No real transit data.", stack:["HTML5", "CSS3", "JavaScript"],architecture:["Static frontend only: index.html, style.css and script.js","No backend, no database and no build tools","Demo journey response only — no verified transit data"],name:'Mysore City Bus Information System',tagline:'Frontend prototype for a Mysuru transit explorer — route discovery, stops, timings and fares UI (demo data only).',category:'Web development',year:'2024',image:busImage.url,role:'Student project concept',duration:'Frontend prototype',problem:'Residents, students, visitors and daily commuters need a simple way to explore public transportation information in Mysuru.',research:'Per the project plan: next steps are collecting and verifying official route, stop, schedule and fare data, storing it in a structured JSON file or database, then implementing route matching on verified route/stop relationships.',solution:'A responsive frontend prototype built with HTML5, CSS3 and vanilla JavaScript — landing page, route search form with location suggestions, a demo journey response with input validation, and sections for route discovery, bus stops, timings and fares. No build tools required. The full concept also envisioned helping visitors discover places to visit in Mysuru, live bus location tracking, and bus ticket buying/booking — none of these are built in the repository.',outcome:'Frontend prototype only — it does NOT include verified bus routes, official timetables, fare data, a backend, or live tracking. The demo response is not travel guidance; data must be verified with official transport sources before being shown as real. Concept timeline: Akshay recalls developing the concept in 2024; later feature similarities in travel apps are not proof of direct influence or implementation.',githubUrl:'https://github.com/10ASB/Mysore-City-Bus-Info',
  },
  {
    slug:'speak-easy-global', status:"In Progress", group:"progress", built:"A voice-to-text conversion app supporting 60+ languages, still being built.", stack:[],name:'Speak Easy Global',tagline:'Voice-to-text conversion app supporting 60+ languages.',category:'Artificial intelligence',year:'',image:voiceImage.url,role:'',duration:'',problem:'Turning speech into text across many languages is hard to find in one simple tool.',research:'',solution:'A voice-to-text conversion app that supports 60+ languages.',outcome:'An in-progress build Akshay is currently working on.',githubUrl:'https://github.com/10ASB/speak-easy-global',
  },
  {
    slug:'boosting-hyperparameter-tuning', status:"Completed", group:"coursework", built:"An XGBoost tuning workflow with randomized search, Optuna trials and a notebook to reproduce the analysis.", stack:["Python", "XGBoost", "Optuna", "Jupyter Notebook"],name:'Boosting & Hyperparameter Tuning Lab',tagline:'Internship lab: XGBoost randomized search and Optuna optimization trials on a delivery-delay dataset.',category:'Machine learning',year:'2026',image:'/thumbs/boosting.svg',role:'Internship practical (Day 8)',duration:'Lab exercise',
    problem:'A delivery-delay classifier needs well-chosen hyperparameters, and tuning has to be done without leaking the held-out test set.',
    research:'Delivery-delay dataset of 1,800 orders and 17 columns (1,249 on time, 551 delayed), with missing values in fields such as customer rating and product weight.',
    solution:'An XGBoost tuning workflow: 30 randomized-search configurations with five-fold cross-validation, an Optuna trial log of sampled hyperparameters, a results summary and a Jupyter notebook to inspect and reproduce the analysis.',
    outcome:'Recorded best scores: about 0.5996 mean CV score (randomized search) and about 0.6095 Optuna objective. The repository notes the exact metric and final held-out test score are not identifiable from the files alone, so these are not labelled as accuracy.',
    githubUrl:'https://github.com/10ASB/boosting-hyperparameter-tuning',
  },
  {
    slug:'unsupervised-learning-dimensionality-reduction', status:"Completed", group:"coursework", built:"A Python script covering K-Means clustering, PCA and a t-SNE embedding on synthetic and sample datasets.", stack:["Python", "scikit-learn"],name:'Unsupervised Learning & Dimensionality Reduction',tagline:'Internship lab: K-Means customer segmentation, PCA and t-SNE pattern discovery.',category:'Machine learning',year:'2026',image:'/thumbs/unsupervised.svg',role:'Internship practical (Day 9)',duration:'Lab exercise',
    problem:'Finding structure in unlabelled or high-dimensional data, and checking whether reducing dimensions helps a classifier.',
    research:'Uses synthetic customer data (age, income, spending), a synthetic 300-feature three-class dataset, and scikit-learn’s handwritten digits dataset.',
    solution:'A Python script that tests K-Means with 2–8 clusters using inertia and silhouette score, profiles the chosen clusters, compares Random Forest with and without PCA (95% variance retained), and builds a PCA + t-SNE 2D embedding of the digits.',
    outcome:'A practical exploration of clustering and dimensionality reduction with scikit-learn; it works on synthetic and sample datasets, not production data.',
    githubUrl:'https://github.com/10ASB/unsupervised-learning-dimensionality-reduction',
  },
  {
    slug: 'systems-foundations', status:"Completed", group:"coursework", built:"Practice implementations of core algorithms and data structures in C.", stack:["C"], name: 'Systems & Algorithmic Foundations',
    tagline: 'Deep dive into core memory management, algorithms, and data structures in C.',
    category: 'Systems engineering', year: '2024', image: '/thumbs/systems.svg',
    role: '', duration: '', githubUrl: 'https://github.com/10ASB/C-lang',
    problem: 'Understanding performance and hardware constraints is critical for building efficient, low-latency software.',
    research: '',
    solution: 'Built foundational implementations of core computer science algorithms and memory-safe procedures in C.',
    outcome: 'A strong architectural foundation reinforcing product engineering, latency awareness, and performance-first design.',
  },
  {
    slug:'synapses-connect', status:'In Progress', group:'progress', name:'Synapses Connect',
    tagline:'Recent project work under the Synapses name.',
    built:'Recent project work under the Synapses name. Further details have not been supplied yet.',
    stack:[], category:'Club project', year:'', image:'/thumbs/synapses-connect.svg', role:'', duration:'',
    problem:'Details of the problem this project addresses have not been supplied yet.',
    research:'', solution:'Recent project work under the Synapses name. Scope, stack and features have not been supplied yet.',
    outcome:'Not presented as a deployed or completed product. No public link yet.',
  },
  {
    slug:'casal-designer', status:'Concept', group:'coursework', name:'CASAL DESIGNER — Casal Plan And Visualize',
    tagline:'House design and visualization concept.',
    built:'A concept for planning and visualizing house designs. Idea stage — nothing shipped.',
    stack:[], category:'Design concept', year:'', image:'/thumbs/casal.svg', role:'', duration:'Concept',
    problem:'Planning a house is hard to picture before it is built.',
    research:'', solution:'A concept for a tool to plan and visualize house designs.',
    outcome:'Concept only — not built or deployed.',
  },
  {
    slug:'ittige', status:"Concept", group:"coursework", built:"A business concept and presentation, prepared as part of a student team. Nothing manufactured or tested.", stack:[],name:'Ittige — Turning Mysuru’s plastic waste into bricks',tagline:'Proposed social enterprise concept: plastic packaging film + sand → pavers and solid blocks for non-structural uses.',category:'Social Entrepreneurship · Sustainability',year:'',image:ittigeImage,
    role:'Student team member · business concept & presentation contributor',contribution:'Student team member who contributed to the business concept and the presentation.',duration:'Proposed concept — not launched',
    problem:'Low-value plastic packaging film in Mysuru is rarely recycled and ends up as waste. Ittige is a social and environmental mission: give that plastic a second life in a circular economy.',
    research:'The business plan is a set of assumptions to validate. In the base-case model, conventional clay bricks currently look cheaper, so pricing, costs and demand still need to be proven.',
    solution:'Collect low-value plastic film and combine it with sand to make pavers and solid blocks for non-structural uses, subject to lab testing and regulatory approvals. The business model pairs waste collection with block sales, starting pilot-first.',
    outcome:'A proposed concept only — not tested, certified, launched or commercially proven. Next steps: material strength, heat, fume and leaching tests, permits, and customer validation through a small pilot.',
  },
]

/** Featured projects, in display order: the lead technical case study first. */
export const featuredSlugs = ['defect-detection-capstone', 'agrifarm', 'delivery-delay-prediction', 'internship-20-day-collection', 'synapses-tech-club-website'] as const
export const isFeatured = (p: Pick<Project, 'slug'>) => (featuredSlugs as readonly string[]).includes(p.slug)
/** Two-digit position of a project in the full list (01, 02, …). */
export const projectNumber = (slug: string) => String(portfolioProjects.findIndex(p => p.slug === slug) + 1).padStart(2, '0')
export const NOT_PROVIDED = 'Details to be added'
export const NO_LINK = 'Not available yet'
const visualKinds: Record<string, string> = {
  'delay-calculator': 'Screenshot of the live tool',
  'mysore-city-bus': 'Screenshot of the frontend prototype (demo data only)',
  'speak-easy-global': 'Preview image supplied by Akshay — not a verified screenshot',
  'ittige': 'Concept illustration — placeholder artwork, not a screenshot',
}
/** Honest label for a project's picture; anything not listed is an explanatory diagram. */
export function visualLabel(p: Pick<Project, 'slug' | 'image'>): string {
  if (p.image.startsWith('data:')) return 'Image added in this session preview'
  return visualKinds[p.slug] ?? 'Explanatory diagram — not a screenshot'
}
/** True when the picture is a drawing (diagram or concept art) rather than a real screen. */
export const isConceptArt = (p: Pick<Project, 'slug' | 'image'>) => !p.image.startsWith('data:') && (!(p.slug in visualKinds) || p.slug === 'ittige')
/** Screenshot slots shown on a case study until genuine assets are supplied. */
export function screenshotSlots(p: Project): { title: string; note: string }[] {
  if (p.details?.slots) return p.details.slots
  return ['delay-calculator', 'mysore-city-bus'].includes(p.slug) ? [] : [{ title: 'Project screenshots', note: 'Screenshots not supplied yet' }]
}
