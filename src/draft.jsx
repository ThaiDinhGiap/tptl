import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const hotspots = [
    {
        id: 1,
        title: "Y tế Miễn phí",
        subtitle: "Chăm sóc toàn dân",
        text: "Đặt sinh mạng con người lên hàng đầu. Chăm sóc sức khỏe toàn dân và phòng ngừa là chính.",
        icon: "🏥",
        top: "22%",
        left: "20%",
        accent: "#10d98a",
        details:
            "Đại diện bởi cụm bệnh viện biểu tượng Chữ Thập Đỏ lớn ở góc trái mô hình. Đây là hạ tầng an sinh trung tâm, nơi ứng dụng tiến bộ khoa học phục vụ đời sống nhân dân, khẳng định giá trị công bằng xã hội: chăm sóc con người không vì mục tiêu lợi nhuận.",
    },
    {
        id: 2,
        title: "Giao thông & Kết nối",
        subtitle: "Minh bạch Pháp quyền",
        text: "Mạng lưới lưu thông nguồn lực công bằng, không ai bị bỏ lại phía sau.",
        icon: "🔄",
        top: "40%",
        left: "50%",
        accent: "#00d4ff",
        details:
            "Tâm điểm mô hình là vòng xoay giao thông nổi bật kết nối trực tiếp với cầu vượt trung tâm. Các tuyến đường được tổ chức dạng vòng cung thông suốt, biểu trưng cho pháp quyền minh bạch và lưu chuyển tài sản công đồng đều đến mọi tế bào xã hội.",
    },
    {
        id: 3,
        title: "Kinh tế Công bằng",
        subtitle: "Dân chủ trực tiếp",
        text: "Trung tâm hành chính minh bạch, nơi người dân trực tiếp tham gia quản lý xã hội.",
        icon: "⚖️",
        top: "18%",
        left: "72%",
        accent: "#a78bfa",
        details:
            "Các tòa nhà hành chính và cao ốc hiện đại đồng bộ phía hữu ngạn là nơi áp dụng mô hình tự quản và quản trị số thông minh. Mọi quy hoạch và phân phối tài nguyên đều qua phản biện công khai, loại trừ hoàn toàn sự độc quyền hay cô lập địa bàn.",
    },
    {
        id: 4,
        title: "Sinh thái & Bền vững",
        subtitle: "Hòa hợp thiên nhiên",
        text: "Sự hài hòa giữa phát triển và bảo vệ tự nhiên — nền tảng của một xã hội văn minh.",
        icon: "🌊",
        top: "68%",
        left: "35%",
        accent: "#34d399",
        details:
            "Dòng sông nhân tạo uốn lượn qua vùng dự án với thảm cỏ xanh và những rặng cây mô phỏng. Cầu gỗ vắt qua sông thể hiện kết nối hài hòa giữa con người và thiên nhiên. Đây là minh chứng bản chất nhân văn của đất nước hướng tới hạnh phúc thực sự.",
    },
];

const features = [
    {
        id: 1,
        icon: "🏥",
        label: "Dân sinh",
        title: "Y tế & Giáo dục Công bằng",
        text: "Y tế miễn phí, chăm sóc sức khỏe toàn dân. Không ai bị bỏ lại phía sau.",
        color: "#10d98a",
        glow: "rgba(16,217,138,0.15)",
    },
    {
        id: 2,
        icon: "🌳",
        label: "Sinh thái",
        title: "Thành phố Xanh & Giao thông Công cộng",
        text: "Giao thông xanh, không khí trong lành. Mạng lưới đường sá tượng trưng cho sự lưu thông nguồn lực công bằng.",
        color: "#34d399",
        glow: "rgba(52,211,153,0.15)",
    },
    {
        id: 3,
        icon: "⚖️",
        label: "Nhà nước",
        title: "Kinh tế & Pháp quyền",
        text: "Phân phối theo nhu cầu, người dân tham gia quản lý xã hội. Các trung tâm hành chính công minh bạch.",
        color: "#00d4ff",
        glow: "rgba(0,212,255,0.15)",
    },
    {
        id: 4,
        icon: "🤖",
        label: "Công nghệ",
        title: "AI Phục vụ Con người",
        text: "Công nghệ giải phóng con người khỏi lao động nặng nhọc, tạo không gian sáng tạo và phát triển toàn diện.",
        color: "#a78bfa",
        glow: "rgba(167,139,250,0.15)",
    },
];

const materials = [
    { icon: "📦", name: "Bìa cát tông" },
    { icon: "🪵", name: "Que tre bẹt" },
    { icon: "🎨", name: "Màu Acrylic" },
    { icon: "♻️", name: "Đồ tái chế" },
];

const steps = [
    { num: "01", title: "Nghiên cứu lý luận", desc: "Triết học Mác–Lênin và tư tưởng Hồ Chí Minh" },
    { num: "02", title: "Thiết kế quy hoạch", desc: "Sơ đồ không gian phản chiếu cấu trúc xã hội" },
    { num: "03", title: "Chế tác mô hình", desc: "Vật liệu tái chế, thân thiện môi trường" },
    { num: "04", title: "Trình bày & Bảo vệ", desc: "Thuyết minh triết học trước hội đồng" },
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useInView(ref, threshold = 0.12) {
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setInView(true); },
            { threshold }
        );
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);
    return inView;
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function AnimatedSection({ children, className = "", delay = 0, style = {} }) {
    const ref = useRef(null);
    const inView = useInView(ref);
    return (
        <div
            ref={ref}
            className={className}
            style={{
                ...style,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0) scale(1)" : "translateY(36px) scale(0.98)",
                transition: `opacity 0.75s cubic-bezier(0.25,1,0.5,1) ${delay}ms, transform 0.75s cubic-bezier(0.25,1,0.5,1) ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}

function GlassCard({ children, accent = "#e8b84b", style = {}, className = "", hoverScale = true }) {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            className={className}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: `1px solid ${hovered ? accent + "55" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 20,
                boxShadow: hovered
                    ? `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${accent}22, inset 0 1px 0 rgba(255,255,255,0.08)`
                    : `0 16px 48px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`,
                transform: hovered && hoverScale ? "translateY(-4px) scale(1.005)" : "translateY(0) scale(1)",
                transition: "all 0.5s cubic-bezier(0.25,1,0.5,1)",
                position: "relative",
                overflow: "hidden",
                ...style,
            }}
        >
            {/* Inner top highlight */}
            <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: `linear-gradient(90deg, transparent, ${accent}33, transparent)`,
                pointerEvents: "none",
                opacity: hovered ? 1 : 0.4,
                transition: "opacity 0.5s",
            }} />
            {children}
        </div>
    );
}

