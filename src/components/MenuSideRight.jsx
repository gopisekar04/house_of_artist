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

const MenuSideRight = ({ items = [], className = "" }) => {

  return (<div className="flex flex-col justify-center items-center md:items-start md:justify-between">



    <motion.div
    className="mt-10 mb-0 h-5 w-8 md:h-10 md:w-12"
    variants={itemVars}
    initial="initial"
    animate="open"
    exit="initial"
    >
      <img src="https://cdn.prod.website-files.com/6067559c86540cc17e19c4d5/60687c1ff45cd37c936af69c_menu-graphic.svg" />
    </motion.div>
    <motion.ul
      className={`menu-side menu-side--right ${className} flex flex-col items-center md:items-start`}
      variants={containerVars}
      initial="initial"
      animate="open"
      exit="initial"
    >
      {items.map((it, i) => (
        <motion.li
          key={it.title + i}
          variants={itemVars}
          className="menu-item menu-item--right"
          style={{ listStyle: "none", margin: 0, position: "relative" }}
        >
          <a href={it.link} className="menu-link">
            {it.title}
          </a>
        </motion.li>
      ))}
    </motion.ul>
  </div>
    
  );
};

export default MenuSideRight;