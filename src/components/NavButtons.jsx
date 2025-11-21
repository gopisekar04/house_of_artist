export const NavButtons = ({ swiper }) => {
  if (!swiper) return null;

  return (
    <div
      className="w-full flex justify-center z-50 mb-8"
      style={{
        position: "relative",
        transform: "translateY(-10px)",
        pointerEvents: "auto",
      }}
      aria-hidden="false"
    >
      <button
        className="nav-control p-3 rounded-full border-2 border-[#0d0628] mr-4"
        onClick={() => swiper.slidePrev()}
        aria-label="Previous slide"
      >
        <svg className="nav-icon" viewBox="0 0 1920 1920" xmlns="http://www.w3.org/2000/svg" style={{ transform: "scaleX(-1)", display: "block" }} fill="currentColor" aria-hidden="true">
          <g id="SVGRepo_iconCarrier">
            <path d="m1304.824 345.002-81.25 81.249 476.466 476.582H0v114.922h1700.04l-476.466 476.465 81.25 81.25L1920 960.293z" fill="currentColor" />
          </g>
        </svg>
      </button>

      <button
        className="nav-control p-3 rounded-full border-2 border-[#0d0628]"
        onClick={() => swiper.slideNext()}
        aria-label="Next slide"
      >
        <svg className="nav-icon" width="30" height="30" viewBox="0 0 1920 1920" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">
          <g id="SVGRepo_iconCarrier">
            <path d="m1304.824 345.002-81.25 81.249 476.466 476.582H0v114.922h1700.04l-476.466 476.465 81.25 81.25L1920 960.293z" fill="currentColor" />
          </g>
        </svg>
      </button>
    </div>
  );
};