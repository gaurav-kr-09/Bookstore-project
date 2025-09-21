import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from "axios";
import { useState, useEffect } from "react";

import Cards from "../shared/Cards";

export default function FreeBook() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
  const getBook = async () => {
    try {
      const response = await axios.get("http://localhost:3000/book");
      setBooks(response.data.filter((data) => data.category === "Free"));
    } catch (e) {
      console.log("Error occured:", e)
    }
  }
  getBook();
  }, []);

  const [mounted, setMounted] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    setMounted(true);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const slidesToShow = windowWidth <= 950 ? 1 : windowWidth <= 1280 ? 2 : 3;
  const slidesToScroll = slidesToShow;

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow,
    slidesToScroll,
    centerMode: slidesToShow === 1, // only center on mobile
    centerPadding:"0px"
  };

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-semibold text-xl pb-2 text-center md:text-start">Free Offered Courses</h1>
          <p className="text-center md:text-start">
            Discover a collection of free books available for every reader to
            enjoy and explore. From timeless classics to helpful study material,
            this section brings you knowledge at no cost. Expand your learning
            journey with ease and start reading today.
          </p>
        </div>
      </div>

      <div className="max-w-340 container mx-auto md:px-20 px-4 mt-4 mb-10">
        {mounted ? (
          <Slider {...settings}>
            {books.map((item) => (
              <div key={item.id} className="px-2"> 
                {/* small padding keeps cards centered */}
                <Cards item={item} />
              </div>
            ))}
          </Slider>
        ) : (
          <div className="h-40" />
        )}
      </div>
    </>
  );
}
