# 🚀 Aditya Sharma – AI/ML Engineer Portfolio

My personal portfolio website, built with **Next.js 14** and **SCSS** and deployed on **Vercel**.
I'm an AI/ML Engineer building computer vision solutions for defence drone systems: YOLO-based object detection, dataset engineering, model evaluation and field validation. This site covers my experience, projects, education, skills and a contact form.

🌐 **Live Site**: [Click to Visit](https://portfolio-ecru-theta-v0d8mgltw0.vercel.app)
💼 **LinkedIn**: [adityasharma200118](https://www.linkedin.com/in/adityasharma200118)
📧 **Email**: aditya.18@outlook.in

---

## 👨‍💻 About Me

- **Executive Systems Engineer** at Prakhar Software Solutions Limited (Apr 2026 – Present): YOLO pipelines for drone surveillance, D-TRAS enhancements from Army field feedback, and AI/ML training for Navy cadets.
- **Data Analytics Intern** at VIOS Data Analytics (Sep 2025 – Nov 2025)
- **B.Tech in CSE (AI & ML)**, Ajay Kumar Garg Engineering College, Ghaziabad (2023 – 2026)

**Skills:** Python, Java, SQL, JavaScript · Scikit-learn · YOLO, TensorFlow, OpenCV · FastAPI, Flask · React.js · PostgreSQL, MySQL · Pandas, NumPy · Git, Docker, Render, Vercel

---

## 🧪 Featured Projects

| Project | Stack | Links |
| --- | --- | --- |
| **StockMind**: AI-powered inventory management with ARIMA demand forecasting | React, FastAPI, PostgreSQL, statsmodels, JWT | [GitHub](https://github.com/adityasharma18/AI-Invenventory-Management-System) · [Live Demo](https://frontend-lac-ten-4hwsmurefq.vercel.app) |
| **Concrete Crack Detection**: CNN that classifies concrete surface images as crack / no crack (99.2% test accuracy), with image upload and live camera capture | TensorFlow (Keras), TensorFlow Lite, FastAPI | [GitHub](https://github.com/adityasharma18/Concrete-Crack-Detection) · [Live Demo](https://concrete-crack-detection.onrender.com/) |
| **Restaurant Rating Predictor**: predicts Zomato restaurant ratings (test RMSE 1.43) | Flask, scikit-learn, Pandas | [GitHub](https://github.com/adityasharma18/Restraunt_Rating_Predictor) · [Live Demo](https://restraunt-rating-predictor.onrender.com/) |

---

## 📌 Site Features

- ⚡ Built with the **Next.js App Router**
- 🎨 Custom UI with **SCSS** and light/dark mode
- 💼 Experience, Projects, Education and Technical Skills sections
- 📄 Downloadable resume
- 📬 **Contact form** using [EmailJS](https://www.emailjs.com/)
- 📱 Fully responsive design
- 🚀 Hosted on [Vercel](https://vercel.com)

---

## 🛠️ Run Locally

```bash
npm install
cp .env.example .env.local   # then fill in your EmailJS keys
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template ID (uses `{{name}}`, `{{email}}`, `{{message}}`) |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |

When deploying, add the same variables in your Vercel project settings.

---

## 📁 Folder Structure

```
app/          Pages (home, about, resume, contact)
components/   UI components
data/         Site content: profile, experience, projects, education, skills, contact
public/       Images, styles and the resume PDF
```
