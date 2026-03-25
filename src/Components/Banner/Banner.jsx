import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { MoveRight } from "lucide-react";
const Banner = () => {
  const products = [
    {
      id: 1,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image.png",
    },
    {
      id: 2,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image.png",
    },
    {
      id: 3,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image.png",
    },
    {
      id: 4,
      title: "Best Furniture collection for your interior",
      subTitle: "welcome to chairs",
      image: "/src/assets/Banner/banner_image.png",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="container mx-auto px-4">{/*outer container*/}
      <div className="slider_container w-full h-full">
        <Slider {...settings}>
          {products.map((product) => (
            <div key={product.id}>
              <div className="banner_slide_item">
               <div className="banner_text w-full lg:w-1/2 pl-16 lg:pl-24">
  <p className="text-sm font-inter text-[#272343] uppercase font-normal mb-2">
    {product.subTitle}
  </p>

  <h3 className="text-3xl md:text-5xl lg:text-6xl text-[#272343] font-inter capitalize leading-tight max-w-[520px] font-bold mb-5">
    {product.title}
  </h3>

  <button className="max-w-[171px] w-full flex items-center justify-center gap-2 h-[52px] bg-[#029fae] rounded-lg capitalize text-white cursor-pointer">
    shop now <MoveRight />
  </button>
</div>

                <div className="banner_image w-full lg:w-1/2 h-full flex items-center justify-center lg:justify-end">{/*ryt img sec*/}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-[260px] md:w-[380px] lg:w-[520px] h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Banner;