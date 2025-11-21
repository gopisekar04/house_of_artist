import { motion } from "framer-motion";

export const AnimatedHamburger = ({ isOpen = false, onToggle }) => {
  const handleClick = () => {
    onToggle && onToggle(!isOpen);
  };

  return (
    <button
      onClick={handleClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      className="cursor-pointer z-2000 relative animated-hamburger p-10"
    >
      <motion.div
        initial={false}
        animate={{
          rotate: isOpen ? 45 : 0,
          y: isOpen ? 6 : -10,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`
          absolute
          w-[32px] h-[3px] 
          rounded 
          ${isOpen ? "bg-[#E9C6DD]" : "bg-[#0d0628]"}
          `}
      />
      <motion.div
        initial={false}
        animate={{
          rotate: isOpen ? -45 : 0,
          y: isOpen ? 6 : 10,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`
          absolute
          w-[32px] h-[3px] 
          rounded 
          ${isOpen ? "bg-[#E9C6DD]" : "bg-[#0d0628]"}
        `}
      />
    </button>
  );
}
