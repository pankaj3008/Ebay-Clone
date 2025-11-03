import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaAngleLeft, FaAngleRight, FaPause, FaPlay } from 'react-icons/fa';
import "bootstrap/dist/css/bootstrap.min.css";
import { Navigation, Pagination, Autoplay} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const EBaySlider = () => {
    // States and refs for the slider
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [swiperReady, setSwiperReady] = useState(false);
    const swiperRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);


    useEffect(() => {
        setSwiperReady(true);
    }, []);

    const toggleAutoplay = () => {
        if (!swiperRef.current) return;

        if (isPaused) {
            swiperRef.current.autoplay.start();
        } else {
            swiperRef.current.autoplay.stop();
        }
        setIsPaused(!isPaused);
    };

    return (
        <div  className="relative w-full mx-auto">
            {swiperReady && (
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    effect="fade"
                    pagination={{ clickable: true }}
                    loop={true}
                    slidesPerView={1}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: false,
                    }}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    onBeforeInit={(swiper) => {
                        swiperRef.current = swiper;
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}

                >
                    {/* Slide 1 */}
                    <SwiperSlide>
                        <div style={{ backgroundColor: "#E99A02", width: "100%", height: "360px", borderRadius: "20px", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "30px" }}>
                            <div style={{ width: "43%" , marginLeft:"30px" }}>
                                <h1 style={{ color: " #562F01", fontWeight: "600", fontSize: "30px" }}>Whatever you're into, it's here</h1>
                                <p style={{ color: " #562F01", fontSize: "18px" }}>Turn a wrench, get a tech upgrade, and find everything you love.</p>
                                <a href="">
                                    <button style={{ backgroundColor: "#562F01", padding: "10px", minWidth: "160px", border: "0", borderRadius: "25px", color: "#E99A02", fontWeight: "700", fontSize: "18px" }}>Do your thing</button>
                                </a>
                            </div>
                            <div style={{ display: "flex", width: "57%", gap: "15px" }}>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/tgUAAOSwkKJnycJx/s-l300.png" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Motors </div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/ZC8AAOSwU8dnycJ2/s-l300.png" alt="" />                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Electronics </div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/YkcAAOSwd0FnycJ4/s-l300.png" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Collectibles and Art</div>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    {/* Slide 2 */}
                    <SwiperSlide>
                        <div style={{ backgroundColor: "#0099F0", width: "100%", height: "360px", borderRadius: "20px", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "30px" }}>
                            <div style={{ width: "43%" ,marginLeft:"30px"  }}>
                                <h1 style={{ color: " #01193D", fontWeight: "600", fontSize: "30px" }}>All your faves are here</h1>
                                <p style={{ color: " #01193D", fontSize: "18px" }}>Refresh your space, elevate your style and power your work.</p>
                                <a href="">
                                    <button style={{ backgroundColor: "#01193D", padding: "10px", minWidth: "160px", border: "0", borderRadius: "25px", color: "#0099F0", fontWeight: "700", fontSize: "18px" }}>Do your thing</button>
                                </a>
                            </div>
                            <div style={{ display: "flex", width: "57%", gap: "15px" }}>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/apEAAOSwVN1n4r~-/s-l300.webp" alt="" />
                                    <div style={{ color: "#01193D", fontSize: "20px", fontWeight: "700" }}>Home and Garden </div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/Pr8AAOSw4E5n4sAC/s-l300.webp" alt="" />
                                    <div style={{ color: "#01193D", fontSize: "20px", fontWeight: "700" }}>Fashion </div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/kUgAAOSwPedn4sAG/s-l300.webp" alt="" />
                                    <div style={{ color: "#01193D", fontSize: "20px", fontWeight: "700" }}>Business and Industrial</div>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    {/* Slide 3 */}
                    <SwiperSlide>
                        <div style={{ backgroundColor: "#FFBD14", width: "100%", height: "360px", borderRadius: "20px", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "30px" }}>
                            <div style={{ width: "43%" , marginLeft:"30px" }}>
                                <h1 style={{ color: " #562F01", fontWeight: "600", fontSize: "30px" }}>Build an elite collection</h1>
                                <p style={{ color: " #562F01", fontSize: "18px" }}>Choose your next adventure from thousands of finds.</p>
                                <a href="">
                                    <button style={{ backgroundColor: "#562F01", padding: "10px", minWidth: "160px", border: "0", borderRadius: "25px", color: "#E99A02", fontWeight: "700", fontSize: "18px" }}>Start your journey</button>
                                </a>
                            </div>
                            <div style={{ display: "flex", width: "57%", gap: "15px" }}>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/5-8AAeSwpvJotaqH/s-l300.webp" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Tranding cards </div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/PkIAAeSwZ05otaqK/s-l300.webp" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Toys</div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/7ykAAeSwYXRotaqP/s-l300.webp" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Sports cards</div>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    {/* Slide 4 (Duplicate of Slide 3 for demonstration) */}
                    <SwiperSlide>
                        <div style={{ backgroundColor: "#FFBD14", width: "100%", height: "360px", borderRadius: "20px", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "30px" }}>
                            <div style={{ width: "43%" , marginLeft:"30px" }}>
                                <h1 style={{ color: " #562F01", fontWeight: "600", fontSize: "30px" }}>Build an elite collection</h1>
                                <p style={{ color: " #562F01", fontSize: "18px" }}>Choose your next adventure from thousands of finds.</p>
                                <a href="">
                                    <button style={{ backgroundColor: "#562F01", padding: "10px", minWidth: "160px", border: "0", borderRadius: "25px", color: "#E99A02", fontWeight: "700", fontSize: "18px" }}>Start your journey</button>
                                </a>
                            </div>
                            <div style={{ display: "flex", width: "57%", gap: "15px" }}>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/HI8AAeSwpUxotaQQ/s-l300.webp" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Lego </div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/65UAAeSwuolotaQU/s-l300.webp" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Coins </div>
                                </a>
                                <a href="" style={{ display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}>
                                    <img style={{ width: "210px", }} src="https://i.ebayimg.com/images/g/tnAAAeSww7RotaQY/s-l300.webp" alt="" />
                                    <div style={{ color: "#562F01", fontSize: "20px", fontWeight: "700" }}>Comic books</div>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    {/* Navigation and Play/Pause Buttons */}
                    <div className="flex items-center gap-3" style={{ position: "absolute", bottom: "10px", right: "20px", zIndex: 10 }}>
                        <button style={{ width: "35px", height: "35px", borderRadius: "100%" }}
                            ref={prevRef}
                            className="bg-white text-black border-0 m-1 hover:bg-gray-800 transition"
                            >
                            <FaAngleLeft size={20} style={{ strokeWidth: 0 }} />
                        </button>
                        <button style={{ width: "35px", height: "35px", borderRadius: "100%" }}
                            ref={nextRef}
                            className="bg-white text-black border-0 m-1 hover:bg-gray-800 transition"
                        >
                            <FaAngleRight size={20} style={{ strokeWidth: 0.5 }} />
                        </button>
                        <button style={{ width: "35px", height: "35px", borderRadius: "100%" }}
                            onClick={toggleAutoplay}
                            className="bg-white text-black border-0 m-1 hover:bg-gray-800 transition"
                            >
                            {isPaused ? <FaPlay size={15} /> : <FaPause size={15} />}
                        </button>
                    </div>
                </Swiper>
            )}
        </div>
    );
};

export default EBaySlider;
