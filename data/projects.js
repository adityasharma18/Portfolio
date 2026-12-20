export const experiences = [
  {
    id: 1,
    bgClass: "bg-prink",
    session: "Apr 2026 – Present",
    role: "Executive Systems Engineer",
    company: "Prakhar Software Solutions Limited",
    points: [
      "Developed and optimized YOLO-based object detection pipelines for drone surveillance applications, covering dataset annotation, preprocessing, augmentation, and model evaluation.",
      "Implemented and validated D-TRAS (Drone Threat Rating and Assessment System) enhancements based on Army field feedback, improving operational usability through iterative testing.",
      "Coordinated Drone Kill System demonstrations for Army Air Defence (AAD), showcasing interceptor and hostile drone capabilities.",
      "Delivered AI/ML training to Navy cadets on YOLO object detection, dataset preparation and model training.",
      "Coordinated Agri Drone Type Certification activities across technical teams and stakeholders.",
    ],
  },
  {
    id: 2,
    bgClass: "bg-catkrill",
    session: "Sep 2025 – Nov 2025",
    role: "Data Analytics Intern",
    company: "VIOS Data Analytics",
    points: [
      "Analyzed Airbnb listing data to identify pricing drivers using Python, ML models and data visualization.",
      "Analyzed Netflix content trends with Python and data visualization to derive actionable business insights.",
    ],
  },
];

export const Projects = [
  {
    id: 1,
    bgClass: "bg-catkrill",
    title: "StockMind: AI-Powered Inventory Management System",
    stack: "React, FastAPI, PostgreSQL, ARIMA (statsmodels), JWT",
    github:
      "https://github.com/adityasharma18/AI-Invenventory-Management-System",
    demo: "https://frontend-lac-ten-4hwsmurefq.vercel.app",
    points: [
      "Developed and deployed a full-stack inventory management platform using React and FastAPI, integrating REST APIs for product management, orders, suppliers, demand forecasting, and analytics.",
      "Built ARIMA demand forecasting with automatic order selection (AIC), seasonal ARIMA for 24+ months of history and an exponential-smoothing fallback for short histories; shows 95% confidence intervals and reorder points.",
      "Implemented role-based JWT access (Admin/Manager/Staff/Viewer) with bcrypt hashing, email verification and OTP password reset.",
      "Added bulk CSV import with row-level error reports, low-stock and dead-stock alerts, and a KPI analytics dashboard.",
    ],
  },
  {
    id: 3,
    bgClass: "bg-prink",
    title: "Concrete Crack Detection",
    stack: "TensorFlow (Keras), CNN, TensorFlow Lite, FastAPI, HTML/JS, Render",
    github: "https://github.com/adityasharma18/Concrete-Crack-Detection",
    demo: "https://concrete-crack-detection.onrender.com/",
    points: [
      "Trained a CNN in TensorFlow/Keras on 40,000 concrete surface images (24k train / 8k validation / 8k test), reaching 99.2% test accuracy and catching 99.6% of cracks.",
      "Built and deployed a FastAPI web app that predicts from an uploaded image or a live camera capture, showing the verdict, crack probability, history and a PDF report.",
      "Converted the model to TensorFlow Lite (9.7 MB, no accuracy loss) and served it with LiteRT, cutting server memory from 778 MB to 143 MB so it runs on Render's free tier.",
    ],
  },
  {
    id: 2,
    bgClass: "bg-catkrill",
    title: "Restaurant Rating Predictor",
    stack: "Flask, scikit-learn, Pandas, HTML/CSS, Render",
    github: "https://github.com/adityasharma18/Restraunt_Rating_Predictor",
    demo: "https://restraunt-rating-predictor.onrender.com/",
    points: [
      "Built and deployed a Flask web app that predicts restaurant ratings from the Zomato dataset.",
      "Performed feature engineering, preprocessing and regression model evaluation (test RMSE: 1.43).",
    ],
  },
];
