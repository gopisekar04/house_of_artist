import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import '../App.css'
import { useState } from "react";
import { NavButtons } from "./NavButtons.jsx";



export const Carousel = () => {

    const [swiperRef, setSwiperRef] = useState(null);

    const carouselImageAddress = [
        'https://cdn.prod.website-files.com/6068671735ae6e60c1a497a3/606867de25efbebb66c27220_photo1-p-800.jpeg',
        'https://cdn.prod.website-files.com/6068671735ae6e60c1a497a3/606867f21e205c04eda17081_photo2-p-800.jpeg',
        'https://cdn.prod.website-files.com/6068671735ae6e60c1a497a3/606867fb25efbe5b91c272b6_photo3-p-800.jpeg',
        'https://cdn.prod.website-files.com/6068671735ae6e60c1a497a3/6068680904d7b92afa7ba883_photo4-p-800.jpeg',
        'https://cdn.prod.website-files.com/6068671735ae6e60c1a497a3/6068681573e52211e9e86b5f_photo5-p-800.jpeg',
        'https://cdn.prod.website-files.com/6068671735ae6e60c1a497a3/606868d3b9a1850ee2de4ff6_photo6-p-800.jpeg',
        'https://cdn.prod.website-files.com/6068671735ae6e60c1a497a3/606868dc16f37465c307811e_photo7-p-800.jpeg',
    ]
    return <div className="z-1 relative">
        <Swiper
        onSwiper={setSwiperRef}
        spaceBetween={14}
        slidesPerView={1.2}
        loop={true}
        centeredSlides={false}
        breakpoints={{
          0: {
            slidesPerView: 1.2,
            slidesOffsetBefore: 50
          },
          768: {
            slidesPerView: 3.1,
            // slidesOffsetBefore: 5
          }
        }}
        >
      {
        carouselImageAddress.map((each, index) => <SwiperSlide 
            alt=""
            key={index}>
            <img className="h-[400px] md:h-[700px]" src={each} />
        </SwiperSlide>)
      }
    </Swiper>
    <div className="absolute left-1/2 -bottom-15 md:-bottom-10 -translate-x-1/2 z-[30]">
        <NavButtons swiper={swiperRef}  />
    </div>
    </div>
}