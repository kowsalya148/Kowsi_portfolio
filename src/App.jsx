import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_PUBLIC_KEY  = "cDL9krydpgyz7hEKO";
const EMAILJS_SERVICE_ID  = "service_hgjycce";
const EMAILJS_TEMPLATE_ID = "template_bjv0vt6";
const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Certifications", "Contact"];

const SKILLS = {
  Languages: ["Python", "Java", "JavaScript", "SQL"],
  Backend: ["Flask", "Node.js", "Express.js", "REST API", "MVC Architecture", "OOP"],
  "Currently Learning": ["Spring Boot", "FastAPI"],
  "Full Stack (MERN)": ["MongoDB", "Express.js", "React.js", "Node.js", "HTML5", "CSS3"],
  Databases: ["MySQL", "MongoDB"],
  "AI / ML": ["Machine Learning", "Deep Learning", "CNN", "MobileNetV2", "OpenCV", "TensorFlow/Keras"],
  Tools: ["Git", "GitHub", "VS Code", "Postman", "Jupyter Notebook"],
};

const PROJECTS = [
  {
    title: "Automated Document Verification System",
    tech: ["Python", "Deep Learning", "CNN", "MobileNetV2", "OpenCV", "NumPy"],
    desc: "AI-driven document verification system using CNN and MobileNetV2 transfer learning to detect forged documents. Designed the complete pipeline including preprocessing, model training, evaluation, and inference.",
    highlight: "~79% classification accuracy",
    icon: "🛡️",
  },
  {
    title: "Music Recommendation Based on Facial Expression",
    tech: ["Python", "Flask", "OpenCV", "Machine Learning"],
    desc: "Real-time music recommendation system using facial emotion detection. Integrated OpenCV face detection and emotion classification for mood-based song recommendations with a lightweight Flask app.",
    highlight: "Real-time emotion detection",
    icon: "🎵",
  },
];

// ✅ Add your Google Drive links in the `link` field for each certificate
// Steps: Upload PDF/image to Google Drive → Share → "Anyone with the link" → Copy link → paste below
const CERTS = [
  {
    title: "MERN Stack Internship Certificate",
    org: "Bosco Soft Technologies",
    year: "2025",
    icon: "🏆",
    link: "https://drive.google.com/file/d/19J75Bbq3iP4BkWhpyog18SmB8TpkCVhL/view?usp=drive_link",
  },
  {
    title: "Prompt Engineering for AI Tools",
    org: "Online Certification",
    year: "2026",
    icon: "🤖",
    link: "https://drive.google.com/file/d/14bEaSYnAhX69R-bcOagpWbDSWZrMcWyV/view?usp=drive_link",
  },
  {
    title: "Mastering AI Tools",
    org: "Online Certification",
    year: "2025",
    icon: "⚡",
    link: "https://drive.google.com/file/d/1XtQa2dg_jCpTkBedX9FbfWfDIvAUyRak/view?usp=drive_link",
  },
  {
    title: "Software Documentation",
    org: "Online Certification",
    year: "2025",
    icon: "📄",
    link: "https://drive.google.com/file/d/1JbiiIshkoWqqRsV3O86q3cLQHTNTJSEW/view?usp=drive_link",
  },
  {
    title: "Python (Basic) Certificate",
    org: "HackerRank",
    year: "2024",
    icon: "🐍",
    link: "https://drive.google.com/file/d/1rqSUbTMY2Zc-V6GTt9DdDMGm-DAtNflF/view?usp=drive_link",
  },
  {
    title: "Java (Basic) Certificate",
    org: "HackerRank",
    year: "2024",
    icon: "☕",
    link: "https://drive.google.com/file/d/1Oxlef4tvubP-OD_oZEktp3htTtQe3ih6/view?usp=drive_link",
  },
  {
    title: "Python Certificate",
    org: "SoloLearn",
    year: "2024",
    icon: "🎯",
    link: "https://drive.google.com/file/d/18O26IgJszlZwJ1x08OxUjwnKhmB4T3Vb/view?usp=drive_link",
  },
  // ── NEW CERTIFICATES ──
  {
    title: "React (Frontend Developer) Certificate",
    org: "HackerRank",
    year: "2025",
    icon: "⚛️",
    link: "https://drive.google.com/file/d/108KMvyepnlIu0U2lBdeH8tcZcvfI9slN/view?usp=drive_link",
  },
  {
    title: "Proficiency in Studies – 2nd Rank",
    org: "Sacred Heart College (Autonomous), Tirupattur",
    year: "2024",
    icon: "🥈",
    link: "https://drive.google.com/file/d/1Rgw0HZOrqK4etXohxVHHA8OL22bWVcPS/view?usp=drive_link",
  },
  {
    title: "Participation – Create X 2026",
    org: "Marudhar Kesari Jain College · StartupTN & Anna University ED Cell",
    year: "2026",
    icon: "💡",
    link: "https://drive.google.com/file/d/1qZiIyx4MMefFp3byglrrn5gyov4VcGUR/view?usp=drive_link",
  },
];

