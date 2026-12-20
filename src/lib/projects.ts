import delayImage from '@/assets/delay-detail.png.asset.json'
import chatImage from '@/assets/chat-detail.png.asset.json'
import systemsImage from '@/assets/systems-detail.png.asset.json'
import voiceImage from '@/assets/voice-scribe.png.asset.json'
import ittigeImage from '@/assets/ittige-concept.jpg'

export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept'
export type ProjectGroup = 'flagship' | 'progress' | 'coursework'
export const projectGroups: { id: ProjectGroup; title: string; note: string }[] = [
  { id: 'flagship', title: 'Flagship projects', note: 'Completed builds.' },
  { id: 'progress', title: 'In development', note: 'Unfinished work — not deployed products.' },
  { id: 'coursework', title: 'Labs, coursework & concepts', note: 'Practice exercises and idea-stage work, kept separate from flagship projects.' },
]
export type ProjectDetails = {
  statusNote?: string
  workflow?: { step: string; text: string }[]
  split?: { label: string; count: number }[]
  metrics?: { label: string; value: string; scope: string }[]
  caveat?: string
  roles?: { name: string; access: string }[]
  modules?: string[]
  modulesNote?: string
  slots?: { title: string; note: string }[]
}
export type Project = { contribution?: string; challenges?: string; details?: ProjectDetails; slug: string; status: ProjectStatus; group: ProjectGroup; built: string; stack: string[]; name: string; tagline: string; category: string; year: string; image: string; role: string; duration: string; problem: string; research: string; solution: string; outcome: string; githubUrl?: string; liveUrl?: string }
export const portfolioProjects: Project[] = [
  {
    slug:'defect-detection-capstone', status:'Completed', group:'flagship', name:'Delivery Defect Detection Capstone',
    tagline:'Image-based defect detection on the MVTec bottle dataset using a ResNet18 classifier.',
    built:'A ResNet18 image classifier with a modified final layer, trained for 10 epochs at a learning rate of 1e-4 on a 204 / 44 / 44 train / validation / test split.',
    stack:['ResNet18','MVTec bottle dataset'],
    category:'Machine learning', year:'', image:'/project-defect.svg', role:'Capstone project', duration:'',
    problem:'Spotting defective items by eye is slow and inconsistent; the capstone asks whether a model can separate normal bottle images from anomalous ones.',
    research:'Dataset: MVTec bottle images, split 204 for training, 44 for validation and 44 for testing.',
    solution:'ResNet18 with its final layer modified for the task, trained for 10 epochs with a learning rate of 1e-4.',
    outcome:'Reported project results: test accuracy 1.0 and anomaly recall 1.0 on the 44-image test split. These are results reported for this project on a small test set, not a guarantee of real-world performance.',
    details:{
      statusNote:'Completed capstone. The repository, confusion matrix and prediction images have not been supplied yet.',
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
      slots:[
        {title:'Confusion matrix',note:'Artifact not supplied yet'},
        {title:'Prediction gallery',note:'Artifact not supplied yet'},
      ],
    },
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
    slug: 'ai-chat-bot', status:"Completed", group:"flagship", built:"A Python desktop chatbot with a Tkinter interface that answers basic text queries.", stack:["Python", "Tkinter"], name: 'Python AI Chatbot',
    tagline: 'Intelligent conversational assistant with a Python Tkinter desktop interface.',
    category: 'Artificial intelligence', year: '2025', image: chatImage.url,
    role: '', duration: '', githubUrl: 'https://github.com/10ASB/AI-CHAT-BOT',
    problem: 'Many chatbot interfaces feel rigid, overwhelming, and unhelpful when answering basic queries.',
    research: 'Reviewed user chat logs and interaction patterns to determine how to format prompts, handle errors gracefully, and maintain conversational clarity.',
    solution: 'Crafted a lightweight, accessible conversational UI with friendly response phrasing, clear guidance, and low cognitive friction.',
    outcome: 'A functional Python-based AI chatbot repository showcasing end-to-end interaction design and conversational architecture.',
  },
  {
    slug:'mysore-city-bus', status:"In Progress", group:"progress", built:"A frontend-only prototype: landing page, route search form and a demo journey response. No real transit data.", stack:["HTML5", "CSS3", "JavaScript"],name:'Mysore City Bus Information System',tagline:'Frontend prototype for a Mysuru transit explorer — route discovery, stops, timings and fares UI (demo data only).',category:'Web development',year:'2024',image:'/project-bus.svg',role:'Student project concept',duration:'Frontend prototype',problem:'Residents, students, visitors and daily commuters need a simple way to explore public transportation information in Mysuru.',research:'Per the project plan: next steps are collecting and verifying official route, stop, schedule and fare data, storing it in a structured JSON file or database, then implementing route matching on verified route/stop relationships.',solution:'A responsive frontend prototype built with HTML5, CSS3 and vanilla JavaScript — landing page, route search form with location suggestions, a demo journey response with input validation, and sections for route discovery, bus stops, timings and fares. No build tools required. The full concept also envisioned helping visitors discover places to visit in Mysuru, live bus location tracking, and bus ticket buying/booking — none of these are built in the repository.',outcome:'Frontend prototype only — it does NOT include verified bus routes, official timetables, fare data, a backend, or live tracking. The demo response is not travel guidance; data must be verified with official transport sources before being shown as real. Concept timeline: Akshay recalls developing the concept in 2024; later feature similarities in travel apps are not proof of direct influence or implementation.',githubUrl:'https://github.com/10ASB/Mysore-City-Bus-Info',
  },
  {
    slug:'speak-easy-global', status:"In Progress", group:"progress", built:"A voice-to-text conversion app supporting 60+ languages, still being built.", stack:[],name:'Speak Easy Global',tagline:'Voice-to-text conversion app supporting 60+ languages.',category:'Artificial intelligence',year:'',image:voiceImage.url,role:'',duration:'',problem:'Turning speech into text across many languages is hard to find in one simple tool.',research:'',solution:'A voice-to-text conversion app that supports 60+ languages.',outcome:'An in-progress build Akshay is currently working on.',githubUrl:'https://github.com/10ASB/speak-easy-global',
  },
  {
    slug:'quiz-building-application', status:"Completed", group:"flagship", built:"A responsive web quiz platform with a built-in timer and automatic score tracking.", stack:["Web"],name:'Quiz Building Application',tagline:'Interactive tests with built-in timers and automatic score tracking.',category:'Web development',year:'',image:'/project-quiz.svg',role:'',duration:'',problem:'Test-taking needs clear time limits and consistent score tracking.',research:'',solution:'A responsive web-based quiz platform featuring a built-in timer and automatic score tracking.',outcome:'An interactive and fair test-taking experience described in Akshay’s résumé.',
  },
  {
    slug:'delivery-delay-prediction', status:"In Progress", group:"progress", built:"A partial pipeline: Streamlit input form and FastAPI prediction API. Not yet run end-to-end.", stack:["Python", "FastAPI", "Streamlit"],name:'Mini-Project 1: Delivery Delay Prediction',tagline:'Internship mini-project: planned end-to-end ML pipeline — EDA, preprocessing, model evaluation, FastAPI prediction endpoint and Streamlit UI (prototype in progress).',category:'Machine learning',year:'2026',image:'/project-delivery.svg',role:'Internship mini-project',duration:'In progress',
    problem:'Delivery teams need to know before dispatch whether an order is likely to arrive late, so they can plan around it.',
    research:'Working from the shared internship dataset: exploratory analysis and preprocessing of numeric and categorical features (customer city, product category, weight, discount, courier partner, promised delivery days, warehouse zone, payment mode) before training candidate classifiers.',
    solution:'A Streamlit interface for entering delivery details and a FastAPI prediction API; the workflow trains and evaluates candidate classifiers, saves the chosen model as models/best_model.pkl, and serves predictions.',
    outcome:'Prototype in progress — the full files and paths are not all committed yet, and the application has NOT been run end-to-end from this repository.',
    githubUrl:'https://github.com/10ASB/mini-project-1-build-polish-present',
  },
  {
    slug:'boosting-hyperparameter-tuning', status:"Completed", group:"coursework", built:"An XGBoost tuning workflow with randomized search, Optuna trials and a notebook to reproduce the analysis.", stack:["Python", "XGBoost", "Optuna", "Jupyter Notebook"],name:'Boosting & Hyperparameter Tuning Lab',tagline:'Internship lab: XGBoost randomized search and Optuna optimization trials on a delivery-delay dataset.',category:'Machine learning',year:'2026',image:'/project-delivery.svg',role:'Internship practical (Day 8)',duration:'Lab exercise',
    problem:'A delivery-delay classifier needs well-chosen hyperparameters, and tuning has to be done without leaking the held-out test set.',
    research:'Delivery-delay dataset of 1,800 orders and 17 columns (1,249 on time, 551 delayed), with missing values in fields such as customer rating and product weight.',
    solution:'An XGBoost tuning workflow: 30 randomized-search configurations with five-fold cross-validation, an Optuna trial log of sampled hyperparameters, a results summary and a Jupyter notebook to inspect and reproduce the analysis.',
    outcome:'Recorded best scores: about 0.5996 mean CV score (randomized search) and about 0.6095 Optuna objective. The repository notes the exact metric and final held-out test score are not identifiable from the files alone, so these are not labelled as accuracy.',
    githubUrl:'https://github.com/10ASB/boosting-hyperparameter-tuning',
  },
  {
    slug:'unsupervised-learning-dimensionality-reduction', status:"Completed", group:"coursework", built:"A Python script covering K-Means clustering, PCA and a t-SNE embedding on synthetic and sample datasets.", stack:["Python", "scikit-learn"],name:'Unsupervised Learning & Dimensionality Reduction',tagline:'Internship lab: K-Means customer segmentation, PCA and t-SNE pattern discovery.',category:'Machine learning',year:'2026',image:'/project-speak.svg',role:'Internship practical (Day 9)',duration:'Lab exercise',
    problem:'Finding structure in unlabelled or high-dimensional data, and checking whether reducing dimensions helps a classifier.',
    research:'Uses synthetic customer data (age, income, spending), a synthetic 300-feature three-class dataset, and scikit-learn’s handwritten digits dataset.',
    solution:'A Python script that tests K-Means with 2–8 clusters using inertia and silhouette score, profiles the chosen clusters, compares Random Forest with and without PCA (95% variance retained), and builds a PCA + t-SNE 2D embedding of the digits.',
    outcome:'A practical exploration of clustering and dimensionality reduction with scikit-learn; it works on synthetic and sample datasets, not production data.',
    githubUrl:'https://github.com/10ASB/unsupervised-learning-dimensionality-reduction',
  },
  {
    slug:'ittige', status:"Concept", group:"coursework", built:"A business concept and presentation, prepared as part of a student team. Nothing manufactured or tested.", stack:[],name:'Ittige — Turning Mysuru’s plastic waste into bricks',tagline:'Proposed social enterprise concept: plastic packaging film + sand → pavers and solid blocks for non-structural uses.',category:'Social Entrepreneurship · Sustainability',year:'',image:ittigeImage,
    role:'Student team member · business concept & presentation contributor',contribution:'Student team member who contributed to the business concept and the presentation.',duration:'Proposed concept — not launched',
    problem:'Low-value plastic packaging film in Mysuru is rarely recycled and ends up as waste. Ittige is a social and environmental mission: give that plastic a second life in a circular economy.',
    research:'The business plan is a set of assumptions to validate. In the base-case model, conventional clay bricks currently look cheaper, so pricing, costs and demand still need to be proven.',
    solution:'Collect low-value plastic film and combine it with sand to make pavers and solid blocks for non-structural uses, subject to lab testing and regulatory approvals. The business model pairs waste collection with block sales, starting pilot-first.',
    outcome:'A proposed concept only — not tested, certified, launched or commercially proven. Next steps: material strength, heat, fume and leaching tests, permits, and customer validation through a small pilot.',
  },
  {
    slug: 'systems-foundations', status:"Completed", group:"coursework", built:"Practice implementations of core algorithms and data structures in C.", stack:["C"], name: 'Systems & Algorithmic Foundations',
    tagline: 'Deep dive into core memory management, algorithms, and data structures in C.',
    category: 'Systems engineering', year: '2024', image: systemsImage.url,
    role: '', duration: '', githubUrl: 'https://github.com/10ASB/C-lang',
    problem: 'Understanding performance and hardware constraints is critical for building efficient, low-latency software.',
    research: '',
    solution: 'Built foundational implementations of core computer science algorithms and memory-safe procedures in C.',
    outcome: 'A strong architectural foundation reinforcing product engineering, latency awareness, and performance-first design.',
  },
  {
    slug:'agrifarm', status:'In Progress', group:'progress', name:'AgriFarm',
    tagline:'Multi-role Admin / Farmer agriculture-management web application (in progress — not deployed).',
    built:'A multi-role agriculture-management web application with Admin and Farmer roles. It is in progress and not deployed.',
    stack:['Python','Flask','MySQL','HTML','CSS','JavaScript'],
    category:'Web development', year:'', image:'/project-agrifarm.svg', role:'', duration:'In development',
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
    slug:'synapses-tech-club-website', status:'In Progress', group:'progress', name:'Synapses Tech Club Website',
    tagline:'Website work for the Synapses Tech Club.',
    built:'Website work for the Synapses Tech Club. Further details have not been supplied yet.',
    stack:[], category:'Club project', year:'', image:'/project-synapses-site.svg', role:'', duration:'',
    problem:'A college tech club needs a web presence.',
    research:'', solution:'Website work for the Synapses Tech Club. Scope, stack and features have not been supplied yet.',
    outcome:'Not presented as a deployed or completed product. No public link yet.',
  },
  {
    slug:'synapses-connect', status:'In Progress', group:'progress', name:'Synapses Connect',
    tagline:'Recent project work under the Synapses name.',
    built:'Recent project work under the Synapses name. Further details have not been supplied yet.',
    stack:[], category:'Club project', year:'', image:'/project-synapses-connect.svg', role:'', duration:'',
    problem:'Details of the problem this project addresses have not been supplied yet.',
    research:'', solution:'Recent project work under the Synapses name. Scope, stack and features have not been supplied yet.',
    outcome:'Not presented as a deployed or completed product. No public link yet.',
  },
  {
    slug:'casal-designer', status:'Concept', group:'coursework', name:'CASAL DESIGNER — Casal Plan And Visualize',
    tagline:'House design and visualization concept.',
    built:'A concept for planning and visualizing house designs. Idea stage — nothing shipped.',
    stack:[], category:'Design concept', year:'', image:'/project-casal.svg', role:'', duration:'Concept',
    problem:'Planning a house is hard to picture before it is built.',
    research:'', solution:'A concept for a tool to plan and visualize house designs.',
    outcome:'Concept only — not built or deployed.',
  },
]

