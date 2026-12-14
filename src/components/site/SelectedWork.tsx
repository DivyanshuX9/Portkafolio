import { Reveal } from "./Reveal";

import gaitThumbnailImg from "@/assests/gait-thumbnail.png";
import poseEnsembleImg from "@/assests/pose-ensemble.png";
import ridehubImg from "@/assests/ridehub-img.jpg";

type Project = {
  num: string;
  year: string;
  tag: string;
  category: "swe" | "ai" | "security" | "ds";
  name: string;
  summary: string;
  stack: string[];
  metric: { value: string; label: string };
  github: string;
  liveUrl?: string;
  image: string;
  side: "left" | "right";
  note?: string;
  blogSlug?: string;
};

const allProjectsList: Project[] = [
  {
    num: "01",
    year: "2026",
    tag: "Applied AI · Biomechanics R&D",
    category: "ai",
    name: "AI Enabled Monocular Gait Analysis",
    summary:
      "Clinical gait assessment system operating on standard single-camera video to evaluate neurological gait conditions (Cerebral Palsy, Stroke, Myopathic, Normal). Integrates YOLOv8 + ByteTrack tracking, 147-D pelvic-scaled kinematic pose features, and 28-D RAFT dense optical flow into dilated Temporal Convolutional Networks (TCN) reaching 70.7% balanced accuracy with SPARC smoothness profiling under strict video-grouped cross-validation.",
    stack: ["PyTorch", "YOLOv8", "MediaPipe", "RAFT Optical Flow", "TCN"],
    metric: { value: "70.7%", label: "Balanced Accuracy" },
    github: "https://github.com/DivyanshuX9",
    image: gaitThumbnailImg,
    side: "left",
    note: "Co-authored with Debeshi Sen (23BDS1055), guided by Dr. Pavithra L K, VIT Chennai",
    blogSlug: "/blog/ai-enabled-monocular-gait-analysis",
  },
  {
    num: "02",
    year: "2026",
    tag: "Computer Vision · Pose Ensemble",
    category: "ai",
    name: "Lower-Body Pose Estimation Ensemble",
    summary:
      "Audited and rebuilt a lower-body clinical pose tracking pipeline on Kaggle Cloud GPU. Replaced a lagged +13-frame setup with True Zero-Sync, introduced an automated validation ranking gate that discards outlier MediaPipe detections, and fused YOLOv8m, YOLOv8n, and MoveNet Thunder into a Top-3 precision-weighted ensemble reaching 98.8% PCK@0.20 (98.38% across 5 unseen blind-test subjects), cutting knee RMSE by 52% and ankle RMSE by 65%.",
    stack: ["PyTorch", "YOLOv8-Pose", "MoveNet Thunder", "5-Fold & LOSO CV", "Kaggle GPU"],
    metric: { value: "98.8%", label: "PCK@0.20 (98.38% Blind)" },
    github: "https://www.kaggle.com/code/divyanshux9/gait-pose-ensemble-and-test",
    image: poseEnsembleImg,
    side: "right",
    note: "Verified across 17 subjects and 5 blind-test subjects with bootstrap CIs",
  },
  {
    num: "03",
    year: "2026",
    tag: "AIOps · Multi-Agent Log Intelligence",
    category: "ds",
    name: "LogPulse (LogAgent) — Predictive Incident Intelligence",
    summary:
      "Local-first predictive incident intelligence platform built for the Bosch Hackathon. Ingests OpenStack, Hadoop, Proxifier, and custom logs via Drain3 template mining, detects time-window anomalies with Isolation Forest and failure forecasting, correlates root-cause graphs in NetworkX, and runs 5 specialized AIOps agents with mutex-locked sequential local LLMs (qwen3:1.7b + gemma3:1b via Ollama for 4 GB VRAM) plus FastAPI, SQLite, and a Streamlit/Plotly dashboard.",
    stack: ["Python", "Drain3", "Isolation Forest", "NetworkX", "Ollama", "FastAPI", "Streamlit"],
    metric: { value: "5 Agents", label: "Local-First AIOps" },
    github: "https://github.com/DivyanshuX9/LogAgent",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    side: "left",
    note: "Verified with 15/15 passing pytest unit & integration tests",
  },
  {
    num: "04",
    year: "2026",
    tag: "Full-Stack · Geospatial Microservices",
    category: "swe",
    name: "Onplot — Real-Estate Location Intelligence",
    summary:
      "Microservices location intelligence platform for urban land and cadastral exploration in Lucknow corridors. Pairs a Next.js 16 + React 19 dual-theme spatial HUD (MapLibre, Leaflet, Google Maps, Turf.js) with 4 Python FastAPI services (API Gateway, Property, Inquiry, Geo) backed by PostgreSQL/PostGIS, UP Bhulekh cadastral records (Khasra/Khatauni & circle rates), and an algorithmic Best Match Score (0–100%) engine.",
    stack: ["Next.js 16", "React 19", "FastAPI", "PostGIS", "MapLibre", "Docker"],
    metric: { value: "4 Services", label: "FastAPI + PostGIS" },
    github: "https://github.com/DivyanshuX9/Onplot",
    image:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
    side: "right",
  },
  {
    num: "05",
    year: "2025 — 2026",
    tag: "Healthcare · LangChain & Cloudflare RAG",
    category: "ai",
    name: "NABHA Health (NabhaSIH)",
    summary:
      "Low-bandwidth-first rural telemedicine and clinical RAG platform serving Nabha, Punjab. Upgraded with a Cloudflare Worker clinical AI engine (@langchain/groq, Workers AI @cf/baai/bge-m3 embeddings, Cloudflare Vectorize nabha-clinical-kb with 81 WHO IMNCI/ICMR & NIH MedQuAD vectors), FastAPI + LangGraph eval service, EN/HI/PA + Hinglish triage, clinician SOAP briefs, stock-aware prescription OCR, and Socket.IO WebRTC video consultations.",
    stack: ["LangChain", "Groq", "Cloudflare Vectorize", "React", "Express", "MongoDB"],
    metric: { value: "81 Vectors", label: "WHO/NIH Clinical KB" },
    github: "https://github.com/DivyanshuX9/NabhaSIH",
    liveUrl: "https://nabha-sih-frontend.onrender.com",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    side: "left",
    blogSlug: "/blog/nabha-what-happens-when-technology-stops-assuming",
  },
  {
    num: "06",
    year: "2024 — 2026",
    tag: "Full-Stack · Transport Aggregation",
    category: "swe",
    name: "RideHub",
    summary:
      "Unified ride aggregation platform comparing routes across Uber, Ola, Rapido, metro, and bus with OSRM real-road routing, TomTom/HERE failover, Apollo Client GraphQL caching, Google OAuth + guest mode, and a FastAPI + PostgreSQL/Supabase backend. Packaged as an installable Android APK via Capacitor with automated security testing and GitHub Actions CI.",
    stack: ["Next.js 15", "FastAPI", "PostgreSQL", "GraphQL", "Capacitor"],
    metric: { value: "5×", label: "Transport services unified" },
    github: "https://github.com/DivyanshuX9/RideHub",
    image: ridehubImg,
    side: "right",
    blogSlug: "/blog/i-got-lost-in-chennai-then-i-built-ridehub",
  },
  {
    num: "07",
    year: "2025 — 2026",
    tag: "Computer Vision · Weather-Adaptive AI",
    category: "ds",
    name: "Weather-Based Traffic Signal Model",
    summary:
      "Adaptive traffic sign recognition system fine-tuning EfficientNetB3 with a 6-condition synthetic weather augmentation pipeline (fog, rain, motion blur, low light, brightness, Gaussian noise). Achieved 98.98% GTSRB validation accuracy, +31.66pp Gaussian noise robustness, and 94.8% Top-1 accuracy on the 62-class Belgian Traffic Sign Dataset (+86.2pp transfer lead).",
    stack: ["Python", "OpenCV", "EfficientNetB3", "TensorFlow", "Keras"],
    metric: { value: "+86.2pp", label: "Transfer Learning Lead" },
    github: "https://github.com/DivyanshuX9/Weather_Based_Traffic_signal_model",
    image:
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80",
    side: "left",
    blogSlug: "/blog/weather-based-traffic-signal-model",
  },
  {
    num: "08",
    year: "2025 — 2026",
    tag: "Security · Field Encryption",
    category: "security",
    name: "RBAC-DocEncryption",
    summary:
      "Role-based document security system detecting sensitive document regions with Gemini API + OpenCV and encrypting them with field-level AES-256-GCM under a master-key-wrapped scheme and JWT RBAC. Logs every document access as a SHA-256 hash on an append-only Solidity smart contract via Hardhat for immutable auditability.",
    stack: ["Next.js", "Solidity", "AES-256-GCM", "Gemini API", "Hardhat"],
    metric: { value: "256-bit", label: "Field-level encryption" },
    github: "https://github.com/DivyanshuX9/RBAC-DocEncryption",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    side: "right",
    blogSlug: "/blog/encrypted-docs-audit-logs",
  },
  {
    num: "09",
    year: "2025",
    tag: "Data Science · ML Forecasting",
    category: "ds",
    name: "Walmart Sales Prediction",
    summary:
      "Stacking regressor pipeline combining XGBoost and Random Forest with lag features, rolling statistics, Holiday Flags, and CPI across 45 stores. Achieved Test R² of 0.965 and reduced forecasting MAE by 87% ($434K to $57K) over a linear baseline.",
    stack: ["Python", "XGBoost", "Random Forest", "Scikit-learn", "Pandas"],
    metric: { value: "0.965", label: "R² score (87% MAE drop)" },
    github: "https://github.com/DivyanshuX9/Walmart-Sales-Prediction",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    side: "left",
    blogSlug: "/blog/walmart-sales-model-stacking-vs-linear",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const isLeft = project.side === "left";
  return (
    <article className="container-edge relative">
      {/* Background Watermark Number */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-8 select-none font-display text-[7rem] font-bold leading-none text-surface opacity-40 sm:-top-12 sm:text-[9rem] md:-top-24 md:text-[13rem] ${
          isLeft ? "left-0" : "right-0"
        }`}
      >
        {project.num}
      </div>

      <div className={`relative flex flex-col ${isLeft ? "items-start" : "items-end"}`}>
        <Reveal delay={0.05} className="relative z-20 w-full max-w-4xl">
          <div className="group overflow-hidden rounded-2xl border border-border bg-background/90 p-5 sm:p-6 md:p-8 backdrop-blur-md shadow-sm transition-all duration-500 hover:border-foreground/30 hover:shadow-xl">
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-8 lg:items-center">
              {/* Image Preview Banner */}
              <div
                className={`overflow-hidden rounded-xl border border-border/70 bg-surface/50 lg:col-span-5 ${
                  isLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-44 sm:h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content Body */}
              <div
                className={`flex flex-col justify-between lg:col-span-7 ${
                  isLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      {project.year} · {project.tag}
                    </span>
                    <span className="rounded-full border border-border/80 bg-surface/50 px-2 py-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-foreground font-mono">
                      #{project.num}
                    </span>
                  </div>

                  <h3 className="mt-1.5 sm:mt-2 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl md:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-2.5 sm:mt-3 text-xs leading-relaxed text-foreground/80 sm:text-[14px] md:text-[15px]">
                    {project.summary}
                  </p>

                  {project.note && (
                    <p className="mt-2 text-[11px] italic text-muted-foreground">{project.note}</p>
                  )}
                </div>

                <div className="mt-5 border-t border-border/80 pt-4">
                  <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
                    <div>
                      <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                        {project.metric.value}
                      </p>
                      <p className="mt-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {project.metric.label}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-1 sm:gap-1.5 text-[9px] sm:text-[10px] uppercase tracking-[0.14em]">
                      {project.stack.map((t) => (
                        <li
                          key={t}
                          className="rounded-md border border-border/80 bg-surface/40 px-2 py-0.5 sm:py-1 text-foreground/75"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-3">
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={project.github}
                        target={project.github.startsWith("http") ? "_blank" : undefined}
                        rel={project.github.startsWith("http") ? "noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-foreground transition-colors hover:text-blue-500 active:scale-95"
                      >
                        <span>View Code / Project</span>
                        <svg
                          className="size-3 transition-transform group-hover:translate-x-1"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400 transition-colors hover:opacity-80"
                        >
                          <span>Live App ↗</span>
                        </a>
                      )}
                    </div>

                    {project.blogSlug && (
                      <a
                        href={project.blogSlug}
                        className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <span>Read Case Study →</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function SelectedWork({ activeFilter = "all" }: { activeFilter?: string }) {
  const filteredProjects = allProjectsList.filter((p) => {
    if (activeFilter === "all") return true;
    return p.category === activeFilter;
  });

  return (
    <section id="work" className="relative pt-8 sm:pt-12 pb-20 sm:pb-24">
      <div className="relative space-y-12 sm:space-y-16 md:space-y-24">
        {filteredProjects.map((p) => (
          <ProjectCard key={p.num} project={p} />
        ))}

        {filteredProjects.length === 0 && (
          <div className="container-edge py-12 text-center text-muted-foreground">
            No projects found for this category.
          </div>
        )}
      </div>
    </section>
  );
}
