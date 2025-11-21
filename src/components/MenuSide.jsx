import React from "react";
import { motion } from "framer-motion";

// container + item variants (based on your template)
const containerVars = {
  initial: {
    transition: { staggerChildren: 0.06, staggerDirection: -1 },
  },
  open: {
    transition: { delayChildren: 0.2, staggerChildren: 0.06, staggerDirection: 1 },
  },
};

const itemVars = {
  initial: {
    y: 50,
    opacity: 0,
    transition: { duration: 0.55, ease: [0.37, 0, 0.63, 1] },
  },
  open: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0, 0.55, 0.45, 1] },
  },
};

export const MenuSide = ({ items = [], side = "left", className = "" }) => {
  // inline positioning for left / right columns inside the full-screen menu
  const posStyle =
    side === "left"
      ? { left: "6%", textAlign: "left", alignItems: "flex-start" }
      : { right: "6%", textAlign: "right", alignItems: "flex-end" };

  return (
    <motion.ul
      className={`menu-side ${className} flex flex-col justify-center items-center`}
      variants={containerVars}
      initial="initial"
      animate="open"
      exit="initial"
      
    >
      {items.map((it, i) => (
        <motion.li
          key={it.title + i}
          variants={itemVars}
          className={`menu-item ${side === "left" ? "menu-item--left" : "menu-item--right"}`}
          style={{
            listStyle: "none",
            margin: 0,
            position: "relative", // ensure absolute children (index) position correctly
          }}
        >
          {/* index for left side: 01, 02, 03 (super small, top-right of the item) */}
          {side === "left" && (
            <span className="menu-index" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}

          <a
            href={it.link}
            className="menu-link"
            style={{
              display: "inline-block",
              lineHeight: 1,
              fontWeight: 700,
              color: "#E9C6DD",
              textDecoration: "none",
            }}
          >
            {it.title}
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default MenuSide;