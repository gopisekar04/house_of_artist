import React from "react";
import { motion } from "framer-motion";

const containerVars = {
  initial: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
  open: { transition: { delayChildren: 0.2, staggerChildren: 0.06, staggerDirection: 1 } },
};

const itemVars = {
  initial: { y: 50, opacity: 0, transition: { duration: 0.55, ease: [0.37, 0, 0.63, 1] } },
  open: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0, 0.55, 0.45, 1] } },
};

const MenuSideLeft = ({ items = [], className = "" }) => {
  return (
    <motion.ul
      className={`w-full menu-side menu-side--left ${className} flex flex-col justify-center items-center md:items-start`}
      variants={containerVars}
      initial="initial"
      animate="open"
      exit="initial"
    >
      {items.map((it, i) => (
        <motion.li
          key={it.title + i}
          variants={itemVars}
          className="menu-item menu-item--left"
          style={{ listStyle: "none", margin: 0, position: "relative" }}
        >
          <span className="menu-index" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>

          <a href={it.link} className="menu-link">
            {it.title}
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default MenuSideLeft;