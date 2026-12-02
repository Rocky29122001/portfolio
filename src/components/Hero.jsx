import { motion as Motion } from "framer-motion";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import NeonGlyphs from "./reactbits/NeonGlyphs";
import profile from "../assets/myprofile.png";
import { useThemeMode } from "../themeMode";

const GLYPH_COLORS = ["#a6f3fa", "#6fd6f7", "#af9cf5", "#e88fce"];

const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => {
    const isLight = useThemeMode() === "light";
    return (
    <section className="hero" id="home">
        <NeonGlyphs
            className="hero-glyphs"
            aria-hidden="true"
            colors={GLYPH_COLORS}
            cellSize={18}
            depth={6}
            density={0.11}
            speed={0.12}
            glow={0.4}
            flicker={0.15}
            scramble={0.25}
            aberration={0.15}
            opacity={isLight ? 0.42 : 0.65}
            lightMode={isLight}
            dpr={1}
        />
        <div className="hero-fade" aria-hidden="true" />

        <div className="hero-inner">
            <div className="hero-copy">
                <Motion.p className="hero-eyebrow" {...rise(0.2)}>
                    <span className="status-dot" aria-hidden="true" />
                    Available for work · Mandalay, Myanmar
                </Motion.p>

                <Motion.h1 className="hero-title" {...rise(0.3)}>
                    Naing Khant
                </Motion.h1>

                <Motion.p className="hero-lead" {...rise(0.45)}>
                    Backend-focused software developer building scalable, secure
                    systems with Laravel, and the web and mobile apps on top of them.
                </Motion.p>

                <Motion.div className="hero-cta" {...rise(0.6)}>
                    <a href="#work" className="btn">
                        View work <FaArrowRight aria-hidden="true" />
                    </a>
                    <a href="#contact" className="btn btn-ghost">
                        Get in touch
                    </a>
                    <a href={`${import.meta.env.BASE_URL}NKCV.pdf`} className="btn btn-ghost" download="Naing-Khant-CV.pdf">
                        Download CV <FaDownload aria-hidden="true" />
                    </a>
                </Motion.div>
            </div>

            <Motion.figure
                className="hero-photo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
                <img src={profile} alt="Naing Khant" width="640" height="800" fetchPriority="high" />
            </Motion.figure>
        </div>

        <Motion.a
            href="#work"
            className="hero-scroll"
            aria-label="Scroll to selected work"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
        >
            <span>Scroll</span>
            <span className="hero-scroll-line" aria-hidden="true" />
        </Motion.a>
    </section>
    );
};

export default Hero;