function PrimaryButton({ children, onClick, style = {} }) {
    const [hovered, setHovered] = useState(false);
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                padding: "clamp(12px,1.5vw,15px) clamp(24px,3vw,40px)",
                background: hovered
                    ? "linear-gradient(135deg, #1fd98e, #0ab876)"
                    : "linear-gradient(135deg, #10b076, #0a8c5e)",
                color: "#fff",
                border: "none",
                borderRadius: 100,
                fontSize: "clamp(12px,1.2vw,14px)",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                boxShadow: hovered
                    ? "0 0 40px rgba(16,217,138,0.55), 0 16px 40px rgba(16,185,120,0.35)"
                    : "0 8px 28px rgba(16,185,120,0.3)",
                transform: hovered ? "translateY(-3px)" : "translateY(0)",
                transition: "all 0.45s cubic-bezier(0.25,1,0.5,1)",
                position: "relative",
                overflow: "hidden",
                ...style,
            }}
        >
            <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
            {hovered && (
                <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)",
                    pointerEvents: "none",
                }} />
            )}
        </button>
    );
}

function GhostButton({ children, onClick, style = {} }) {
    const [hovered, setHovered] = useState(false);
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                padding: "clamp(12px,1.5vw,15px) clamp(24px,3vw,40px)",
                background: hovered ? "rgba(232,184,75,0.08)" : "transparent",
                color: hovered ? "#e8b84b" : "rgba(232,230,220,0.55)",
                border: `1px solid ${hovered ? "rgba(232,184,75,0.5)" : "rgba(255,255,255,0.12)"}`,
                borderRadius: 100,
                fontSize: "clamp(12px,1.2vw,14px)",
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                boxShadow: hovered ? "0 0 20px rgba(232,184,75,0.18), inset 0 1px 0 rgba(232,184,75,0.1)" : "none",
                transform: hovered ? "translateY(-3px)" : "translateY(0)",
                transition: "all 0.45s cubic-bezier(0.25,1,0.5,1)",
                ...style,
            }}
        >
            {children}
        </button>
    );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
    const [activeHotspot, setActiveHotspot] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [navMobileOpen, setNavMobileOpen] = useState(false);

    useEffect(() => {
        // Fonts
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
            "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap";
        document.head.appendChild(link);

        // Global styles
        const style = document.createElement("style");
        style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body {
        font-family: 'Be Vietnam Pro', sans-serif;
        background: #04080f;
        color: #e8e6e0;
        overflow-x: hidden;
      }
      ::selection { background: rgba(232,184,75,0.25); color: #faf8f2; }
      .display { font-family: 'Cormorant Garamond', serif; }
      ::-webkit-scrollbar { width: 3px; }
      ::-webkit-scrollbar-track { background: #04080f; }
      ::-webkit-scrollbar-thumb { background: linear-gradient(#e8b84b, #10d98a); border-radius: 2px; }

      @keyframes spin-slow {
        from { transform: translate(-50%,-50%) rotate(0deg); }
        to   { transform: translate(-50%,-50%) rotate(360deg); }
      }
      @keyframes spin-slow-reverse {
        from { transform: translate(-50%,-50%) rotate(0deg); }
        to   { transform: translate(-50%,-50%) rotate(-360deg); }
      }
      @keyframes pulse-ring {
        0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: 0.7; }
        50%       { transform: translate(-50%,-50%) scale(1.7); opacity: 0; }
      }
      @keyframes float-up {
        0%, 100% { transform: translateX(-50%) translateY(0); }
        50%       { transform: translateX(-50%) translateY(-10px); }
      }
      @keyframes aurora {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes scan {
        0%   { transform: translateY(-100%); opacity: 0; }
        10%  { opacity: 0.04; }
        90%  { opacity: 0.04; }
        100% { transform: translateY(100%); opacity: 0; }
      }
      @keyframes grain {
        0%, 100% { transform: translate(0,0); }
        25%       { transform: translate(-1%,-2%); }
        50%       { transform: translate(2%,1%); }
        75%       { transform: translate(-1%,2%); }
      }
      @keyframes dot-glow {
        0%, 100% { box-shadow: 0 0 6px #e8b84b80, 0 0 0px #e8b84b; }
        50%       { box-shadow: 0 0 14px #e8b84bcc, 0 0 28px #e8b84b55; }
      }
      @keyframes badge-shine {
        0%   { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
      @keyframes card-rise {
        from { opacity:0; transform: translateY(20px); }
        to   { opacity:1; transform: translateY(0); }
      }
      @keyframes progress-bar {
        from { width: 0; }
        to   { width: 100%; }
      }

      .spin-ring-1 { animation: spin-slow 30s linear infinite; }
      .spin-ring-2 { animation: spin-slow-reverse 20s linear infinite; }
      .float-indicator { animation: float-up 3.5s ease-in-out infinite; }
      .hotspot-ring { animation: pulse-ring 2.4s ease-out infinite; }
      .dot-animated { animation: dot-glow 2.5s ease-in-out infinite; }

      /* Responsive grid for feature cards */
      .feature-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
      }
      @media (max-width: 1024px) {
        .feature-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 640px) {
        .feature-grid { grid-template-columns: 1fr; }
      }

      /* Responsive philosophy layout */
      .philosophy-grid {
        display: grid;
        grid-template-columns: 1fr 1.4fr;
        gap: clamp(24px, 4vw, 52px);
        align-items: start;
      }
      @media (max-width: 860px) {
        .philosophy-grid { grid-template-columns: 1fr; }
      }

      /* Responsive making-of layout */
      .making-grid {
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: clamp(24px, 5vw, 64px);
        align-items: center;
      }
      @media (max-width: 780px) {
        .making-grid { grid-template-columns: 1fr; }
      }

      /* Nav mobile */
      .nav-desktop { display: flex; gap: 2px; }
      .nav-mobile-btn { display: none; }
      @media (max-width: 640px) {
        .nav-desktop { display: none; }
        .nav-mobile-btn { display: flex !important; }
      }

      /* Hotspot selector grid */
      .hotspot-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      @media (max-width: 400px) {
        .hotspot-grid { grid-template-columns: 1fr; }
      }

      /* Card hover tilt effect */
      .tilt-card { transition: transform 0.5s cubic-bezier(0.25,1,0.5,1); }
      .tilt-card:hover { transform: perspective(800px) rotateX(2deg) rotateY(-2deg) scale(1.02); }
    `;
        document.head.appendChild(style);

        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scroll = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setNavMobileOpen(false);
    };

    const activeSpot = hotspots.find((h) => h.id === activeHotspot);

    return (
        <div style={{ background: "#04080f", minHeight: "100vh", color: "#e8e6e0", position: "relative" }}>

            {/* ── NAV ─────────────────────────────────────────────────────────── */}
            <header style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
                padding: scrolled ? "10px 0" : "20px 0",
                background: scrolled
                    ? "rgba(4,8,15,0.96)"
                    : "linear-gradient(to bottom, rgba(4,8,15,0.8), transparent)",
                backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
                WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
                borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
                transition: "all 0.4s cubic-bezier(0.25,1,0.5,1)",
            }}>
                <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(16px,4vw,32px)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {/* Logo */}
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div className="dot-animated" style={{
                                width: 7, height: 7, borderRadius: "50%", background: "#e8b84b",
                            }} />
                            <span className="display" style={{ color: "#faf8f2", fontSize: "clamp(15px,1.6vw,19px)", fontWeight: 600, letterSpacing: "0.02em" }}>
                Thành Phố Tương Lai
              </span>
                        </div>
                        <p style={{ color: "rgba(232,184,75,0.5)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 3, paddingLeft: 17, fontWeight: 600 }}>
                            Bình Đẳng · Dân Chủ · Văn Minh
                        </p>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="nav-desktop">
                        {[["hero", "Trang chủ"], ["philosophy", "Tương tác"], ["features", "Giải mã"], ["making-of", "Chế tác"]].map(([id, label]) => (
                            <NavLink key={id} label={label} onClick={() => scroll(id)} />
                        ))}
                    </nav>

                    {/* Mobile hamburger */}
                    <button
                        className="nav-mobile-btn"
                        onClick={() => setNavMobileOpen(!navMobileOpen)}
                        style={{
                            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: "#faf8f2",
                            fontSize: 18, display: "none", alignItems: "center", justifyContent: "center",
                        }}
                    >
                        {navMobileOpen ? "✕" : "☰"}
                    </button>
                </div>

                {/* Mobile dropdown */}
                {navMobileOpen && (
                    <div style={{
                        background: "rgba(4,8,15,0.97)", backdropFilter: "blur(20px)",
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                        padding: "16px clamp(16px,4vw,32px)",
                        display: "flex", flexDirection: "column", gap: 4,
                    }}>
                        {[["hero", "Trang chủ"], ["philosophy", "Tương tác"], ["features", "Giải mã"], ["making-of", "Chế tác"]].map(([id, label]) => (
                            <button key={id} onClick={() => scroll(id)} style={{
                                background: "none", border: "none", cursor: "pointer",
                                color: "rgba(250,248,242,0.6)", fontSize: 14, fontFamily: "'Be Vietnam Pro', sans-serif",
                                fontWeight: 500, letterSpacing: "0.05em", padding: "12px 0", textAlign: "left",
                                borderBottom: "1px solid rgba(255,255,255,0.04)",
                            }}>
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </header>

            {/* ── HERO ────────────────────────────────────────────────────────── */}
            <section id="hero" style={{
                minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", overflow: "hidden",
                background: "radial-gradient(ellipse 120% 80% at 50% -10%, #0d1f3a 0%, #060b14 45%, #04080f 100%)",
                paddingTop: 100,
            }}>
                {/* Ambient mesh gradient */}
                <div style={{
                    position: "absolute", inset: 0, pointerEvents: "none",
                    background: `
            radial-gradient(ellipse 60% 50% at 20% 60%, rgba(16,217,138,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 30%, rgba(0,212,255,0.05) 0%, transparent 55%),
            radial-gradient(ellipse 70% 60% at 50% 110%, rgba(232,184,75,0.07) 0%, transparent 55%)
          `,
                }} />

                {/* Noise grain overlay */}
                <div style={{
                    position: "absolute", inset: "-50%", width: "200%", height: "200%",
                    opacity: 0.03, pointerEvents: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    animation: "grain 0.8s steps(1) infinite",
                }} />

                {/* Grid pattern */}
                <div style={{
                    position: "absolute", inset: 0, opacity: 0.025, pointerEvents: "none",
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
                    backgroundSize: "60px 60px",
                }} />

                {/* Orbiting rings */}
                <div className="spin-ring-1" style={{
                    position: "absolute", top: "50%", left: "50%",
                    width: "clamp(500px, 70vw, 900px)", height: "clamp(500px, 70vw, 900px)",
                    border: "1px solid rgba(232,184,75,0.06)",
                    borderRadius: "50%", pointerEvents: "none",
                }} />
                <div className="spin-ring-2" style={{
                    position: "absolute", top: "50%", left: "50%",
                    width: "clamp(350px, 50vw, 650px)", height: "clamp(350px, 50vw, 650px)",
                    border: "1px dashed rgba(0,212,255,0.08)",
                    borderRadius: "50%", pointerEvents: "none",
                }} />
                <div style={{
                    position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                    width: "clamp(600px, 85vw, 1100px)", height: "clamp(600px, 85vw, 1100px)",
                    background: "radial-gradient(circle, rgba(16,217,138,0.05) 0%, transparent 55%)",
                    borderRadius: "50%", pointerEvents: "none",
                }} />

                {/* Corner brackets */}
                {[
                    { top: "clamp(20px,6vh,80px)", left: "clamp(16px,4vw,80px)", borderTop: true, borderLeft: true },
                    { top: "clamp(20px,6vh,80px)", right: "clamp(16px,4vw,80px)", borderTop: true, borderRight: true },
                    { bottom: "clamp(20px,6vh,80px)", left: "clamp(16px,4vw,80px)", borderBottom: true, borderLeft: true },
                    { bottom: "clamp(20px,6vh,80px)", right: "clamp(16px,4vw,80px)", borderBottom: true, borderRight: true },
                ].map((pos, i) => (
                    <div key={i} style={{
                        position: "absolute",
                        top: pos.top, left: pos.left, right: pos.right, bottom: pos.bottom,
                        width: "clamp(24px,3vw,44px)", height: "clamp(24px,3vw,44px)",
                        borderTop: pos.borderTop ? "1px solid rgba(232,184,75,0.3)" : "none",
                        borderBottom: pos.borderBottom ? "1px solid rgba(232,184,75,0.3)" : "none",
                        borderLeft: pos.borderLeft ? "1px solid rgba(232,184,75,0.3)" : "none",
                        borderRight: pos.borderRight ? "1px solid rgba(232,184,75,0.3)" : "none",
                        pointerEvents: "none",
                    }} />
                ))}

                {/* Main content */}
                <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: 920, padding: "0 clamp(16px,4vw,32px)" }}>
                    {/* Badge */}
                    <div style={{
                        display: "inline-flex", alignItems: "center", gap: 10,
                        padding: "8px 20px", marginBottom: "clamp(24px,3vw,36px)",
                        border: "1px solid rgba(232,184,75,0.3)",
                        borderRadius: 100,
                        background: "rgba(232,184,75,0.06)",
                        backdropFilter: "blur(12px)",
                    }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#e8b84b", boxShadow: "0 0 8px #e8b84b" }} />
                        <span style={{ color: "#e8b84b", fontSize: "clamp(8px,0.9vw,10px)", letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 700 }}>
              Chủ Nghĩa Xã Hội Khoa Học
            </span>
                    </div>

                    {/* Headline */}
                    <h1 className="display" style={{
                        fontSize: "clamp(52px,9vw,104px)", fontWeight: 300, lineHeight: 1.0,
                        color: "rgba(250,248,242,0.92)", letterSpacing: "-0.02em", marginBottom: 4,
                    }}>
                        Thành Phố
                    </h1>
                    <h1 className="display" style={{
                        fontSize: "clamp(52px,9vw,104px)", fontWeight: 700, lineHeight: 1.0,
                        background: "linear-gradient(135deg, #c9962a 0%, #f0d060 40%, #e8b84b 70%, #b87c20 100%)",
                        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                        marginBottom: "clamp(24px,3vw,40px)", letterSpacing: "-0.02em",
                        filter: "drop-shadow(0 0 40px rgba(232,184,75,0.35))",
                    }}>
                        Tương Lai
                    </h1>

                    {/* Tag line */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(12px,2vw,24px)", marginBottom: "clamp(20px,2.5vw,44px)", flexWrap: "wrap" }}>
                        {["Bình Đẳng", "Dân Chủ", "Văn Minh"].map((w, i) => (
                            <span key={i} style={{ display: "flex", alignItems: "center", gap: "clamp(8px,1vw,16px)" }}>
                {i > 0 && <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(232,184,75,0.4)", display: "block" }} />}
                                <span style={{ color: "rgba(250,248,242,0.4)", fontSize: "clamp(10px,1vw,13px)", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500 }}>{w}</span>
              </span>
                        ))}
                    </div>

                    <p style={{
                        color: "rgba(250,248,242,0.45)", fontSize: "clamp(13px,1.4vw,16px)", lineHeight: 1.9,
                        maxWidth: 560, margin: "0 auto clamp(32px,4vw,52px)", fontWeight: 300,
                    }}>
                        Nơi kiến trúc đô thị phản chiếu bản chất của Dân chủ Xã hội chủ nghĩa và Nhà nước Pháp quyền — Lấy con người làm trung tâm.
                    </p>

                    {/* CTA Buttons */}
                    <div style={{ display: "flex", gap: "clamp(10px,1.5vw,16px)", justifyContent: "center", flexWrap: "wrap" }}>
                        <PrimaryButton onClick={() => scroll("philosophy")}>
                            Khám phá Mô hình ↓
                        </PrimaryButton>
                        <GhostButton onClick={() => scroll("features")}>
                            Giải mã chi tiết
                        </GhostButton>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div
                    className="float-indicator"
                    style={{ position: "absolute", bottom: "clamp(24px,4vh,44px)", left: "50%", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, cursor: "pointer", zIndex: 10 }}
                    onClick={() => scroll("philosophy")}
                >
                    <span style={{ color: "rgba(250,248,242,0.18)", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 600 }}>Cuộn xuống</span>
                    <div style={{ width: 1, height: "clamp(32px,4vh,48px)", background: "linear-gradient(to bottom, transparent, rgba(232,184,75,0.5))" }} />
                    <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#e8b84b", boxShadow: "0 0 8px #e8b84b" }} />
                </div>
            </section>

            {/* ── DIVIDER ──────────────────────────────────────────────────────── */}
            <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(232,184,75,0.4), rgba(16,217,138,0.3), rgba(232,184,75,0.4), transparent)" }} />

            {/* ── PHILOSOPHY ──────────────────────────────────────────────────── */}
            <section id="philosophy" style={{
                padding: "clamp(64px,10vw,120px) clamp(16px,4vw,32px)",
                background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(13,20,38,0.9) 0%, #04080f 60%)",
                position: "relative",
            }}>
                {/* Section ambient */}
                <div style={{
                    position: "absolute", inset: 0, pointerEvents: "none",
                    background: "radial-gradient(ellipse 40% 50% at 80% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)",
                }} />

                <div style={{ maxWidth: 1120, margin: "0 auto", position: "relative" }}>
                    {/* Section header */}
                    <AnimatedSection style={{ textAlign: "center", marginBottom: "clamp(40px,6vw,80px)" }}>
            <span style={{
                display: "inline-block", fontSize: "clamp(9px,0.9vw,10px)", letterSpacing: "0.22em",
                textTransform: "uppercase", color: "#10d98a", fontWeight: 700,
                marginBottom: 16, padding: "6px 18px",
                border: "1px solid rgba(16,217,138,0.2)", borderRadius: 100,
                background: "rgba(16,217,138,0.06)",
            }}>
              Triết học & Tương tác
            </span>
                        <h2 className="display" style={{
                            fontSize: "clamp(30px,5vw,60px)", fontWeight: 600,
                            color: "#faf8f2", lineHeight: 1.1, marginBottom: 20,
                        }}>
                            Hạ tầng cơ sở quyết định<br />
                            <em style={{ fontStyle: "italic", fontWeight: 400, color: "#10d98a" }}>Kiến trúc thượng tầng</em>
                        </h2>
                        <p style={{ color: "rgba(232,230,220,0.45)", fontSize: "clamp(13px,1.3vw,15px)", maxWidth: 520, margin: "0 auto", lineHeight: 1.85, fontWeight: 300 }}>
                            Trong nhà nước pháp quyền XHCN, mọi quyền lực thuộc về nhân dân. Quy hoạch thành phố không có khu vực bị cô lập.
                        </p>
                    </AnimatedSection>

                    <div className="philosophy-grid">
                        {/* Left panel */}
                        <AnimatedSection delay={100}>
                            <GlassCard accent="#e8b84b" hoverScale={false} style={{ padding: "clamp(24px,3vw,44px)", position: "sticky", top: 100 }}>
                                <div style={{ width: 36, height: 2, background: "linear-gradient(90deg, #e8b84b, transparent)", marginBottom: 28, borderRadius: 1 }} />
                                <p style={{ color: "rgba(232,230,220,0.3)", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: 8, fontWeight: 700 }}>
                                    Ý tưởng cốt lõi
                                </p>
                                <h3 className="display" style={{ color: "#faf8f2", fontSize: "clamp(20px,2.5vw,28px)", fontWeight: 600, marginBottom: 18, lineHeight: 1.3 }}>
                                    Một đô thị<br /><span style={{ color: "#e8b84b" }}>cho con người</span>
                                </h3>
                                <p style={{ color: "rgba(232,230,220,0.5)", fontSize: "clamp(12px,1.1vw,14px)", lineHeight: 1.85, marginBottom: 22, fontWeight: 300 }}>
                                    Đường giao thông dạng vòng cung và cầu vượt trung tâm thể hiện sự kết nối liên tục. Dòng sông sinh thái đại diện cho sự hài hòa giữa phát triển kinh tế và bảo vệ tự nhiên.
                                </p>

                                <div style={{
                                    background: "rgba(232,184,75,0.06)",
                                    border: "1px solid rgba(232,184,75,0.18)",
                                    borderRadius: 12, padding: "12px 16px", marginBottom: 24,
                                }}>
                                    <p style={{ color: "#e8b84b", fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, marginBottom: 5 }}>
                                        Chất liệu tái chế
                                    </p>
                                    <p style={{ color: "rgba(232,230,220,0.45)", fontSize: "clamp(11px,1vw,12px)", lineHeight: 1.7, fontWeight: 300 }}>
                                        Xốp · Giấy bìa · Que kem · Nắp chai · Màu Acrylic
                                    </p>
                                </div>

                                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
                                    {activeSpot ? (
                                        <div style={{ animation: "card-rise 0.35s cubic-bezier(0.25,1,0.5,1)" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                                                <div style={{
                                                    width: 36, height: 36, borderRadius: "50%",
                                                    background: `${activeSpot.accent}15`,
                                                    border: `1px solid ${activeSpot.accent}35`,
                                                    display: "flex", alignItems: "center", justifyContent: "center",
                                                    fontSize: 16, boxShadow: `0 0 16px ${activeSpot.accent}20`,
                                                }}>{activeSpot.icon}</div>
                                                <div>
                                                    <p style={{ color: "#faf8f2", fontSize: "clamp(12px,1.1vw,13px)", fontWeight: 600, marginBottom: 2 }}>{activeSpot.title}</p>
                                                    <p style={{ color: activeSpot.accent, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700 }}>{activeSpot.subtitle}</p>
                                                </div>
                                            </div>
                                            <p style={{ color: "rgba(232,230,220,0.45)", fontSize: "clamp(11px,1vw,12px)", lineHeight: 1.85, fontWeight: 300 }}>{activeSpot.details}</p>
                                        </div>
                                    ) : (
                                        <p style={{ color: "rgba(232,230,220,0.2)", fontSize: "clamp(11px,1vw,12px)", fontStyle: "italic", lineHeight: 1.75 }}>
                                            ← Nhấn vào các điểm sáng trên ảnh để khám phá ý nghĩa triết học của từng khu vực đô thị.
                                        </p>
                                    )}
                                </div>
                            </GlassCard>
                        </AnimatedSection>

                        {/* Right: image + hotspots */}
                        <AnimatedSection delay={200}>
                            <div>
                                {/* Cinematic image frame */}
                                <div className="tilt-card" style={{
                                    background: "rgba(255,255,255,0.02)",
                                    backdropFilter: "blur(16px)",
                                    borderRadius: 20, padding: 12,
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    boxShadow: "0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.06)",
                                    marginBottom: 14,
                                }}>
                                    <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", background: "#0a0e18" }}>
                                        <img
                                            src={CITY_IMG}
                                            alt="Mô hình 3D Thành phố Tương lai"
                                            style={{ width: "100%", display: "block", borderRadius: 12, filter: "brightness(0.8) contrast(1.1) saturate(1.15)" }}
                                        />

                                        {/* Vignette */}
                                        <div style={{
                                            position: "absolute", inset: 0, borderRadius: 12,
                                            background: "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(4,8,15,0.55) 100%)",
                                            pointerEvents: "none",
                                        }} />

                                        {/* Ambient glow for active hotspot */}
                                        {activeSpot && (
                                            <div style={{
                                                position: "absolute", inset: 0, borderRadius: 12,
                                                background: `radial-gradient(ellipse 60% 60% at ${activeSpot.left} ${activeSpot.top}, ${activeSpot.accent}20 0%, transparent 60%)`,
                                                pointerEvents: "none",
                                                transition: "all 0.6s cubic-bezier(0.25,1,0.5,1)",
                                            }} />
                                        )}

                                        {/* Scan line */}
                                        <div style={{
                                            position: "absolute", left: 0, right: 0, height: "60%",
                                            background: "linear-gradient(to bottom, transparent, rgba(0,212,255,0.03), transparent)",
                                            pointerEvents: "none", animation: "scan 6s ease-in-out infinite",
                                        }} />

                                        {/* Hotspot markers */}
                                        {hotspots.map((spot) => {
                                            const isActive = activeHotspot === spot.id;
                                            const isRightSide = parseFloat(spot.left) > 55;
                                            return (
                                                <div
                                                    key={spot.id}
                                                    onClick={() => setActiveHotspot(isActive ? null : spot.id)}
                                                    style={{ position: "absolute", top: spot.top, left: spot.left, transform: "translate(-50%,-50%)", cursor: "pointer", zIndex: 20 }}
                                                >
                                                    {/* Pulse rings */}
                                                    <div className="hotspot-ring" style={{
                                                        position: "absolute", top: "50%", left: "50%",
                                                        width: isActive ? 52 : 36, height: isActive ? 52 : 36,
                                                        border: `1.5px solid ${spot.accent}`,
                                                        borderRadius: "50%", pointerEvents: "none",
                                                        transition: "width 0.4s, height 0.4s",
                                                    }} />
                                                    <div className="hotspot-ring" style={{
                                                        position: "absolute", top: "50%", left: "50%",
                                                        width: isActive ? 70 : 50, height: isActive ? 70 : 50,
                                                        border: `1px solid ${spot.accent}50`,
                                                        borderRadius: "50%", pointerEvents: "none",
                                                        animationDelay: "0.6s",
                                                        transition: "width 0.4s, height 0.4s",
                                                    }} />

                                                    {/* Core dot */}
                                                    <div style={{
                                                        width: isActive ? 20 : 14, height: isActive ? 20 : 14,
                                                        borderRadius: "50%",
                                                        background: isActive ? spot.accent : "rgba(255,255,255,0.9)",
                                                        border: `2px solid ${spot.accent}`,
                                                        boxShadow: isActive
                                                            ? `0 0 24px ${spot.accent}, 0 0 8px ${spot.accent}, inset 0 0 4px rgba(255,255,255,0.3)`
                                                            : `0 2px 10px rgba(0,0,0,0.5), 0 0 6px ${spot.accent}60`,
                                                        transition: "all 0.4s cubic-bezier(0.25,1,0.5,1)",
                                                        position: "relative", zIndex: 2,
                                                    }} />

                                                    {/* Tooltip */}
                                                    {isActive && (
                                                        <div style={{
                                                            position: "absolute",
                                                            ...(isRightSide ? { right: "calc(100% + 16px)" } : { left: "calc(100% + 16px)" }),
                                                            top: "50%", transform: "translateY(-50%)",
                                                            background: "rgba(4,8,15,0.95)",
                                                            backdropFilter: "blur(16px)",
                                                            border: `1px solid ${spot.accent}35`,
                                                            borderLeft: !isRightSide ? `2px solid ${spot.accent}` : "none",
                                                            borderRight: isRightSide ? `2px solid ${spot.accent}` : "none",
                                                            borderRadius: 12, padding: "14px 18px",
                                                            width: "clamp(150px,20vw,185px)",
                                                            pointerEvents: "none", zIndex: 30,
                                                            boxShadow: `0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)`,
                                                            animation: "card-rise 0.3s cubic-bezier(0.25,1,0.5,1)",
                                                        }}>
                                                            <div style={{ width: "100%", height: 2, background: `linear-gradient(90deg, ${spot.accent}, transparent)`, borderRadius: 1, marginBottom: 10 }} />
                                                            <p style={{ color: spot.accent, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>
                                                                {spot.icon} {spot.title}
                                                            </p>
                                                            <p style={{ color: "rgba(232,230,220,0.6)", fontSize: "clamp(10px,0.9vw,11px)", lineHeight: 1.6, fontWeight: 300 }}>
                                                                {spot.text}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}

                                        {/* Image label */}
                                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px 16px 16px", background: "linear-gradient(to top, rgba(4,8,15,0.85) 0%, transparent 100%)" }}>
                                            <p style={{ color: "rgba(232,230,220,0.35)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 4, fontWeight: 600 }}>
                                                Mô hình vật lý
                                            </p>
                                            <p className="display" style={{ color: "#faf8f2", fontSize: "clamp(14px,1.5vw,18px)", fontWeight: 600 }}>
                                                Đồ án Thành Phố Tương Lai
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Hotspot selector buttons */}
                                <div className="hotspot-grid">
                                    {hotspots.map((spot) => {
                                        const isActive = activeHotspot === spot.id;
                                        return (
                                            <HotspotButton
                                                key={spot.id}
                                                spot={spot}
                                                isActive={isActive}
                                                onClick={() => setActiveHotspot(isActive ? null : spot.id)}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* ── ORNAMENTAL DIVIDER ───────────────────────────────────────────── */}
            <div style={{
                background: "rgba(6,12,22,0.9)", padding: "clamp(20px,2.5vw,30px) clamp(16px,4vw,32px)",
                textAlign: "center", position: "relative", overflow: "hidden",
                borderTop: "1px solid rgba(255,255,255,0.04)",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
            }}>
                <div style={{
                    position: "absolute", inset: 0, opacity: 0.04,
                    backgroundImage: "repeating-linear-gradient(45deg, #e8b84b 0, #e8b84b 1px, transparent 0, transparent 50%)",
                    backgroundSize: "8px 8px",
                }} />
                <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(16px,3vw,32px)" }}>
                    <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, rgba(232,184,75,0.35))" }} />
                    <span className="display" style={{
                        color: "rgba(232,184,75,0.7)", fontSize: "clamp(14px,1.6vw,19px)", fontStyle: "italic", fontWeight: 400,
                        whiteSpace: "nowrap",
                    }}>
            "Lấy con người làm trung tâm"
          </span>
                    <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, rgba(232,184,75,0.35))" }} />
                </div>
            </div>

            {/* ── FEATURES ─────────────────────────────────────────────────────── */}
            <section id="features" style={{
                padding: "clamp(64px,10vw,120px) clamp(16px,4vw,32px)",
                background: "radial-gradient(ellipse 100% 50% at 50% 0%, rgba(8,14,28,1) 0%, #04080f 60%)",
                position: "relative",
            }}>
                <div style={{
                    position: "absolute", inset: 0, pointerEvents: "none",
                    background: `
            radial-gradient(ellipse 35% 40% at 10% 50%, rgba(167,139,250,0.04) 0%, transparent 60%),
            radial-gradient(ellipse 35% 40% at 90% 50%, rgba(16,217,138,0.04) 0%, transparent 60%)
          `,
                }} />

                <div style={{ maxWidth: 1120, margin: "0 auto", position: "relative" }}>
                    <AnimatedSection style={{ marginBottom: "clamp(40px,5vw,64px)" }}>
                        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "clamp(16px,3vw,40px)", flexWrap: "wrap" }}>
                            <div>
                <span style={{ fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "#10d98a", fontWeight: 700, display: "block", marginBottom: 12 }}>
                  Giải mã đô thị
                </span>
                                <h2 className="display" style={{ fontSize: "clamp(26px,4vw,52px)", fontWeight: 600, color: "#faf8f2", lineHeight: 1.15 }}>
                                    Dân chủ · Pháp quyền<br />
                                    <span style={{ fontWeight: 300, fontStyle: "italic", color: "#10d98a" }}>Được kiến trúc hóa</span>
                                </h2>
                            </div>
                            <p style={{ color: "rgba(232,230,220,0.35)", fontSize: "clamp(12px,1.1vw,13px)", maxWidth: 280, lineHeight: 1.8, fontWeight: 300 }}>
                                Các trục cấu trúc chuyển thể lý luận xã hội chủ nghĩa sang cấu trúc đô thị thực tiễn.
                            </p>
                        </div>
                    </AnimatedSection>

                    <div className="feature-grid">
                        {features.map((card, i) => (
                            <AnimatedSection key={card.id} delay={i * 80}>
                                <FeatureCard card={card} />
                            </AnimatedSection>
                        ))}
                    </div>

                    {/* Quote block */}
                    <AnimatedSection delay={200} style={{ marginTop: "clamp(32px,4vw,52px)" }}>
                        <div style={{
                            borderRadius: 20,
                            background: "rgba(255,255,255,0.02)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid rgba(232,184,75,0.15)",
                            padding: "clamp(28px,4vw,52px) clamp(24px,5vw,60px)",
                            textAlign: "center", position: "relative", overflow: "hidden",
                            boxShadow: "0 0 80px rgba(232,184,75,0.06), inset 0 1px 0 rgba(232,184,75,0.1)",
                        }}>
                            <div style={{
                                position: "absolute", inset: 0, opacity: 0.04,
                                backgroundImage: "radial-gradient(circle, #e8b84b 1px, transparent 1px)",
                                backgroundSize: "28px 28px",
                            }} />
                            <div style={{ position: "relative" }}>
                                <div style={{ width: 1, height: "clamp(24px,3vw,36px)", background: "linear-gradient(to bottom, transparent, rgba(232,184,75,0.4))", margin: "0 auto 20px" }} />
                                <p className="display" style={{
                                    color: "rgba(250,248,242,0.8)", fontSize: "clamp(14px,1.6vw,20px)",
                                    fontStyle: "italic", fontWeight: 400, lineHeight: 1.85,
                                    maxWidth: 640, margin: "0 auto 18px",
                                }}>
                                    "Thành phố xã hội chủ nghĩa không phải là những khối bê tông vô cảm phân chia tài sản, mà là một sinh thể đồng vận, nơi cuộc đời mỗi người tốt đẹp hơn nhờ không gian công cộng đại đồng."
                                </p>
                                <p style={{ color: "rgba(232,184,75,0.45)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>
                                    — Nhóm nghiên cứu Đồ án Triết học
                                </p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* ── MAKING OF ────────────────────────────────────────────────────── */}
            <section id="making-of" style={{
                padding: "clamp(64px,10vw,120px) clamp(16px,4vw,32px)",
                background: "radial-gradient(ellipse 80% 60% at 0% 50%, rgba(6,16,28,0.9) 0%, #04080f 55%)",
                position: "relative",
            }}>
                <div style={{
                    position: "absolute", inset: 0, pointerEvents: "none",
                    background: "radial-gradient(ellipse 40% 50% at 100% 60%, rgba(16,217,138,0.04) 0%, transparent 55%)",
                }} />

                <div style={{ maxWidth: 1120, margin: "0 auto", position: "relative" }}>
                    <div className="making-grid">
                        {/* Left: image card */}
                        <AnimatedSection delay={100}>
                            <GlassCard accent="#10d98a" hoverScale={false} style={{ overflow: "visible" }}>
                                <div style={{ borderRadius: "inherit", overflow: "hidden" }}>
                                    <div style={{ position: "relative", overflow: "hidden" }}>
                                        <img
                                            src={CITY_IMG}
                                            alt="Mô hình 3D thành phố"
                                            style={{ width: "100%", display: "block", filter: "brightness(0.75) saturate(1.2) contrast(1.05)" }}
                                        />
                                        <div style={{
                                            position: "absolute", inset: 0,
                                            background: "linear-gradient(to top, rgba(4,8,15,0.85) 0%, rgba(4,8,15,0.2) 40%, transparent 70%)",
                                        }} />
                                        <div style={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
                                            <p style={{ color: "rgba(232,230,220,0.35)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 5, fontWeight: 600 }}>Mô hình vật lý</p>
                                            <p className="display" style={{ color: "#faf8f2", fontSize: "clamp(15px,1.6vw,19px)", fontWeight: 600 }}>Đồ án Thành Phố Tương Lai</p>
                                        </div>
                                    </div>

                                    {/* Materials strip */}
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(255,255,255,0.04)" }}>
                                        {materials.map((m) => (
                                            <div key={m.name} style={{
                                                background: "rgba(255,255,255,0.02)",
                                                padding: "clamp(10px,1.5vw,16px) 10px", textAlign: "center",
                                                transition: "background 0.3s",
                                            }}
                                                 onMouseEnter={e => e.currentTarget.style.background = "rgba(16,217,138,0.08)"}
                                                 onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                                            >
                                                <span style={{ fontSize: "clamp(16px,1.8vw,22px)", display: "block", marginBottom: 5 }}>{m.icon}</span>
                                                <span style={{ color: "rgba(232,230,220,0.35)", fontSize: 9, fontWeight: 600, letterSpacing: "0.05em" }}>{m.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </GlassCard>
                        </AnimatedSection>

                        {/* Right: text */}
                        <AnimatedSection delay={200}>
                            <div>
                                <div style={{ width: 36, height: 2, background: "linear-gradient(90deg, #e8b84b, transparent)", marginBottom: 20, borderRadius: 1 }} />
                                <span style={{ fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "#10d98a", fontWeight: 700, display: "block", marginBottom: 14 }}>
                  Kiến tạo thực tế
                </span>
                                <h2 className="display" style={{ fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 600, color: "#faf8f2", lineHeight: 1.15, marginBottom: 20 }}>
                                    Từ Ý Tưởng<br />
                                    <span style={{ fontWeight: 300, fontStyle: "italic", color: "#10d98a" }}>Đến Hiện Thực</span>
                                </h2>
                                <p style={{ color: "rgba(232,230,220,0.45)", fontSize: "clamp(12px,1.2vw,14px)", lineHeight: 1.9, marginBottom: 20, fontWeight: 300 }}>
                                    Mô hình được hiện thực hóa từ những vật liệu đơn giản: Xốp, giấy bìa, que kem, nắp chai và màu vẽ. Một xã hội tốt đẹp bắt đầu từ sự đoàn kết, tái chế xanh và một tầm nhìn quy hoạch đúng đắn.
                                </p>

                                <div style={{
                                    background: "rgba(16,217,138,0.05)",
                                    border: "1px solid rgba(16,217,138,0.15)",
                                    borderLeft: "3px solid #10d98a",
                                    borderRadius: 12, padding: "14px 18px", marginBottom: "clamp(24px,3vw,36px)",
                                }}>
                                    <p style={{ color: "rgba(16,217,138,0.8)", fontSize: "clamp(11px,1vw,12px)", lineHeight: 1.8 }}>
                                        ✔️ Quy trình chế tác chứng minh: Một xã hội sinh thái, bền vững và tốt đẹp luôn bắt nguồn từ các hành vi nhỏ bé nhưng chứa đựng sự đoàn kết và ước vọng kiến tạo tương lai.
                                    </p>
                                </div>

                                {steps.map((step, i) => (
                                    <StepRow key={step.num} step={step} delay={i * 60} />
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* ── FOOTER ───────────────────────────────────────────────────────── */}
            <footer style={{
                background: "#020509",
                borderTop: "1px solid rgba(255,255,255,0.05)",
                padding: "clamp(40px,6vw,64px) clamp(16px,4vw,32px) clamp(24px,3vw,40px)",
                position: "relative", overflow: "hidden",
            }}>
                <div style={{
                    position: "absolute", inset: 0,
                    background: "radial-gradient(ellipse 60% 80% at 50% 110%, rgba(16,217,138,0.05) 0%, transparent 55%)",
                    pointerEvents: "none",
                }} />
                <div style={{ maxWidth: 1120, margin: "0 auto", position: "relative" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 40, flexWrap: "wrap", marginBottom: "clamp(32px,4vw,48px)" }}>
                        <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#e8b84b", boxShadow: "0 0 8px #e8b84b80" }} />
                                <span className="display" style={{ color: "#faf8f2", fontSize: "clamp(16px,1.6vw,20px)", fontWeight: 600 }}>
                  Thành Phố Tương Lai
                </span>
                            </div>
                            <p style={{ color: "rgba(232,184,75,0.35)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", paddingLeft: 16, fontWeight: 600 }}>
                                Bình Đẳng · Dân Chủ · Văn Minh
                            </p>
                        </div>
                        <nav style={{ display: "flex", gap: "clamp(14px,2vw,28px)", flexWrap: "wrap" }}>
                            {[["hero", "Trang chủ"], ["philosophy", "Tương tác"], ["features", "Giải mã"], ["making-of", "Chế tác"]].map(([id, label]) => (
                                <button key={id} onClick={() => scroll(id)} style={{
                                    background: "none", border: "none", cursor: "pointer",
                                    color: "rgba(232,230,220,0.25)", fontSize: "clamp(11px,1vw,12px)",
                                    fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 500,
                                    letterSpacing: "0.06em", textTransform: "uppercase", padding: 0,
                                    transition: "color 0.3s",
                                }}
                                        onMouseEnter={e => e.target.style.color = "#e8b84b"}
                                        onMouseLeave={e => e.target.style.color = "rgba(232,230,220,0.25)"}
                                >{label}</button>
                            ))}
                        </nav>
                    </div>

                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "clamp(16px,2vw,24px)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                        <p style={{ color: "rgba(232,230,220,0.15)", fontSize: "clamp(10px,0.9vw,11px)" }}>
                            © {new Date().getFullYear()} Nhóm nghiên cứu Đô thị Tương lai
                        </p>
                        <p style={{ color: "rgba(232,230,220,0.08)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase" }}>
                            Socialist Democracy · Rule of Law · Vietnam
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

// ─── MICRO COMPONENTS ─────────────────────────────────────────────────────────

function NavLink({ label, onClick }) {
    const [hovered, setHovered] = useState(false);
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: hovered ? "rgba(255,255,255,0.05)" : "none",
                border: "none", cursor: "pointer",
                padding: "8px 16px",
                color: hovered ? "rgba(250,248,242,0.9)" : "rgba(250,248,242,0.4)",
                fontSize: 11, fontFamily: "'Be Vietnam Pro', sans-serif",
                fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase",
                borderRadius: 8, transition: "all 0.3s cubic-bezier(0.25,1,0.5,1)",
            }}
        >
            {label}
        </button>
    );
}

function HotspotButton({ spot, isActive, onClick }) {
    const [hovered, setHovered] = useState(false);
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                padding: "clamp(10px,1.2vw,14px) clamp(12px,1.5vw,16px)",
                background: isActive
                    ? `linear-gradient(135deg, ${spot.accent}22, ${spot.accent}10)`
                    : hovered ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                border: isActive
                    ? `1px solid ${spot.accent}50`
                    : hovered ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 12, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 10,
                transition: "all 0.4s cubic-bezier(0.25,1,0.5,1)",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                backdropFilter: "blur(12px)",
                boxShadow: isActive ? `0 4px 24px ${spot.accent}20, inset 0 1px 0 ${spot.accent}15` : "none",
                transform: hovered && !isActive ? "translateY(-1px)" : "translateY(0)",
            }}
        >
      <span style={{
          fontSize: "clamp(15px,1.6vw,18px)",
          filter: isActive ? `drop-shadow(0 0 6px ${spot.accent})` : "none",
          transition: "filter 0.3s",
      }}>{spot.icon}</span>
            <div style={{ textAlign: "left" }}>
                <p style={{ fontSize: "clamp(10px,0.95vw,11px)", fontWeight: 700, color: isActive ? "#faf8f2" : "rgba(232,230,220,0.6)", lineHeight: 1.3 }}>{spot.title}</p>
                <p style={{ fontSize: "clamp(9px,0.85vw,10px)", color: isActive ? spot.accent : "rgba(232,230,220,0.3)", marginTop: 2, letterSpacing: "0.04em" }}>{spot.subtitle}</p>
            </div>
        </button>
    );
}

function FeatureCard({ card }) {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: hovered ? `rgba(255,255,255,0.04)` : "rgba(255,255,255,0.02)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderRadius: 20,
                padding: "clamp(24px,2.5vw,36px) clamp(20px,2vw,28px)",
                height: "100%",
                border: hovered ? `1px solid ${card.color}40` : "1px solid rgba(255,255,255,0.06)",
                boxShadow: hovered
                    ? `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px ${card.color}15, inset 0 1px 0 ${card.color}15`
                    : "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)",
                transform: hovered ? "translateY(-6px)" : "translateY(0)",
                transition: "all 0.5s cubic-bezier(0.25,1,0.5,1)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Top color accent bar */}
            <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, ${card.color}, transparent)`,
                opacity: hovered ? 1 : 0.4,
                transition: "opacity 0.5s",
                borderRadius: "20px 20px 0 0",
            }} />

            {/* Bottom ambient glow */}
            {hovered && (
                <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0, height: "50%",
                    background: `radial-gradient(ellipse at 50% 100%, ${card.glow} 0%, transparent 70%)`,
                    pointerEvents: "none",
                }} />
            )}

            <span style={{
                fontSize: "clamp(26px,2.8vw,36px)", display: "block", marginBottom: 18,
                filter: hovered ? `drop-shadow(0 0 10px ${card.color}80)` : "none",
                transition: "filter 0.5s",
            }}>{card.icon}</span>

            <span style={{
                display: "inline-block", padding: "3px 12px",
                background: `${card.color}12`,
                color: card.color,
                fontSize: 8, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase",
                borderRadius: 100, marginBottom: 12,
                border: `1px solid ${card.color}25`,
            }}>{card.label}</span>

            <h3 style={{ fontSize: "clamp(12px,1.15vw,14px)", fontWeight: 700, color: hovered ? "#faf8f2" : "rgba(232,230,220,0.8)", marginBottom: 10, lineHeight: 1.45, transition: "color 0.3s" }}>{card.title}</h3>
            <p style={{ fontSize: "clamp(11px,1vw,12px)", color: "rgba(232,230,220,0.38)", lineHeight: 1.85, fontWeight: 300 }}>{card.text}</p>
        </div>
    );
}

function StepRow({ step, delay }) {
    const ref = useRef(null);
    const inView = useInView(ref);
    return (
        <div
            ref={ref}
            style={{
                display: "flex", gap: 16, marginBottom: 18, alignItems: "flex-start",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateX(0)" : "translateX(-16px)",
                transition: `opacity 0.6s cubic-bezier(0.25,1,0.5,1) ${delay}ms, transform 0.6s cubic-bezier(0.25,1,0.5,1) ${delay}ms`,
            }}
        >
      <span className="display" style={{
          fontSize: "clamp(16px,1.8vw,20px)", fontWeight: 600,
          color: "rgba(232,184,75,0.35)", minWidth: 28, lineHeight: 1,
      }}>{step.num}</span>
            <div style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 16, flex: 1 }}>
                <p style={{ fontSize: "clamp(12px,1.1vw,13px)", fontWeight: 600, color: "rgba(232,230,220,0.8)", marginBottom: 3 }}>{step.title}</p>
                <p style={{ fontSize: "clamp(11px,1vw,12px)", color: "rgba(232,230,220,0.3)", fontWeight: 300 }}>{step.desc}</p>
            </div>
        </div>
    );
}