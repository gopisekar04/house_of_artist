import "../App.css";
import { AnimatedHamburger } from "./AnimatedHamburger.jsx";
import { AnimatePresence, motion } from "framer-motion";
import MenuSideLeft from "./MenuSideLeft.jsx";
import MenuSideRight from "./MenuSideRight.jsx";

const menuOptionsLeft = [
  { title: "Wizadry", link: "/" },
  { title: "Patreon", link: "/" },
  { title: "YouTube", link: "/" },
];

const menuOptionsRight = [
  { title: "Consulting", link: "/" },
  { title: "Custome Code", link: "/" },
  { title: "Clonables", link: "/" },
];

export const Header = ({ open, setOpen }) => {
  const menuVars = {
    initial: { scaleY: 0, ["--curve"]: 0 },
    animate: {
      scaleY: 1,
      ["--curve"]: 1,
      transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0] },
    },
    exit: {
      scaleY: 0,
      ["--curve"]: -0.6,
      transition: { delay: 0.45, duration: 0.35, ease: [0.12, 1, 0.36, 1] },
    },
  };

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10010,
          pointerEvents: "auto",
          background: "transparent",
        }}
      >
        <nav>
          <div className="flex justify-between relative items-center px-5">
          <span
              className={`cursor-pointer text-3xl font-extrabold tracking-tighter transition-colors duration-500 ${
                open ? "text-[#E9C6DD]" : "text-[#000000]"
              }`}
            >
              T.RICKS
            </span>

            <AnimatedHamburger isOpen={open} onToggle={setOpen} />
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="menu-bg pt-20 fixed left-0 top-0 w-full h-full origin-top bg-[#0d0628] text-[#E9C6DD]"
            style={{ zIndex: 10000 }}
          >
            <div className="menu-columns flex flex-col md:flex-row md:justify-evenly  md:px-30">
              <MenuSideLeft items={menuOptionsLeft} />
              <MenuSideRight items={menuOptionsRight} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
