import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { useActiveSection } from "../hooks/useActiveSection.js";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "profiles", label: "Profiles" },
  { id: "achievements", label: "Awards" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((n) => n.id));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} aria-label="Primary">
      <div className="container navbar-inner">
        <button className="navbar-logo" onClick={() => goTo("home")} aria-label="Mirudula S — back to top">
          mirudula<span className="logo-dot">.</span>
        </button>

        <div className="navbar-links">
          {NAV_ITEMS.slice(1, 8).map((item) => (
            <button
              key={item.id}
              onClick={() => goTo(item.id)}
              className={`navbar-link ${activeId === item.id ? "active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="navbar-right">
          <button className="navbar-cta" onClick={() => goTo("contact")}>
            Let's talk <FiArrowUpRight size={15} />
          </button>
          <button
            className="navbar-burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="container">
              {NAV_ITEMS.map((item, i) => (
                <button key={item.id} onClick={() => goTo(item.id)} className="navbar-link">
                  <span className="navbar-mobile-index">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