/** Featured projects, in display order: the lead technical case study first. */
export const featuredSlugs = ['defect-detection-capstone', 'agrifarm', 'delay-calculator', 'ai-chat-bot', 'quiz-building-application'] as const
export const isFeatured = (p: Pick<Project, 'slug'>) => (featuredSlugs as readonly string[]).includes(p.slug)
export const NOT_PROVIDED = 'Details to be added'
export const NO_LINK = 'Not available yet'
const visualKinds: Record<string, string> = {
  'delay-calculator': 'Screenshot of the live tool',
  'ai-chat-bot': 'Screenshot of the GitHub repository page, not of the app',
  'systems-foundations': 'Screenshot of the GitHub repository page',
  'speak-easy-global': 'Preview image supplied by Akshay — not a verified screenshot',
}
/** Honest label for a project's picture; anything not listed is concept artwork. */
export function visualLabel(p: Pick<Project, 'slug' | 'image'>): string {
  if (p.image.startsWith('data:')) return 'Image added in this session preview'
  return visualKinds[p.slug] ?? 'Concept illustration — placeholder artwork, not a screenshot'
}
export const isConceptArt = (p: Pick<Project, 'slug' | 'image'>) => !p.image.startsWith('data:') && !(p.slug in visualKinds)
/** Screenshot slots shown on a case study until genuine assets are supplied. */
export function screenshotSlots(p: Project): { title: string; note: string }[] {
  if (p.details?.slots) return p.details.slots
  return p.slug === 'delay-calculator' ? [] : [{ title: 'Project screenshots', note: 'Screenshots not supplied yet' }]
}
