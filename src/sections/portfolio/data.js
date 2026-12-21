import FCMS from "../../assets/FCMS.jpg";
import FixIT from "../../assets/FixIT.jpg";
import LCSG from "../../assets/LCSG.png";
import AuriSign from "../../assets/AuriSign.jpg";
import BytesandBites from "../../assets/bytes_bites.jpg";
import NudgeRX from "../../assets/NudgeRX.jpg";
import Turno from "../../assets/Turno.png";
import Larga from "../../assets/Larga.png";

const data = [
  {
    id: 8,
    category: "web",
    image: Larga,
    title: "Larga — AI Provincial Commute Forecaster",
    skills: [
      "Python",
      "FastAPI",
      "LightGBM",
      "SHAP",
      "MongoDB Atlas",
      "GitHub Actions",
      "React",
      "Tailwind CSS",
      "PWA",
    ],
    description:
      "An AI-powered travel-time, crowd, and Victory Liner trip forecaster for Pangasinan ↔ Metro Manila commuters, backed by an automated traffic/weather pipeline and SHAP explanations.",
    role: "Full-Stack & ML Developer",
    date: "December 2026",
    status: "Soon",
  },
  {
    id: 7,
    category: "web",
    image: Turno,
    title: "Turno — Shared Living & Chore Rotation Hub",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "Figma"],
    description:
      "A full-stack shared living hub with auto-rotating chores, a shared supplies restock radar, and a digital fridge notice board for roommates.",
    role: "Full-Stack Developer & UI/UX Designer",
    date: "November - December 2026",
    liveLink: "https://turno-hub.vercel.app/",
  },
  {
    id: 1,
    category: "mobile",
    image: AuriSign,
    title: "AuriSign",
    skills: ["Flutter", "WebView", "Figma", "Gamification"],
    description:
      "A gamified sign language learning platform that fosters inclusive communication through interactive lessons, daily streak tracking, and a rewarding achievement system.",
    role: "Mobile Developer & UI/UX Designer",
    date: "December 2025 - October 2026",
    apkLink:
      "https://github.com/shizuiixui/auri_sign/releases/download/v1.0.0/AuriSign.apk",
  },
  {
    id: 2,
    category: "mobile",
    image: NudgeRX,
    title: "NudgeRX",
    skills: ["Flutter", "Supabase", "Figma", "AI Integration"],
    description:
      "An AI-powered medication management companion that simplifies daily health routines through automated dose reminders, a digital prescription inventory, and smart camera-based schedule logging.",
    role: "Mobile & Backend Developer | AI Integration",
    date: "May 2026 - August 2026",
    apkLink:
      "https://drive.google.com/uc?export=download&id=1eSI7M7hLI7i3gTGaujVn4WX0V_OfpVWt",
  },
  {
    id: 3,
    category: "mobile",
    image: BytesandBites,
    title: "Bytes & Bites",
    skills: ["Flutter", "Hive", "Figma", "Offline-First"],
    description:
      "An offline-first personal finance and inventory ecosystem that simplifies resource management through real-time expense tracking, automated subscription alerts, and a reactive stock monitoring system.",
    role: "Mobile Developer & UI/UX Designer",
    date: "March 2026 - April 2026",
    apkLink:
      "https://github.com/shizuiixui/Bytes-Bites/releases/latest/download/Bytes.Bites.apk",
  },
  {
    id: 4,
    category: "mobile",
    image: FixIT,
    title: "FixIt – PHINMA-Upang Campus Maintenance System",
    skills: ["Flutter", "PostgreSQL", "Figma"],
    description:
      "A web and mobile platform for reporting and tracking campus maintenance issues with real-time updates and admin dashboards.",
    role: "Mobile Developer & UI/UX Designer",
    date: "July 2025 - November 2025",
  },
  {
    id: 5,
    category: "mobile",
    image: FCMS,
    title: "Fitness Club Management System",
    skills: ["Kotlin", "XML", "Figma"],
    description:
      "A smart management system for gyms featuring dashboards, trainer scheduling, QR check-ins, and inventory tracking.",
    role: "Mobile UI/UX Designer",
    date: "December 2024 - March 2025",
  },
  {
    id: 6,
    category: "web",
    image: LCSG,
    title: "Luca’s Sanctuary & Cawa’s Gang Pet Adoption System",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Figma"],
    description:
      "A pet adoption system with ML-powered pet recommendations and profile matching quiz.",
    role: "Project Manager & Frontend Developer",
    date: "October 2025 - November 2025",
  },
];

export default data;
