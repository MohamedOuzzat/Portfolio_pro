export type ProjectFeature = {
  title: string;
  desc: string;
};

export type ProjectArchLayer = {
  title: string;
  points: string[];
};

export type ProjectTech = {
  name: string;
  use: string;
};

export type ProjectProcessStep = {
  title: string;
  desc: string;
};

export type Project = {
  slug: string;
  name: string;
  tag: "Full-Stack" | "AI & ML" | "Computer Vision" | "NLP" | "Backend" | "Frontend";
  categoryLabel: string;
  context?: string;
  categories: string[];
  description: string;
  longDescription: string;
  stack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  color: string;
  year: string;
  role: string;
  highlights: { label: string; value: string }[];
  features: ProjectFeature[];
  architecture: ProjectArchLayer[];
  tech: ProjectTech[];
  challenges: string[];
  solutions: string[];
  process: ProjectProcessStep[];
  results: { metric: string; label: string }[];
  codeSnippet: { tab: string; lang: string; lines: string[] };
  image?: string;
  gallery?: { src: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "carforfar",
    name: "CARFORFAR – Premium Car Rental Platform",
    tag: "Full-Stack",
    categoryLabel: "Full-Stack Development",
    context: "C-Digital Internship",
    categories: ["Full-Stack", "Next.js", "React", "TypeScript", "Laravel"],
    description:
      "A premium car rental platform designed to simplify vehicle discovery, reservations, and administrative management.",
    longDescription:
      "CARFORFAR is a premium car rental platform built during my Full-Stack Developer Internship at C-Digital in Marrakech. Pairing a modern Next.js 16 and React 19 TypeScript frontend with a Laravel 13 and PHP 8.3 backend backed by MySQL, the platform streamlines vehicle discovery, reservation workflows, authentication with Laravel Sanctum and Google OAuth, and administrative management.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Laravel 13",
      "PHP 8.3",
      "MySQL",
      "Laravel Sanctum",
      "Google OAuth",
    ],
    liveUrl: "https://carforfar.com",
    githubUrl: "https://github.com/MohamedOuzzat/CarForFar",
    featured: true,
    color: "#8b5cf6",
    year: "2026",
    role: "Full-Stack Developer Intern · C-Digital",
    image: "/images/projects/carforfar.jpg",
    highlights: [
      { label: "Year", value: "2026" },
      { label: "Context", value: "C-Digital" },
      { label: "Frontend", value: "Next.js 16" },
      { label: "Backend", value: "Laravel 13" },
    ],
    features: [
      {
        title: "Vehicle discovery & filtering",
        desc: "Responsive fleet browsing interface designed for quick vehicle selection across devices.",
      },
      {
        title: "Reservation workflow",
        desc: "End-to-end booking flow connecting the Next.js frontend with Laravel REST APIs.",
      },
      {
        title: "Sanctum & Google OAuth",
        desc: "Secure user authentication combining Laravel Sanctum tokens with Google OAuth sign-in.",
      },
      {
        title: "Administrative management",
        desc: "Admin controls for managing vehicles, reservations, and operational data.",
      },
      {
        title: "RESTful API integration",
        desc: "Clean TypeScript frontend service layer consuming structured Laravel API endpoints.",
      },
      {
        title: "Responsive Tailwind UI",
        desc: "Consistent layout and interaction design tailored for desktop, tablet, and mobile.",
      },
    ],
    architecture: [
      {
        title: "Frontend",
        points: [
          "Next.js 16 App Router & React 19",
          "Strict TypeScript component contracts",
          "Tailwind CSS responsive design system",
          "Typed REST API client integration",
        ],
      },
      {
        title: "Backend",
        points: [
          "Laravel 13 & PHP 8.3 REST API",
          "Laravel Sanctum token authentication",
          "Google OAuth integration",
          "Administrative management endpoints",
        ],
      },
      {
        title: "Database",
        points: [
          "MySQL relational schema",
          "Structured tables for vehicles, bookings, and users",
          "Eloquent ORM models and migrations",
        ],
      },
    ],
    tech: [
      { name: "Next.js 16", use: "App Router frontend architecture and routing." },
      { name: "React 19", use: "Interactive UI components and reservation flows." },
      { name: "TypeScript", use: "End-to-end frontend type safety." },
      { name: "Tailwind CSS", use: "Responsive styling and UI consistency." },
      { name: "Laravel 13", use: "REST API, validation, and administrative logic." },
      { name: "PHP 8.3", use: "Server-side business logic." },
      { name: "MySQL", use: "Relational storage for fleet and reservations." },
      { name: "Laravel Sanctum", use: "Token-based API authentication." },
      { name: "Google OAuth", use: "Social sign-in flow for customers." },
    ],
    challenges: [
      "Coordinating clean data contracts between the Next.js TypeScript frontend and Laravel REST API.",
      "Designing an intuitive vehicle discovery and reservation workflow across mobile and desktop screens.",
      "Supporting both standard authentication and Google OAuth seamlessly with Laravel Sanctum.",
    ],
    solutions: [
      "Defined clear API response structures and typed frontend request handlers for predictable state management.",
      "Built modular, responsive Tailwind CSS components tailored to each step of the booking experience.",
      "Unified token issuance under Laravel Sanctum for both credential login and Google OAuth.",
    ],
    process: [
      { title: "Architecture", desc: "Defined database schema, API routes, and Next.js page structure." },
      { title: "Backend", desc: "Implemented Laravel 13 REST endpoints, Sanctum auth, and MySQL models." },
      { title: "Frontend", desc: "Built responsive React 19 / Next.js 16 interfaces and admin views." },
      { title: "Integration", desc: "Connected frontend services, Google OAuth, and administrative workflows." },
    ],
    results: [
      { metric: "Full-Stack", label: "Next.js + Laravel" },
      { metric: "2026", label: "C-Digital Internship" },
      { metric: "Sanctum", label: "+ Google OAuth" },
    ],
    codeSnippet: {
      tab: "routes/api.php",
      lang: "php",
      lines: [
        "// CARFORFAR — Laravel 13 REST API",
        "Route::get('vehicles', [VehicleController::class, 'index']);",
        "Route::post('auth/google', [OAuthController::class, 'callback']);",
        "Route::middleware('auth:sanctum')->group(function () {",
        "  Route::apiResource('bookings', BookingController::class);",
        "  Route::apiResource('admin/fleet', AdminFleetController::class);",
        "});",
      ],
    },
  },
  {
    slug: "logiflow",
    name: "LogiFlow – Parcel Delivery Management",
    tag: "Full-Stack",
    categoryLabel: "Full-Stack Development",
    categories: ["Full-Stack", "Next.js", "React", "TypeScript", "Python"],
    description:
      "A logistics platform with role-based JWT access, end-to-end parcel tracking, delivery proof and an AI support chatbot.",
    longDescription:
      "LogiFlow (formerly SmartLogi) is a parcel delivery management system built with a FastAPI backend and a Next.js frontend. Managers, drivers and sender clients each get their own workspace, every parcel follows a strict five-step lifecycle with a full history, anyone can track a shipment by its number, and a support chatbot answers questions about it.",
    stack: ["Next.js 16", "TypeScript", "FastAPI", "Python", "PostgreSQL", "JWT", "SQLAlchemy", "Groq LLM", "pytest"],
    liveUrl: "https://logiflow-ia.vercel.app/",
    githubUrl: "https://github.com/MohamedOuzzat/SmartLogi",
    featured: true,
    color: "#f97316",
    year: "2026",
    role: "Full-Stack Developer",
    image: "/images/projects/logiflow.jpg",
    gallery: [
      { src: "/images/projects/logiflow-dashboard.jpg", caption: "Manager dashboard" },
      { src: "/images/projects/logiflow-parcels.jpg", caption: "Parcel list with filters" },
      { src: "/images/projects/logiflow-tracking.jpg", caption: "Public parcel tracking" },
    ],
    highlights: [
      { label: "Year", value: "2026" },
      { label: "Roles", value: "3" },
      { label: "Frontend", value: "Next.js 16" },
      { label: "Backend", value: "FastAPI" },
    ],
    features: [
      { title: "Role-based access", desc: "JWT authentication with separate manager, driver and client permissions." },
      { title: "Strict parcel lifecycle", desc: "Created, collected, in stock, in transit and delivered, with no skipping or going back." },
      { title: "Public tracking", desc: "Follow a parcel by its tracking number without an account or exposing personal data." },
      { title: "Proof of delivery", desc: "A photo or PDF is required before a parcel can be marked as delivered." },
      { title: "AI support chatbot", desc: "Groq-hosted LLM answers questions using only public tracking information." },
      { title: "Manager workspace", desc: "Zones, drivers, clients, accounts and parcels with filters, search and sorting." },
    ],
    architecture: [
      {
        title: "Frontend",
        points: ["Next.js 16 App Router & TypeScript", "JWT kept in an httpOnly cookie", "API calls proxied through Next.js", "Deployed on Vercel"],
      },
      {
        title: "Backend",
        points: ["FastAPI REST API", "Router, service and repository layers", "bcrypt password hashing", "Deployed on Render"],
      },
      {
        title: "Database",
        points: ["PostgreSQL hosted on Neon", "SQLAlchemy 2 models", "Alembic migrations"],
      },
    ],
    tech: [
      { name: "Next.js 16", use: "Public pages and role-based workspaces." },
      { name: "FastAPI", use: "REST API, validation and authorization." },
      { name: "PostgreSQL", use: "Relational storage for parcels, users and history." },
      { name: "SQLAlchemy", use: "ORM and data access layer." },
      { name: "JWT", use: "Signed tokens carrying the user's session." },
      { name: "Groq LLM", use: "Customer support chatbot." },
      { name: "pytest", use: "Automated tests for security, accounts and chatbot." },
    ],
    challenges: [
      "Making sure each role can only reach its own data.",
      "Giving the chatbot useful parcel context without sending personal data to the model.",
    ],
    solutions: [
      "Enforced role and ownership checks in FastAPI dependencies, re-reading the account on every request.",
      "Built the chatbot context from the public tracking view only.",
    ],
    process: [
      { title: "API", desc: "Modelled parcels, zones and drivers and enforced the lifecycle rules." },
      { title: "Security", desc: "Added JWT authentication and the three roles." },
      { title: "AI & tests", desc: "Connected the support chatbot and covered it with pytest." },
      { title: "Interface", desc: "Built the Next.js frontend and deployed the stack." },
    ],
    results: [
      { metric: "Full-Stack", label: "Next.js + FastAPI" },
      { metric: "3 Roles", label: "JWT access control" },
      { metric: "AI", label: "Support chatbot" },
    ],
    codeSnippet: {
      tab: "colis/router.py",
      lang: "python",
      lines: [
        "# LogiFlow — public parcel tracking",
        "@suivi_router.get('/{numero_suivi}')",
        "def track(numero_suivi: str, service: ColisServiceDep):",
        "    return ColisMapper.to_suivi(service.get_by_numero(numero_suivi))",
      ],
    },
  },
  {
    slug: "relay",
    name: "Relay – AI Customer Support Assistant",
    tag: "NLP",
    categoryLabel: "NLP / LLM Application",
    context: "Team project",
    categories: ["AI & ML", "NLP", "Python", "Next.js", "TypeScript"],
    description:
      "An e-commerce support assistant that detects what a customer needs, routes the request and streams a reply.",
    longDescription:
      "Relay is an e-commerce customer support assistant with a FastAPI API and a Next.js chat interface. Every message is classified into an intent and category, then answered with a streamed reply. The project includes a data preparation pipeline and a QLoRA fine-tuning workflow for Llama 3.2 3B. The public demo answers by retrieving the closest reply from the training data.",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "scikit-learn", "Llama 3.2", "QLoRA"],
    liveUrl: "https://relay-ia.vercel.app/",
    githubUrl: "https://github.com/MohamedOuzzat/CustomerSupport",
    featured: true,
    color: "#14b8a6",
    year: "2026",
    role: "AI / NLP Developer",
    image: "/images/projects/relay.jpg",
    gallery: [
      { src: "/images/projects/relay-refund.jpg", caption: "Refund request routed with its confidence score" },
      { src: "/images/projects/relay-routing.jpg", caption: "Topic list and dark theme" },
    ],
    highlights: [
      { label: "Intents", value: "27" },
      { label: "Categories", value: "11" },
      { label: "Train set", value: "21.5k" },
      { label: "API", value: "FastAPI" },
    ],
    features: [
      { title: "Intent routing", desc: "Each message is labelled with a category, an intent and a confidence score." },
      { title: "Streaming replies", desc: "Answers arrive token by token and can be stopped mid-reply." },
      { title: "Swappable engine", desc: "Uses a fine-tuned model when one is available, otherwise dataset retrieval." },
      { title: "Safe fallback", desc: "Low-confidence questions get a clarification request instead of a guess." },
      { title: "Topic browser", desc: "Lists the supported categories with example questions." },
    ],
    architecture: [
      { title: "Frontend", points: ["Next.js chat interface", "Light and dark themes", "Deployed on Vercel"] },
      { title: "API", points: ["FastAPI with NDJSON streaming", "TF-IDF + logistic regression router", "Pluggable reply engine"] },
      { title: "Model pipeline", points: ["Data cleaning and splitting notebooks", "Baseline evaluation", "QLoRA fine-tuning of Llama 3.2 3B"] },
    ],
    tech: [
      { name: "FastAPI", use: "Chat, topics and health endpoints." },
      { name: "scikit-learn", use: "Intent classification and retrieval." },
      { name: "Next.js", use: "Chat interface." },
      { name: "Llama 3.2", use: "Base model for fine-tuning." },
      { name: "QLoRA", use: "4-bit LoRA fine-tuning." },
    ],
    challenges: [
      "Running the app on machines that cannot host a language model.",
      "Avoiding confident answers to questions outside the supported topics.",
    ],
    solutions: [
      "Added a retrieval engine behind the same interface as the model engine.",
      "Set confidence and similarity thresholds that trigger a clarification reply.",
    ],
    process: [
      { title: "Data", desc: "Explored, cleaned and split the support conversations." },
      { title: "Model", desc: "Evaluated a baseline and set up QLoRA fine-tuning." },
      { title: "App", desc: "Built the streaming API and chat interface, then deployed them." },
    ],
    results: [
      { metric: "27", label: "Customer intents" },
      { metric: "Streaming", label: "Chat replies" },
      { metric: "QLoRA", label: "Fine-tuning pipeline" },
    ],
    codeSnippet: {
      tab: "api/engines.py",
      lang: "python",
      lines: [
        "# Relay — pick who writes the reply",
        "path = model_path()",
        "if mode == 'retrieval' or (mode == 'auto' and path is None):",
        "    return RetrievalEngine()",
        "return ModelEngine(path)",
      ],
    },
  },
  {
    slug: "mindscope",
    name: "MindScope – Student Mental Health Prediction",
    tag: "AI & ML",
    categoryLabel: "Machine Learning / Data Science",
    categories: ["AI & ML", "Python", "Machine Learning", "Data Science"],
    description:
      "A Machine Learning project focused on analyzing student-related data and predicting mental health risk categories.",
    longDescription:
      "MindScope is a Machine Learning and Data Science application designed to analyze student lifestyle, academic, and demographic indicators to predict mental health risk categories. Built in Python with Pandas, NumPy, and Scikit-learn, and surfaced through an interactive Streamlit interface for accessible exploration.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning", "Streamlit"],
    liveUrl: "https://jury-blanc.streamlit.app/",
    githubUrl: "https://github.com/MohamedOuzzat/Jury_Blanc",
    featured: true,
    color: "#22d3ee",
    year: "2026",
    role: "AI & Machine Learning Developer",
    image: "/images/projects/mindscope.jpg",
    highlights: [
      { label: "Year", value: "2026" },
      { label: "Domain", value: "ML / Data" },
      { label: "Core", value: "Scikit-learn" },
      { label: "UI", value: "Streamlit" },
    ],
    features: [
      {
        title: "Exploratory data analysis",
        desc: "Cleaning and analyzing student survey and behavioral features with Pandas and NumPy.",
      },
      {
        title: "Risk category prediction",
        desc: "Supervised classification pipeline built with Scikit-learn to predict mental health risk levels.",
      },
      {
        title: "Interactive Streamlit app",
        desc: "User-friendly web interface allowing real-time input and prediction visualization.",
      },
    ],
    architecture: [
      {
        title: "Data Pipeline",
        points: ["Data cleaning and missing-value handling", "Feature encoding and scaling", "Pandas & NumPy transformations"],
      },
      {
        title: "Modeling",
        points: ["Scikit-learn preprocessing pipeline", "Model training and cross-validation", "Risk category classification"],
      },
      {
        title: "Interface",
        points: ["Interactive Streamlit form inputs", "Prediction output & visual feedback"],
      },
    ],
    tech: [
      { name: "Python", use: "Core language for data processing and modeling." },
      { name: "Pandas", use: "Tabular dataset analysis and preprocessing." },
      { name: "NumPy", use: "Numerical computations and feature arrays." },
      { name: "Scikit-learn", use: "ML pipelines, classifiers, and evaluation." },
      { name: "Streamlit", use: "Interactive web app for testing predictions." },
    ],
    challenges: [
      "Handling heterogeneous categorical and numerical student indicators cleanly.",
      "Presenting predictive ML outputs clearly through an approachable web interface.",
    ],
    solutions: [
      "Structured preprocessing and classification steps inside reproducible Scikit-learn pipelines.",
      "Built a clean Streamlit dashboard translating model inputs into clear risk categories.",
    ],
    process: [
      { title: "Explore", desc: "Analyzed feature distributions and correlations in student data." },
      { title: "Prepare", desc: "Cleaned records and encoded categorical features with Pandas." },
      { title: "Train", desc: "Trained and evaluated classification models in Scikit-learn." },
      { title: "Deploy UI", desc: "Wrapped the inference pipeline into an interactive Streamlit app." },
    ],
    results: [
      { metric: "ML", label: "Supervised pipeline" },
      { metric: "Streamlit", label: "Interactive app" },
      { metric: "2026", label: "AI/ML Project" },
    ],
    codeSnippet: {
      tab: "mindscope_pipeline.py",
      lang: "python",
      lines: [
        "# MindScope — Scikit-learn inference",
        "import pandas as pd",
        "from sklearn.pipeline import Pipeline",
        "from sklearn.preprocessing import StandardScaler",
        "from sklearn.ensemble import RandomForestClassifier",
        "pipe = Pipeline([('scaler', StandardScaler()), ('clf', RandomForestClassifier())])",
      ],
    },
  },
  {
    slug: "skyfare",
    name: "Skyfare – Flight Price Predictor",
    tag: "AI & ML",
    categoryLabel: "Machine Learning / Regression",
    categories: ["AI & ML", "Machine Learning", "Python", "Next.js", "TypeScript"],
    description:
      "A web app that estimates Indian domestic flight fares with a Random Forest and shows when to book.",
    longDescription:
      "Skyfare predicts the price of an Indian domestic flight from the route, airline, cabin, stops, schedule and booking date. A Random Forest model trained on about 300,000 fares is served by a small Python API, and a Next.js interface prices each change live, compares cabins and plots the fare against the number of days before departure.",
    stack: ["Python", "scikit-learn", "Pandas", "Random Forest", "Next.js", "TypeScript"],
    liveUrl: "https://skyfare-ia.vercel.app/",
    githubUrl: "https://github.com/MohamedOuzzat/flight-price-m",
    featured: true,
    color: "#3b82f6",
    year: "2026",
    role: "Machine Learning Developer",
    image: "/images/projects/skyfare.jpg",
    gallery: [
      { src: "/images/projects/skyfare-booking.jpg", caption: "Fare by days before departure" },
      { src: "/images/projects/skyfare-business.jpg", caption: "Business class estimate and cabin comparison" },
    ],
    highlights: [
      { label: "Fares", value: "300k" },
      { label: "R² score", value: "0.985" },
      { label: "MAE", value: "₹1,310" },
      { label: "Model", value: "Forest" },
    ],
    features: [
      { title: "Live fare estimate", desc: "The price and its typical range update as the flight details change." },
      { title: "Booking window", desc: "A curve shows the predicted fare from 49 days to 1 day before departure." },
      { title: "Cabin comparison", desc: "Economy and Business estimates side by side for the same trip." },
      { title: "Input validation", desc: "The API rejects unknown values and impossible routes." },
    ],
    architecture: [
      { title: "Frontend", points: ["Next.js and TypeScript", "Server routes that call the model API", "Deployed on Vercel"] },
      { title: "API", points: ["Python standard-library HTTP server", "Predict, metadata and health endpoints"] },
      { title: "Model", points: ["scikit-learn Random Forest", "One-hot and ordinal encoded features", "Compact variant for small hosts"] },
    ],
    tech: [
      { name: "scikit-learn", use: "Model training and evaluation." },
      { name: "Pandas", use: "Data preparation and features." },
      { name: "Python", use: "Prediction API." },
      { name: "Next.js", use: "Interactive web interface." },
    ],
    challenges: [
      "Fitting the model on a host with limited memory.",
      "Turning a single price prediction into advice on when to book.",
    ],
    solutions: [
      "Trained a smaller forest with fewer trees and larger leaves, keeping a similar R² score.",
      "Predicted the fare for every day of the booking window and compared it with the chosen date.",
    ],
    process: [
      { title: "Explore", desc: "Analyzed the fare dataset in a notebook." },
      { title: "Train", desc: "Compared regression models and kept the Random Forest." },
      { title: "Serve", desc: "Built the prediction API and web interface, then deployed them." },
    ],
    results: [
      { metric: "0.985", label: "R² on test data" },
      { metric: "₹1,310", label: "Mean absolute error" },
      { metric: "300k", label: "Fares" },
    ],
    codeSnippet: {
      tab: "api/train_light.py",
      lang: "python",
      lines: [
        "# Skyfare — compact Random Forest",
        "model = RandomForestRegressor(n_estimators=40,",
        "                              min_samples_leaf=8, max_features=0.6)",
        "model.fit(Xtr, ytr)",
        "r2 = r2_score(yte, model.predict(Xte))",
      ],
    },
  },
  {
    slug: "roadvision-ai",
    name: "RoadVision AI – Road Object Detection",
    tag: "Computer Vision",
    categoryLabel: "Computer Vision / Deep Learning",
    categories: ["AI & ML", "Computer Vision", "Deep Learning", "Python"],
    description:
      "An object detection project using YOLOv9 to identify and classify road-related objects.",
    longDescription:
      "RoadVision AI applies modern Computer Vision and Deep Learning using YOLOv9 to detect and classify road-related objects in traffic scenes. Built with Python, the project focuses on multi-class localization and bounding-box recognition for road safety and scene understanding.",
    stack: ["Python", "YOLOv9", "Computer Vision", "Deep Learning"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/RoadVision-AI",
    featured: true,
    color: "#38bdf8",
    year: "2026",
    role: "Computer Vision Developer",
    image: "/images/projects/roadvision-ai.jpg",
    highlights: [
      { label: "Year", value: "2026" },
      { label: "Model", value: "YOLOv9" },
      { label: "Task", value: "Object Detection" },
      { label: "Domain", value: "Computer Vision" },
    ],
    features: [
      {
        title: "Road object detection",
        desc: "Multi-class detection and localization of road-related objects using YOLOv9.",
      },
      {
        title: "Bounding-box visualization",
        desc: "Clear visual annotation of detected classes and confidence scores on road scenes.",
      },
      {
        title: "Deep learning workflow",
        desc: "Python-based inference and dataset evaluation pipeline.",
      },
    ],
    architecture: [
      {
        title: "Input & Preprocessing",
        points: ["Road imagery preparation", "Label and class alignment for road objects"],
      },
      {
        title: "Detection Backbone",
        points: ["YOLOv9 architecture", "Bounding box regression & class prediction"],
      },
      {
        title: "Output",
        points: ["Annotated detection frames", "Class-level visual verification"],
      },
    ],
    tech: [
      { name: "Python", use: "Data handling, training scripts, and inference." },
      { name: "YOLOv9", use: "Single-stage real-time object detection model." },
      { name: "Computer Vision", use: "Visual scene understanding and localization." },
      { name: "Deep Learning", use: "Feature extraction and multi-class recognition." },
    ],
    challenges: [
      "Detecting road objects of varying scales and lighting conditions accurately.",
      "Balancing detection quality across multiple overlapping traffic classes.",
    ],
    solutions: [
      "Leveraged YOLOv9's programmable gradient information and multi-scale detection heads.",
      "Validated detection thresholds visually across diverse road scenarios.",
    ],
    process: [
      { title: "Prepare", desc: "Organized road scene datasets and target object classes." },
      { title: "Train", desc: "Configured YOLOv9 detection training and hyperparameters." },
      { title: "Evaluate", desc: "Reviewed detections and bounding-box alignment on test scenes." },
    ],
    results: [
      { metric: "YOLOv9", label: "Object detector" },
      { metric: "CV", label: "Road scene classes" },
      { metric: "2026", label: "Deep Learning" },
    ],
    codeSnippet: {
      tab: "detect_road.py",
      lang: "python",
      lines: [
        "# RoadVision AI — YOLOv9 detection",
        "from yolov9 import RoadDetector",
        "detector = RoadDetector(weights='yolov9-road.pt')",
        "detections = detector.predict(frame, conf=0.4)",
        "detector.render_boxes(frame, detections)",
      ],
    },
  },
  {
    slug: "ag-news-classification",
    name: "AG News – News Classification",
    tag: "NLP",
    categoryLabel: "NLP / Deep Learning",
    categories: ["AI & ML", "NLP", "Deep Learning", "Python"],
    description:
      "A Natural Language Processing project focused on classifying news articles into four categories: World, Sports, Business, and Sci/Tech.",
    longDescription:
      "AG News – News Classification is a Natural Language Processing and Deep Learning project that automatically categorizes news headlines and articles into four classes: World, Sports, Business, and Sci/Tech. It combines NLTK text preprocessing with TensorFlow neural text classification models.",
    stack: ["Python", "NLTK", "TensorFlow", "NLP", "Machine Learning", "Deep Learning"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    color: "#a78bfa",
    year: "2026",
    role: "NLP & Deep Learning Developer",
    highlights: [
      { label: "Year", value: "2026" },
      { label: "Classes", value: "4 Topics" },
      { label: "NLP", value: "NLTK" },
      { label: "DL", value: "TensorFlow" },
    ],
    features: [
      {
        title: "Text preprocessing with NLTK",
        desc: "Tokenization, stopword removal, and normalization of raw news text.",
      },
      {
        title: "4-class categorization",
        desc: "Predicts World, Sports, Business, and Sci/Tech news categories.",
      },
      {
        title: "TensorFlow neural classifier",
        desc: "Sequence embedding and classification network trained on AG News articles.",
      },
    ],
    architecture: [
      {
        title: "Text Cleaning",
        points: ["NLTK tokenization and stopword filtering", "Vocabulary indexing and padding"],
      },
      {
        title: "Neural Model",
        points: ["TensorFlow embedding & classification layers", "Multi-class softmax output (4 classes)"],
      },
    ],
    tech: [
      { name: "Python", use: "Pipeline orchestration and training scripts." },
      { name: "NLTK", use: "Natural language tokenization and preprocessing." },
      { name: "TensorFlow", use: "Deep learning text classification model." },
      { name: "NLP", use: "Text representation and topic categorization." },
    ],
    challenges: [
      "Handling noisy text tokens and overlapping vocabulary between Business and Sci/Tech articles.",
      "Designing a compact text pipeline that generalizes across unseen headlines.",
    ],
    solutions: [
      "Normalized articles consistently using NLTK preprocessing before vectorization.",
      "Trained and evaluated sequence classification models in TensorFlow across all four target classes.",
    ],
    process: [
      { title: "Preprocess", desc: "Cleaned and tokenized AG News text with NLTK." },
      { title: "Vectorize", desc: "Built vocabulary indices and padded sequence inputs." },
      { title: "Train", desc: "Trained TensorFlow multi-class classifier across 4 categories." },
    ],
    results: [
      { metric: "4", label: "News categories" },
      { metric: "NLTK", label: "+ TensorFlow" },
      { metric: "2026", label: "NLP Project" },
    ],
    codeSnippet: {
      tab: "classify_news.py",
      lang: "python",
      lines: [
        "# AG News — 4-class NLP classifier",
        "CLASSES = ['World', 'Sports', 'Business', 'Sci/Tech']",
        "tokens = nltk.word_tokenize(article.lower())",
        "probs = model.predict(vectorize(tokens))",
        "label = CLASSES[probs.argmax()]",
      ],
    },
  },
  {
    slug: "electricity-consumption-forecasting",
    name: "Electricity Consumption Forecasting",
    tag: "AI & ML",
    categoryLabel: "Time Series / Machine Learning / Cloud",
    categories: ["AI & ML", "Machine Learning", "Python", "Azure"],
    description:
      "A time-series forecasting project focused on analyzing historical electricity consumption and predicting future demand.",
    longDescription:
      "Electricity Consumption Forecasting combines cloud data orchestration with time-series Machine Learning to analyze historical power usage patterns and forecast future demand. Using Azure Data Factory alongside Python, Pandas, and Scikit-learn, the workflow transforms raw consumption logs into predictive demand models.",
    stack: ["Python", "Pandas", "Scikit-learn", "Azure Data Factory"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/consommation_electrique",
    featured: true,
    color: "#22d3ee",
    year: "2026",
    role: "ML & Data Engineering Developer",
    image: "/images/projects/electricity-consumption-forecasting.jpg",
    highlights: [
      { label: "Year", value: "2026" },
      { label: "Domain", value: "Time Series" },
      { label: "Cloud", value: "Azure ADF" },
      { label: "Model", value: "Scikit-learn" },
    ],
    features: [
      {
        title: "Cloud data ingestion",
        desc: "Automated ingestion and transformation pipelines orchestrated with Azure Data Factory.",
      },
      {
        title: "Temporal feature engineering",
        desc: "Lag features, rolling windows, and calendar patterns engineered in Pandas.",
      },
      {
        title: "Demand forecasting",
        desc: "Scikit-learn regression models predicting upcoming electricity consumption.",
      },
    ],
    architecture: [
      {
        title: "Cloud Orchestration",
        points: ["Azure Data Factory ETL pipelines", "Structured historical consumption storage"],
      },
      {
        title: "Time-Series ML",
        points: ["Pandas resampling and lag features", "Scikit-learn forecasting models"],
      },
    ],
    tech: [
      { name: "Python", use: "Forecasting pipeline and evaluation scripts." },
      { name: "Pandas", use: "Time-series indexing, resampling, and lag features." },
      { name: "Scikit-learn", use: "Regression and forecasting model training." },
      { name: "Azure Data Factory", use: "Cloud ETL and data pipeline orchestration." },
    ],
    challenges: [
      "Capturing daily and seasonal demand cycles in historical consumption data.",
      "Preventing temporal data leakage when engineering lag features.",
    ],
    solutions: [
      "Used chronological train/test splits and time-aware rolling window features in Pandas.",
      "Automated dataset preparation through Azure Data Factory pipelines.",
    ],
    process: [
      { title: "Ingest", desc: "Connected historical consumption datasets via Azure Data Factory." },
      { title: "Engineer", desc: "Built temporal and lag features using Pandas." },
      { title: "Forecast", desc: "Trained and validated Scikit-learn demand prediction models." },
    ],
    results: [
      { metric: "Time Series", label: "Demand forecast" },
      { metric: "Azure", label: "Data Factory" },
      { metric: "2026", label: "ML + Cloud" },
    ],
    codeSnippet: {
      tab: "forecast_demand.py",
      lang: "python",
      lines: [
        "# Time-series demand forecasting",
        "df['lag_24h'] = df['kwh'].shift(24)",
        "df['rolling_7d'] = df['kwh'].rolling(168).mean()",
        "model.fit(X_train, y_train)",
        "forecast = model.predict(X_test)",
      ],
    },
  },
  {
    slug: "chestscan-ai",
    name: "ChestScan AI – Pneumonia Detection",
    tag: "Computer Vision",
    categoryLabel: "Deep Learning / Medical Image Classification",
    categories: ["AI & ML", "Computer Vision", "Deep Learning", "Python"],
    description:
      "A Computer Vision project using Convolutional Neural Networks and transfer learning to classify chest X-ray images into NORMAL and PNEUMONIA categories.",
    longDescription:
      "ChestScan AI explores medical image classification by applying Convolutional Neural Networks (CNNs) and transfer learning with MobileNetV2 in TensorFlow and Keras to classify chest X-ray radiographs into NORMAL and PNEUMONIA categories.",
    stack: ["Python", "TensorFlow", "Keras", "CNN", "MobileNetV2"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/ChestScan_AI",
    featured: true,
    color: "#6366f1",
    year: "2026",
    role: "Deep Learning Developer",
    highlights: [
      { label: "Year", value: "2026" },
      { label: "Backbone", value: "MobileNetV2" },
      { label: "Classes", value: "2 (Normal/Pneumonia)" },
      { label: "Stack", value: "TF / Keras" },
    ],
    features: [
      {
        title: "Transfer learning with MobileNetV2",
        desc: "Pretrained convolutional backbone fine-tuned for chest X-ray classification.",
      },
      {
        title: "Binary medical classification",
        desc: "Classifies chest radiographs into NORMAL and PNEUMONIA categories.",
      },
      {
        title: "Image augmentation",
        desc: "Normalized X-ray input pipelines built with TensorFlow and Keras.",
      },
    ],
    architecture: [
      {
        title: "Input Pipeline",
        points: ["Image resizing & pixel normalization", "Training augmentation for generalization"],
      },
      {
        title: "CNN Model",
        points: ["MobileNetV2 transfer learning base", "Global pooling & binary classification head in Keras"],
      },
    ],
    tech: [
      { name: "Python", use: "Model training, preprocessing, and evaluation." },
      { name: "TensorFlow", use: "Deep learning runtime and image data pipelines." },
      { name: "Keras", use: "Transfer learning model assembly and fine-tuning." },
      { name: "CNN", use: "Spatial feature extraction from X-ray scans." },
      { name: "MobileNetV2", use: "Lightweight pretrained vision backbone." },
    ],
    challenges: [
      "Generalizing across varying chest X-ray contrast and exposure levels.",
      "Avoiding overfitting on medical image training splits.",
    ],
    solutions: [
      "Applied transfer learning from MobileNetV2 with frozen base layers followed by fine-tuning.",
      "Used image normalization and augmentation inside the Keras pipeline.",
    ],
    process: [
      { title: "Prepare", desc: "Structured NORMAL and PNEUMONIA X-ray splits and preprocessing." },
      { title: "Build", desc: "Assembled CNN transfer-learning model using MobileNetV2 in Keras." },
      { title: "Evaluate", desc: "Assessed binary classification behavior on validation radiographs." },
    ],
    results: [
      { metric: "CNN", label: "MobileNetV2" },
      { metric: "2 Classes", label: "NORMAL / PNEUMONIA" },
      { metric: "2026", label: "Medical Vision" },
    ],
    codeSnippet: {
      tab: "chestscan_model.py",
      lang: "python",
      lines: [
        "# ChestScan AI — Transfer Learning",
        "base = tf.keras.applications.MobileNetV2(include_top=False, weights='imagenet')",
        "base.trainable = False",
        "x = tf.keras.layers.GlobalAveragePooling2D()(base.output)",
        "out = tf.keras.layers.Dense(1, activation='sigmoid')(x)",
      ],
    },
  },
  {
    slug: "easycoloc",
    name: "EasyColoc",
    tag: "Full-Stack",
    categoryLabel: "Full-Stack Web Application",
    categories: ["Full-Stack", "Laravel", "PHP", "MySQL"],
    description:
      "Shared housing platform with automatic balance calculation, email-token invitations, reputation scoring and an admin dashboard.",
    longDescription:
      "EasyColoc is a full-stack web application built with Laravel that simplifies shared housing management. It lets roommates track shared expenses, calculate balances automatically, and manage reimbursements transparently — eliminating manual math with a clear view of who owes whom.",
    stack: ["Laravel", "PHP", "Tailwind CSS", "MySQL", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/EasyColoc",
    featured: false,
    color: "#a78bfa",
    year: "2025",
    role: "Full-Stack Developer",
    highlights: [
      { label: "Balance", value: "Auto" },
      { label: "Invites", value: "Email tokens" },
      { label: "Reputation", value: "Scored" },
      { label: "Admin", value: "Dashboard" },
    ],
    features: [
      { title: "Secure authentication", desc: "User authentication and household profile management." },
      { title: "Household management", desc: "Create and manage a shared house with member roles." },
      { title: "Email-token invites", desc: "Invite roommates via secure single-use tokens." },
      { title: "Auto balance & settlement", desc: "Balances and debts computed automatically." },
    ],
    architecture: [
      { title: "Frontend", points: ["Server-rendered Blade views", "Tailwind CSS responsive UI", "Interactive JavaScript updates"] },
      { title: "Backend", points: ["Laravel MVC & settlement logic", "Token-based household invites", "Admin middleware"] },
      { title: "Data", points: ["MySQL relational database", "Eloquent ORM relations and migrations"] },
    ],
    tech: [
      { name: "Laravel", use: "MVC framework, auth, and business logic." },
      { name: "PHP", use: "Server-side settlement and household logic." },
      { name: "Tailwind CSS", use: "Clean, responsive interface." },
      { name: "MySQL", use: "Households, expenses, splits, and users." },
    ],
    challenges: [
      "Computing minimal settlement transactions across multiple roommates.",
      "Keeping balances consistent when expenses are logged or settled.",
    ],
    solutions: [
      "Implemented a simplified-debt settlement algorithm matching net creditors and debtors.",
      "Wrapped balance updates inside database transactions for consistency.",
    ],
    process: [
      { title: "Design", desc: "Mapped the shared-housing workflow and relational schema." },
      { title: "Build", desc: "Implemented households, expense tracking, invites, and settlement." },
    ],
    results: [
      { metric: "Auto", label: "Debt settlement" },
      { metric: "Laravel", label: "+ MySQL" },
    ],
    codeSnippet: {
      tab: "SettlementService.php",
      lang: "php",
      lines: [
        "// Simplified-debt settlement",
        "function settle(array $balances): array {",
        "  $tx = [];",
        "  $pos = collect($balances)->where('amount', '>', 0);",
        "  $neg = collect($balances)->where('amount', '<', 0);",
        "  return $tx;",
        "}",
      ],
    },
  },
  {
    slug: "watchlist-movie-tracker",
    name: "WatchList — Movie Tracker",
    tag: "Frontend",
    categoryLabel: "Frontend Application",
    categories: ["Frontend", "React", "TypeScript"],
    description:
      "Movie tracker with token-based authentication, custom collections, and full CRUD on movies and lists.",
    longDescription:
      "WatchList is a responsive Movie Tracker web application built with React and TypeScript. It helps users organize personal movie watchlists and custom collections, backed by a REST API with token-based authentication.",
    stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/Movie_Tracker",
    featured: false,
    color: "#f43f5e",
    year: "2025",
    role: "Frontend Developer",
    highlights: [
      { label: "Stack", value: "React + TS" },
      { label: "Auth", value: "Token-based" },
      { label: "UI", value: "Responsive" },
    ],
    features: [
      { title: "Watchlist management", desc: "Maintain personal movie watchlists with full CRUD support." },
      { title: "Custom collections", desc: "Organize movies into personalized lists and categories." },
      { title: "Protected routes", desc: "Authenticated views guarded on the client." },
    ],
    architecture: [
      { title: "Frontend", points: ["React + TypeScript", "Tailwind CSS responsive UI", "Protected client routes"] },
      { title: "Integration", points: ["REST API integration", "Bearer token persistence"] },
    ],
    tech: [
      { name: "React", use: "Component-driven UI and state." },
      { name: "TypeScript", use: "Type-safe frontend codebase." },
      { name: "Tailwind CSS", use: "Responsive styling." },
    ],
    challenges: [
      "Keeping authentication state and API error handling consistent across screens.",
    ],
    solutions: [
      "Centralized API request handling and route guards around stored auth tokens.",
    ],
    process: [
      { title: "Build", desc: "Implemented auth, watchlist CRUD, and custom collections." },
    ],
    results: [
      { metric: "React", label: "+ TypeScript" },
      { metric: "CRUD", label: "Watchlist & lists" },
    ],
    codeSnippet: {
      tab: "lib/api.ts",
      lang: "typescript",
      lines: [
        "// Authenticated API request helper",
        "const token = localStorage.getItem('token');",
        "if (token) headers.Authorization = `Bearer ${token}`;",
      ],
    },
  },
  {
    slug: "municipal-library",
    name: "Municipal Library",
    tag: "Full-Stack",
    categoryLabel: "Full-Stack Web Application",
    categories: ["Full-Stack", "Laravel", "PHP", "MySQL"],
    description:
      "MVC library system with book and member CRUD, loan and return tracking, soft deletes and librarian auth.",
    longDescription:
      "The Municipal Library Management System is a full-stack Laravel MVC application enabling librarians to manage books, members, borrowings, and returns through a clean, responsive interface backed by MySQL.",
    stack: ["Laravel", "PHP", "Tailwind CSS", "MySQL", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/Biblioth-que-Municipale",
    featured: false,
    color: "#34d399",
    year: "2025",
    role: "Full-Stack Developer",
    highlights: [
      { label: "Architecture", value: "MVC" },
      { label: "Loans", value: "Tracked" },
      { label: "Recovery", value: "Soft deletes" },
    ],
    features: [
      { title: "Book & member CRUD", desc: "Catalog and member administration for library staff." },
      { title: "Borrowing workflow", desc: "Issue loans and track returns cleanly." },
      { title: "Soft deletes", desc: "Recoverable catalog deletions to protect records." },
    ],
    architecture: [
      { title: "MVC", points: ["Resource controllers & validation", "Blade + Tailwind CSS views", "MySQL + Eloquent ORM"] },
    ],
    tech: [
      { name: "Laravel", use: "MVC framework, auth, and routing." },
      { name: "PHP", use: "Backend logic." },
      { name: "MySQL", use: "Catalog and loan persistence." },
    ],
    challenges: ["Keeping loan/return status synchronized with catalog availability."],
    solutions: ["Modeled loans with explicit state validation and Eloquent relations."],
    process: [{ title: "Build", desc: "Designed schema and delivered MVC CRUD + loan tracking." }],
    results: [{ metric: "MVC", label: "Laravel + MySQL" }],
    codeSnippet: {
      tab: "BookController.php",
      lang: "php",
      lines: [
        "// Book archiving with soft deletes",
        "public function destroy(Book $book) {",
        "  $book->delete();",
        "  return redirect()->route('books.index');",
        "}",
      ],
    },
  },
  {
    slug: "oop-payment-system",
    name: "OOP Payment System",
    tag: "Backend",
    categoryLabel: "Backend / Object-Oriented PHP",
    categories: ["Backend", "PHP", "MySQL"],
    description:
      "PHP 8 OOP payment workflow with polymorphic payment methods, PDO prepared statements and layered architecture.",
    longDescription:
      "An Object-Oriented PHP 8 application simulating a modular digital payment workflow using interfaces, polymorphism, custom validation exceptions, and PDO prepared statements against MySQL.",
    stack: ["PHP", "MySQL", "REST APIs"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/Syst-me-de-Paiement",
    featured: false,
    color: "#818cf8",
    year: "2025",
    role: "Backend Developer",
    highlights: [
      { label: "Paradigm", value: "OOP" },
      { label: "Queries", value: "PDO Prepared" },
      { label: "Language", value: "PHP 8" },
    ],
    features: [
      { title: "Polymorphic payment strategies", desc: "Extensible interface supporting multiple payment methods." },
      { title: "Prepared SQL", desc: "PDO prepared statements preventing SQL injection." },
    ],
    architecture: [
      { title: "Domain & Data", points: ["Domain entities & interfaces", "PDO repositories with MySQL"] },
    ],
    tech: [
      { name: "PHP", use: "Object-oriented domain and strategy logic." },
      { name: "MySQL", use: "Relational persistence via PDO." },
    ],
    challenges: ["Supporting multiple payment methods without coupling core order logic."],
    solutions: ["Applied interface-based strategy polymorphism."],
    process: [{ title: "Model", desc: "Designed domain classes and PDO data layer." }],
    results: [{ metric: "OOP", label: "Layered PHP 8" }],
    codeSnippet: {
      tab: "PaymentProcessor.php",
      lang: "php",
      lines: [
        "interface PaymentMethod {",
        "  public function pay(float $amount): void;",
        "}",
      ],
    },
  },
  {
    slug: "digital-garden",
    name: "Digital Garden",
    tag: "Full-Stack",
    categoryLabel: "Full-Stack Web Application",
    categories: ["Full-Stack", "PHP", "MySQL"],
    description:
      "Personal knowledge workspace where notes are organized into colorful themes with secure authentication and filtering.",
    longDescription:
      "Digital Garden is a personal knowledge workspace built with PHP 8 and MySQL, enabling users to organize notes into themed collections with session-based authentication, filtering, and prepared SQL queries.",
    stack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/MohamedOuzzat/Digital-Garden",
    featured: false,
    color: "#4ade80",
    year: "2025",
    role: "Full-Stack Developer",
    highlights: [
      { label: "Security", value: "Prepared SQL" },
      { label: "Scope", value: "Private" },
    ],
    features: [
      { title: "Themed notes CRUD", desc: "Create, filter, and organize notes under custom color themes." },
      { title: "Session security", desc: "User-scoped queries with prepared SQL statements." },
    ],
    architecture: [
      { title: "Full-Stack", points: ["HTML5 / CSS3 / JS frontend", "PHP 8 + MySQL prepared statements"] },
    ],
    tech: [
      { name: "PHP", use: "Server-side authentication and CRUD." },
      { name: "MySQL", use: "Normalized users, themes, and notes storage." },
      { name: "HTML5", use: "Semantic markup." },
      { name: "CSS3", use: "Responsive layout and theme accents." },
    ],
    challenges: ["Isolating each user's notes and filtering across themes cleanly."],
    solutions: ["Scoped parameterized SQL queries to the authenticated user ID."],
    process: [{ title: "Build", desc: "Implemented auth, theme CRUD, and note filtering." }],
    results: [{ metric: "PHP 8", label: "+ MySQL" }],
    codeSnippet: {
      tab: "notes/filter.php",
      lang: "php",
      lines: [
        "$stmt = $mysqli->prepare('SELECT * FROM notes WHERE user_id = ?');",
        "$stmt->bind_param('i', $userId);",
        "$stmt->execute();",
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}