const RESEARCH = [
  { title: "Impact of Virtual Reality on Education", desc: "Researched VR-based adaptive learning frameworks with immersive environments and performance tracking to improve student engagement and knowledge retention." },
  { title: "Cyber Detection Using Wireless Networks in Data Breaches", desc: "Studied anomaly detection and intrusion-detection techniques for identifying and preventing unauthorized network access in wireless networks." },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.65s ${delay}s ease, transform 0.65s ${delay}s ease`,
    }}>
      {children}
    </div>
  );
}

// ════════════ CERTIFICATE MODAL ════════════
function CertModal({ cert, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleBackdrop = (e) => { if (e.target === e.currentTarget) onClose(); };

  // Convert Google Drive share link to embeddable preview link
  const getEmbedUrl = (link) => {
    if (!link || link === "YOUR_GOOGLE_DRIVE_LINK_HERE") return null;
    const match = link.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match) return `https://drive.google.com/file/d/${match[1]}/preview`;
    return link;
  };

  const embedUrl = getEmbedUrl(cert.link);
  const hasLink = embedUrl !== null;

  return (
    <div
      onClick={handleBackdrop}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div style={{
        background: "#fff",
        borderRadius: "24px",
        width: "100%",
        maxWidth: "640px",
        overflow: "hidden",
        boxShadow: "0 24px 80px rgba(0,0,0,0.3)",
        animation: "slideUp 0.25s ease",
      }}>
        {/* Modal Header */}
        <div style={{
          background: "linear-gradient(135deg, #052e16, #15803d)",
          padding: "22px 24px",
          display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{
              width: "48px", height: "48px", background: "rgba(255,255,255,0.15)",
              borderRadius: "14px", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "24px", flexShrink: 0,
            }}>{cert.icon}</div>
            <div>
              <div style={{ fontWeight: "700", fontSize: "16px", color: "#fff", lineHeight: 1.3, marginBottom: "4px" }}>{cert.title}</div>
              <div style={{ fontSize: "13px", color: "#86efac" }}>{cert.org} · {cert.year}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.15)", border: "none", color: "#fff",
              width: "34px", height: "34px", borderRadius: "50%", cursor: "pointer",
              fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, transition: "background 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.28)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
          >✕</button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "24px" }}>
          {hasLink ? (
            <iframe
              src={embedUrl}
              title={cert.title}
              style={{
                width: "100%", height: "360px", border: "none",
                borderRadius: "14px", background: "#f0faf4",
              }}
              allow="autoplay"
            />
          ) : (
            <div style={{
              height: "220px", background: "#f0faf4",
              border: "2px dashed #bbf7d0", borderRadius: "14px",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "10px",
            }}>
              <div style={{ fontSize: "48px" }}>📋</div>
              <div style={{ fontWeight: "600", color: "#15803d", fontSize: "15px" }}>Certificate link not added yet</div>
              <div style={{ fontSize: "13px", color: "#6b7280", textAlign: "center", maxWidth: "300px", lineHeight: 1.6 }}>
                Upload your certificate to Google Drive and paste the link in the <code>CERTS</code> array
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: "12px", marginTop: "18px" }}>
            <button
              onClick={() => hasLink && window.open(cert.link, "_blank")}
              style={{
                flex: 1, padding: "13px", background: hasLink ? "#15803d" : "#d1d5db",
                color: "#fff", border: "none", borderRadius: "12px",
                fontSize: "14px", fontWeight: "600", cursor: hasLink ? "pointer" : "not-allowed",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                fontFamily: "'Inter', sans-serif", transition: "background 0.2s",
              }}
              onMouseEnter={e => { if (hasLink) e.currentTarget.style.background = "#0a4a24"; }}
              onMouseLeave={e => { if (hasLink) e.currentTarget.style.background = "#15803d"; }}
            >
              🔗 Open in New Tab
            </button>
            <button
              onClick={() => hasLink && window.open(cert.link.replace("/view", "/export?format=pdf"), "_blank")}
              style={{
                flex: 1, padding: "13px", background: "transparent",
                color: hasLink ? "#15803d" : "#9ca3af",
                border: `2px solid ${hasLink ? "#15803d" : "#d1d5db"}`,
                borderRadius: "12px", fontSize: "14px", fontWeight: "600",
                cursor: hasLink ? "pointer" : "not-allowed",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                fontFamily: "'Inter', sans-serif", transition: "all 0.2s",
              }}
              onMouseEnter={e => { if (hasLink) { e.currentTarget.style.background = "#dcfce7"; } }}
              onMouseLeave={e => { if (hasLink) { e.currentTarget.style.background = "transparent"; } }}
            >
              ⬇ Download
            </button>
          </div>
          <div style={{ textAlign: "center", fontSize: "12px", color: "#9ca3af", marginTop: "12px" }}>
            Press <kbd style={{ background: "#f3f4f6", padding: "2px 6px", borderRadius: "4px", fontSize: "11px" }}>Esc</kbd> or click outside to close
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactForm({ isMobile }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSend = async () => {
    const { name, email, subject, message } = form;
    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields before sending.");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: email, subject, message },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <Reveal delay={0.05}>
      <div className="card" style={{ padding: isMobile ? "24px 20px" : "40px", textAlign: "left" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "14px" }}>
            <input className="inp" name="name"    placeholder="Your Name"  value={form.name}    onChange={handleChange} />
            <input className="inp" name="email"   placeholder="Your Email" value={form.email}   onChange={handleChange} />
          </div>
          <input    className="inp" name="subject" placeholder="Subject"    value={form.subject} onChange={handleChange} />
          <textarea className="inp" name="message" placeholder="Your Message..." rows={5}
            style={{ resize: "vertical" }} value={form.message} onChange={handleChange} />
          <button className="btn-primary"
            style={{ width: "100%", padding: "16px", fontSize: "16px", opacity: status === "sending" ? 0.7 : 1 }}
            onClick={handleSend}
            disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send Message ✉️"}
          </button>
          {status === "success" && (
            <div style={{ background: "var(--gp)", border: "1px solid var(--gs)", borderRadius: "12px", padding: "14px 18px", color: "var(--gd)", fontSize: "14px", fontWeight: "600", textAlign: "center" }}>
              ✅ Message sent! I'll get back to you soon.
            </div>
          )}
          {status === "error" && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "12px", padding: "14px 18px", color: "#dc2626", fontSize: "14px", textAlign: "center" }}>
              ❌ Something went wrong. Please try emailing directly at kowsalyan318@gmail.com
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function App() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1920);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, []);

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1100;
  const isDesktop = width >= 1100;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { width: 100%; max-width: 100%; overflow-x: hidden; scroll-behavior: smooth; }
        body { font-family: 'Inter', sans-serif; background: #f0faf4; color: #0d1f0d; }
        :root {
          --gd: #0a4a24; --gm: #15803d; --gl: #22c55e;
          --gp: #dcfce7; --gs: #bbf7d0; --bg: #f0faf4;
          --white: #ffffff; --td: #052e16; --tm: #166534; --gray: #6b7280;
        }
        .pf { font-family: 'Playfair Display', serif; }
        .gt {
          background: linear-gradient(135deg, #15803d, #4ade80);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .card {
          background: var(--white); border-radius: 20px;
          border: 1px solid var(--gs); box-shadow: 0 2px 16px rgba(21,128,61,0.07);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .card:hover { transform: translateY(-3px); box-shadow: 0 10px 36px rgba(21,128,61,0.13); }
        .btn-primary {
          background: var(--gm); color: #fff; border: none;
          padding: 14px 32px; border-radius: 50px; font-size: 15px; font-weight: 600;
          cursor: pointer; font-family: 'Inter', sans-serif; transition: all 0.25s;
          box-shadow: 0 4px 16px rgba(21,128,61,0.35); white-space: nowrap;
        }
        .btn-primary:hover { background: var(--gd); transform: translateY(-2px); box-shadow: 0 6px 22px rgba(21,128,61,0.45); }
        .btn-outline {
          background: transparent; color: var(--gm); border: 2px solid var(--gm);
          padding: 12px 30px; border-radius: 50px; font-size: 15px; font-weight: 600;
          cursor: pointer; font-family: 'Inter', sans-serif; transition: all 0.25s; white-space: nowrap;
        }
        .btn-outline:hover { background: var(--gm); color: #fff; transform: translateY(-2px); }
        .skill-tag {
          background: var(--gp); color: var(--gd); padding: 6px 14px; border-radius: 20px;
          font-size: 13px; font-weight: 500; border: 1px solid var(--gs);
          transition: all 0.2s; display: inline-block; cursor: default;
        }
        .skill-tag:hover { background: var(--gm); color: #fff; }
        .tech-badge {
          background: var(--gd); color: #86efac; padding: 4px 11px;
          border-radius: 10px; font-size: 11px; font-weight: 600; display: inline-block;
        }
        .nav-item {
          cursor: pointer; font-size: 14px; font-weight: 500; color: #374151;
          position: relative; padding-bottom: 3px; transition: color 0.2s; white-space: nowrap;
        }
        .nav-item::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 2px; background: var(--gm); transition: width 0.3s;
        }
        .nav-item:hover, .nav-item.active { color: var(--gm); }
        .nav-item:hover::after, .nav-item.active::after { width: 100%; }
        .section-label {
          font-size: 11px; font-weight: 700; letter-spacing: 3.5px;
          text-transform: uppercase; color: var(--gm); margin-bottom: 10px;
        }
        .tdot {
          width: 12px; height: 12px; background: var(--gm); border-radius: 50%;
          flex-shrink: 0; margin-top: 6px; box-shadow: 0 0 0 4px var(--gp);
        }
        .inp {
          width: 100%; padding: 14px 18px; border: 2px solid var(--gs); border-radius: 12px;
          font-size: 14px; font-family: 'Inter', sans-serif; background: #fff;
          color: var(--td); outline: none; transition: border-color 0.2s;
        }
        .inp:focus { border-color: var(--gm); }
        .cert-card-dark {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(34,197,94,0.2);
          border-radius: 18px; padding: 28px 24px;
          transition: background 0.3s, transform 0.25s, box-shadow 0.25s;
          height: 100%; cursor: pointer;
        }
        .cert-card-dark:hover {
          background: rgba(255,255,255,0.15);
          transform: translateY(-4px);
          box-shadow: 0 12px 36px rgba(0,0,0,0.2);
        }
        .view-cert-btn {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(255,255,255,0.12); color: #fff;
          border: 1px solid rgba(255,255,255,0.25); border-radius: 20px;
          padding: 7px 16px; font-size: 12px; font-weight: 600;
          cursor: pointer; font-family: 'Inter', sans-serif;
          transition: background 0.2s; margin-top: 14px;
        }
        .view-cert-btn:hover { background: rgba(255,255,255,0.25); }
        .photo-ring {
          border-radius: 50%; background: linear-gradient(135deg, var(--gd), #4ade80);
          padding: 5px; box-shadow: 0 12px 50px rgba(21,128,61,0.35); display: inline-block;
        }
        .photo-inner {
          border-radius: 50%; overflow: hidden; background: var(--gp);
          display: flex; align-items: center; justify-content: center;
        }
        .stat-card {
          background: var(--gd); color: #fff; border-radius: 14px;
          padding: 14px 8px; text-align: center;
        }
        .resume-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 28px; border-radius: 50px; font-size: 15px; font-weight: 600;
          background: transparent; color: var(--gm); border: 2px solid var(--gm);
          text-decoration: none; transition: all 0.25s; white-space: nowrap;
          font-family: 'Inter', sans-serif;
        }
        .resume-btn:hover { background: var(--gm); color: #fff; transform: translateY(-2px); }
        @keyframes fadeUp { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
        @keyframes floatBlob { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-16px);} }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideUp { from { opacity:0; transform:translateY(30px) scale(0.97); } to { opacity:1; transform:translateY(0) scale(1); } }
        .a1{animation:fadeUp 0.7s 0.05s ease both;}
        .a2{animation:fadeUp 0.7s 0.2s ease both;}
        .a3{animation:fadeUp 0.7s 0.35s ease both;}
        .a4{animation:fadeUp 0.7s 0.5s ease both;}
        .blob { position:absolute; border-radius:50%; filter:blur(80px); opacity:0.1; animation:floatBlob 9s ease-in-out infinite; pointer-events:none; }
        .scroll-line { width:2px; height:52px; background:linear-gradient(to bottom,var(--gm),transparent); margin:0 auto; animation:pulse 2s infinite; }
        #root, #app { width:100% !important; max-width:100% !important; margin:0 !important; padding:0 !important; }
      `}</style>

      <div style={{ width: "100%", minHeight: "100vh", background: "var(--bg)", fontFamily: "'Inter',sans-serif" }}>

        {/* ════════════ CERTIFICATE MODAL ════════════ */}
        {selectedCert && (
          <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
        )}

        {/* ════════════ NAV ════════════ */}
        <nav style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 999, height: "64px",
          background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          boxShadow: scrolled ? "0 1px 24px rgba(21,128,61,0.1)" : "none",
          transition: "all 0.3s", display: "flex", alignItems: "center",
          padding: isMobile ? "0 20px" : "0 60px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "36px", height: "36px", background: "var(--gm)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", fontSize: "16px", fontFamily: "'Playfair Display',serif", flexShrink: 0 }}>K</div>
            <span style={{ fontWeight: "700", fontSize: "15px", color: "var(--gd)", whiteSpace: "nowrap" }}>Kowsalya N</span>
          </div>
          {!isMobile && (
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: isTablet ? "20px" : "32px" }}>
              {NAV_LINKS.map(l => (
                <span key={l} className={`nav-item${active === l ? " active" : ""}`} onClick={() => scrollTo(l)}>{l}</span>
              ))}
              <button className="btn-primary" style={{ padding: "10px 22px", fontSize: "14px", marginLeft: "8px" }}
                onClick={() => window.open("mailto:kowsalyan318@gmail.com")}>Hire Me</button>
            </div>
          )}
          {isMobile && (
            <button onClick={() => setMenuOpen(o => !o)}
              style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", padding: "6px", display: "flex", flexDirection: "column", gap: "5px" }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  display: "block", width: "22px", height: "2px", background: "var(--gd)", borderRadius: "2px", transition: "all 0.3s",
                  transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(5px,5px)" : i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none") : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          )}
          {isMobile && menuOpen && (
            <div style={{ position: "absolute", top: "64px", left: 0, right: 0, background: "#fff", padding: "8px 0 20px", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", zIndex: 998 }}>
              {NAV_LINKS.map(l => (
                <div key={l} onClick={() => scrollTo(l)}
                  style={{ padding: "14px 24px", fontSize: "15px", fontWeight: "500", color: "#374151", cursor: "pointer", borderBottom: "1px solid var(--gp)" }}>
                  {l}
                </div>
              ))}
              <div style={{ padding: "16px 24px 0" }}>
                <button className="btn-primary" style={{ width: "100%" }} onClick={() => window.open("mailto:kowsalyan318@gmail.com")}>Hire Me</button>
              </div>
            </div>
          )}
        </nav>

        {/* ════════════ HERO ════════════ */}
        <section id="About" style={{
          minHeight: "100vh", width: "100%", display: "flex", alignItems: "center",
          position: "relative", overflow: "hidden",
          padding: isMobile ? "90px 20px 60px" : isTablet ? "90px 40px 60px" : "90px 60px 60px",
        }}>
          <div className="blob" style={{ width: "600px", height: "600px", background: "#22c55e", top: "-200px", right: "-150px" }} />
          <div className="blob" style={{ width: "400px", height: "400px", background: "#15803d", bottom: "-100px", left: "-100px", animationDelay: "4s" }} />

          <div style={{ width: "100%", maxWidth: "1400px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: isDesktop ? "80px" : "48px", flexDirection: isMobile ? "column" : "row" }}>

              {/* LEFT */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="a1 section-label">👋 Hello, I'm</div>
                <h1 className="a2 pf" style={{ fontSize: isMobile ? "52px" : isTablet ? "64px" : "80px", fontWeight: "900", lineHeight: 1.0, marginBottom: "16px", color: "var(--td)" }}>
                  Kowsalya <span className="gt">N</span>
                </h1>
                <div className="a3" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
                  <div style={{ height: "3px", width: "40px", background: "var(--gm)", borderRadius: "2px", flexShrink: 0 }} />
                  <span style={{ fontSize: isMobile ? "16px" : "20px", fontWeight: "600", color: "var(--gm)" }}>Python / Java Backend Developer</span>
                </div>
                <p className="a3" style={{ fontSize: isMobile ? "14px" : "16px", lineHeight: 1.85, color: "#374151", maxWidth: "560px", marginBottom: "36px" }}>
                  M.Sc. Computer Science graduate with <strong style={{ color: "var(--gd)" }}>91.05% aggregate</strong>. Passionate about building scalable backends, AI/ML systems, and full-stack web applications. Currently expanding expertise in <strong style={{ color: "var(--gd)" }}>Spring Boot</strong> &amp; <strong style={{ color: "var(--gd)" }}>FastAPI</strong>.
                </p>
                <div className="a4" style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "28px" }}>
                  <button className="btn-primary" onClick={() => scrollTo("Projects")}>View My Work</button>
                  <button className="btn-outline" onClick={() => scrollTo("Contact")}>Get In Touch</button>
                  <a href="https://drive.google.com/file/d/1OZkKOTofinL0qnpYcSH9gntHoGH9vi1U/view?usp=drive_link" download="Kowsalya_N_Resume.pdf" className="resume-btn">
                    ⬇ Download Resume
                  </a>
                </div>
                <div className="a4" style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                  {[{ icon: "📍", text: "Krishnagiri, TN" }, { icon: "📧", text: "kowsalyan318@gmail.com" }].map(({ icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#6b7280" }}>
                      <span>{icon}</span><span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT */}
              <div className="a4" style={{ flexShrink: 0, width: isMobile ? "100%" : isTablet ? "360px" : "440px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
                <div className="photo-ring">
                  <div className="photo-inner" style={{ width: isMobile ? "220px" : isTablet ? "270px" : "310px", height: isMobile ? "220px" : isTablet ? "270px" : "310px" }}>
                    <img
                      src="/kowsi.jpg"
                      alt="Kowsalya N"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={e => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0a4a24,#22c55e);font-family:Playfair Display,serif;font-size:72px;font-weight:900;color:#fff;">K</div>';
                      }}
                    />
                  </div>
                </div>

                {/* 4 stats in one row */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", width: "100%" }}>
                  {[
                    { n: "91.5%",  l: "M.Sc.",       ic: "🎓" },
                    { n: "8.13", l: "B.C.A. CGPA", ic: "📚" },
                    { n: "4+",   l: "Projects",     ic: "🚀" },
                    { n: "5+",   l: "Tech Stacks",  ic: "⚡" },
                  ].map(({ n, l, ic }) => (
                    <div key={l} className="stat-card">
                      <div style={{ fontSize: "18px", marginBottom: "4px" }}>{ic}</div>
                      <div style={{ fontFamily: "'Inter',sans-serif", fontSize: "19px", fontWeight: "900", lineHeight: 1, letterSpacing: "-0.5px" }}>{n}</div>
                      <div style={{ fontSize: "9px", opacity: 0.72, marginTop: "4px", lineHeight: 1.3 }}>{l}</div>
                    </div>
                  ))}
                </div>

                <div style={{ background: "var(--gp)", border: "1px solid var(--gs)", borderRadius: "14px", padding: "14px 20px", textAlign: "center", width: "100%" }}>
                  <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--gd)" }}>🟢 Available for Opportunities</span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "56px" }}><div className="scroll-line" /></div>
          </div>
        </section>

        {/* ════════════ SKILLS ════════════ */}
        <section id="Skills" style={{ width: "100%", padding: isMobile ? "72px 20px" : "80px 60px", background: "#fff" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: "52px" }}>
                <div className="section-label">What I Know</div>
                <h2 className="pf" style={{ fontSize: isMobile ? "34px" : "46px", fontWeight: "800", color: "var(--td)" }}>
                  Technical <span className="gt">Skills</span>
                </h2>
              </div>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(3, 1fr)", gap: "20px" }}>
              {Object.entries(SKILLS).map(([cat, items], i) => (
                <Reveal key={cat} delay={i * 0.06}>
                  <div className="card" style={{ padding: "26px", height: "100%" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                      <div style={{ width: "8px", height: "8px", background: "var(--gm)", borderRadius: "50%", flexShrink: 0 }} />
                      <h3 style={{ fontSize: "12px", fontWeight: "700", color: "var(--gd)", textTransform: "uppercase", letterSpacing: "1.2px" }}>{cat}</h3>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {items.map(s => <span key={s} className="skill-tag">{s}</span>)}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════ EXPERIENCE & EDUCATION ════════════ */}
        <section id="Experience" style={{ width: "100%", padding: isMobile ? "72px 20px" : "80px 60px", background: "var(--bg)" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: "52px" }}>
                <div className="section-label">My Journey</div>
                <h2 className="pf" style={{ fontSize: isMobile ? "34px" : "46px", fontWeight: "800", color: "var(--td)" }}>
                  Experience &amp; <span className="gt">Education</span>
                </h2>
              </div>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "28px", alignItems: "start" }}>
              <Reveal delay={0.05}>
                <div className="card" style={{ padding: "34px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "26px" }}>
                    <div style={{ width: "50px", height: "50px", background: "var(--gd)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0 }}>💼</div>
                    <div>
                      <h3 className="pf" style={{ fontSize: "20px", fontWeight: "700", color: "var(--td)" }}>Internship</h3>
                      <span style={{ fontSize: "12px", color: "var(--gm)", fontWeight: "600" }}>Industry Experience</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div className="tdot" />
                      <div style={{ width: "2px", flex: 1, background: "var(--gs)", marginTop: "6px" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: "700", fontSize: "16px", color: "var(--td)", marginBottom: "4px" }}>MERN Stack Developer Intern</div>
                      <div style={{ fontSize: "14px", color: "var(--gm)", fontWeight: "600", marginBottom: "4px" }}>Bosco Soft Technologies Pvt. Ltd.</div>
                      <div style={{ fontSize: "12px", color: "var(--gray)", marginBottom: "14px" }}>2025</div>
                      {["Developed full-stack modules using MERN stack", "Built RESTful APIs with Node.js & Express.js for CRUD operations", "Implemented reusable React.js components with live API data", "Worked with Git version control and Agile-style workflows"].map(p => (
                        <div key={p} style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#374151", lineHeight: 1.6, marginBottom: "8px" }}>
                          <span style={{ color: "var(--gm)", flexShrink: 0, marginTop: "2px" }}>▸</span><span>{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="card" style={{ padding: "34px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "26px" }}>
                    <div style={{ width: "50px", height: "50px", background: "var(--gm)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0 }}>🎓</div>
                    <div>
                      <h3 className="pf" style={{ fontSize: "20px", fontWeight: "700", color: "var(--td)" }}>Education</h3>
                      <span style={{ fontSize: "12px", color: "var(--gm)", fontWeight: "600" }}>Academic Background</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "22px" }}>
                    {[
                      { d: "M.Sc. Computer Science", s: "Sacred Heart College (Autonomous), Tirupattur", y: "2024 – 2026", g: "91.05% Aggregate" },
                      { d: "B.C.A. Computer Applications", s: "Sacred Heart College (Autonomous), Tirupattur", y: "2021 – 2024", g: "8.13 CGPA" },
                    ].map(({ d, s, y, g }) => (
                      <div key={d} style={{ display: "flex", gap: "16px" }}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                          <div className="tdot" />
                          <div style={{ width: "2px", flex: 1, background: "var(--gs)", marginTop: "6px" }} />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: "700", fontSize: "15px", color: "var(--td)", marginBottom: "4px" }}>{d}</div>
                          <div style={{ fontSize: "13px", color: "#374151", marginBottom: "6px" }}>{s}</div>
                          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                            <span style={{ fontSize: "12px", color: "var(--gray)" }}>{y}</span>
                            <span style={{ background: "var(--gp)", color: "var(--gd)", fontSize: "12px", fontWeight: "700", padding: "3px 12px", borderRadius: "20px", border: "1px solid var(--gs)" }}>{g}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ════════════ PROJECTS ════════════ */}
        <section id="Projects" style={{ width: "100%", padding: isMobile ? "72px 20px" : "80px 60px", background: "#fff" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: "52px" }}>
                <div className="section-label">What I've Built</div>
                <h2 className="pf" style={{ fontSize: isMobile ? "34px" : "46px", fontWeight: "800", color: "var(--td)" }}>
                  Featured <span className="gt">Projects</span>
                </h2>
              </div>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "24px", marginBottom: "52px" }}>
              {PROJECTS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="card" style={{ padding: "32px", position: "relative", overflow: "hidden", height: "100%" }}>
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: "linear-gradient(90deg, var(--gd), #4ade80)" }} />
                    <div style={{ fontSize: "40px", marginBottom: "16px" }}>{p.icon}</div>
                    <h3 className="pf" style={{ fontSize: "20px", fontWeight: "700", color: "var(--td)", marginBottom: "12px", lineHeight: 1.3 }}>{p.title}</h3>
                    <p style={{ fontSize: "14px", color: "#374151", lineHeight: 1.75, marginBottom: "16px" }}>{p.desc}</p>
                    <div style={{ display: "inline-block", background: "var(--gd)", color: "#86efac", padding: "6px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: "700", marginBottom: "18px" }}>✦ {p.highlight}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {p.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <h3 className="pf" style={{ fontSize: "30px", fontWeight: "700", marginBottom: "24px", color: "var(--td)" }}>
                Research <span className="gt">Work</span>
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "20px" }}>
                {RESEARCH.map(r => (
                  <div key={r.title} className="card" style={{ padding: "26px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <div style={{ fontSize: "26px", flexShrink: 0 }}>🔬</div>
                    <div>
                      <div style={{ fontWeight: "700", fontSize: "15px", color: "var(--td)", marginBottom: "8px", lineHeight: 1.4 }}>{r.title}</div>
                      <div style={{ fontSize: "13px", color: "#374151", lineHeight: 1.65 }}>{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ════════════ CERTIFICATIONS ════════════ */}
        <section id="Certifications" style={{ width: "100%", padding: isMobile ? "72px 20px" : "80px 60px", background: "var(--gd)" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: "52px" }}>
                <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "3.5px", textTransform: "uppercase", color: "#86efac", marginBottom: "10px" }}>Achievements</div>
                <h2 className="pf" style={{ fontSize: isMobile ? "34px" : "46px", fontWeight: "800", color: "#fff" }}>
                  Certifications
                </h2>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", marginTop: "10px" }}>Click any card to view the certificate</p>
              </div>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(3, 1fr)", gap: "22px" }}>
              {CERTS.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.07}>
                  <div className="cert-card-dark" onClick={() => setSelectedCert(c)}>
                    <div style={{ fontSize: "34px", marginBottom: "14px" }}>{c.icon}</div>
                    <div style={{ fontWeight: "700", fontSize: "16px", color: "#fff", marginBottom: "6px", lineHeight: 1.4 }}>{c.title}</div>
                    <div style={{ fontSize: "13px", color: "#4ade80", marginBottom: "4px" }}>{c.org}</div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", marginBottom: "4px" }}>{c.year}</div>
                    <button className="view-cert-btn">
                      👁 View Certificate
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════ CONTACT ════════════ */}
        <section id="Contact" style={{ width: "100%", padding: isMobile ? "72px 20px" : "80px 60px", background: "var(--bg)" }}>
          <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
            <Reveal>
              <div className="section-label">Let's Connect</div>
              <h2 className="pf" style={{ fontSize: isMobile ? "34px" : "46px", fontWeight: "800", marginBottom: "14px", color: "var(--td)" }}>
                Get In <span className="gt">Touch</span>
              </h2>
              <p style={{ fontSize: "16px", color: "#374151", marginBottom: "44px", lineHeight: 1.8 }}>
                I'm actively looking for backend &amp; full-stack opportunities. Whether it's a job, internship, or collaboration — let's talk!
              </p>
            </Reveal>
            <ContactForm isMobile={isMobile} />
            <Reveal delay={0.1}>
              <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "40px", flexWrap: "wrap" }}>
                {[
                  { label: "📧 Email",          href: "mailto:kowsalyan318@gmail.com" },
                  { label: "🔗 LinkedIn",        href: "https://www.linkedin.com/in/kowsalyan/" },
                  { label: "🐙 GitHub",          href: "https://github.com/kowsalya148" },
                  { label: "📍 Krishnagiri, TN", href: "https://maps.app.goo.gl/V65uZrScMmCUKDcc6" },
                ].map(({ label, href }) => (
                  <a key={label} href={href}
                    style={{ padding: "10px 20px", background: "#fff", border: "2px solid var(--gs)", borderRadius: "50px", color: "var(--gd)", fontSize: "13px", fontWeight: "600", textDecoration: "none", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--gm)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "var(--gm)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "var(--gd)"; e.currentTarget.style.borderColor = "var(--gs)"; }}>
                    {label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ════════════ FOOTER ════════════ */}
        <footer style={{ width: "100%", background: "var(--td)", padding: isMobile ? "24px 20px" : "24px 60px", fontSize: "13px" }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: "center", gap: "14px", flexWrap: "wrap", textAlign: isMobile ? "center" : "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "28px", height: "28px", background: "var(--gm)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "800", fontSize: "13px", fontFamily: "'Playfair Display',serif" }}>K</div>
              <span style={{ color: "#fff", fontWeight: "600" }}>Kowsalya N</span>
            </div>
            <span style={{ color: "rgba(255,255,255,0.45)" }}>Built with React · Python/Java Backend Developer · 2026</span>
            <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", justifyContent: "center" }} />
          </div>
        </footer>

      </div>
    </>
  );
}