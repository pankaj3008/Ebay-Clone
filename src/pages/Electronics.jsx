import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import EBayNavbar from "../components/common/NavBar";
import EBaySearchBar from "../components/common/SearchBar";
// import ""
import EBayFooter from "../components/common/Footer";

export default function App() {
    // Shared inline styles
    const cardStyle = {
        width: "210px",
        borderRadius: "16px",
        overflow: "hidden",
        textAlign: "center",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
    };

    const imgStyle = {
        width: "100%",
        height: "180px",
        objectFit: "cover",
        borderRadius: "15px"
        // borderBottom: "1px solid #eee",
    };

    const labelStyle = {
        fontWeight: "600",
        fontSize: "14px",
        margin: "10px",
    };

    const linkStyle = {
        textDecoration: "none",
        color: "inherit",
    };

    return (
        <>
        <EBayNavbar/>
            <EBaySearchBar />
            <div
                className="container-fluid d-flex mt-4 flex-column flex-lg-row"
                style={{ gap: "30px" }}
            >
                {/* SIDEBAR */}
                <aside
                    className="mb-4 ms-5"
                    style={{ width: "230px", alignSelf: "flex-start"}}
                >
                    <div className="mb-5"><h1>Electronics</h1></div>
                    <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
                        Shop by Category
                    </h3>
                    <ul className="list-unstyled" style={{ marginBottom: "20px", fontSize: "15px" }}>
                        {[
                            "Cameras & Photo",
                            "Cell Phones & Accessories",
                            "Computers/Tablets & Networking",
                            "Home Surveillance",
                            "Major Appliances",
                            "Portable Audio & Headphones",
                            "Smart Home Electronics",
                            "TV, Video & Home Audio",
                            "Vehicle Electronics & GPS",
                            "Video Games & Consoles",
                            "Virtual Reality",
                        ].map((item, idx) => (
                            <li key={idx} style={{ margin: "5px 0", fontWeight: "600" }}>
                                {item === "Cell Phones & Accessories" ? (
                                    <Link to="/products" style={{ color: "#333", textDecoration: "none" }}>
                                        {item}
                                    </Link>
                                ) : (
                                    <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                                        {item}
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>

                    <hr style={{ borderTop: "1px solid #ddd" }} />
                    <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
                        Your Favorite Brands
                    </h3>
                    <ul className="list-unstyled" style={{ marginBottom: "20px" , fontSize:"15px"}}>
                        {[
                            "Apple",
                            "ASUS",
                            "Dell",
                            "Bose",
                            "Canon",
                            "Alienware",
                            "DJI",
                            "Google",
                            "GoPro",
                            "HP",
                            "Lenovo",
                            "LG",
                            "Microsoft",
                            "Nest",
                            "Nikon",
                            "Samsung",
                            "Sony",
                        ].map((brand, idx) => (
                            <li key={idx} style={{ margin: "5px 0", fontWeight: "600" }}>
                                <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                                    {brand}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <hr style={{ borderTop: "1px solid #ddd" }} />
                    <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
                        Shop by Interest
                    </h3>
                    <ul className="list-unstyled" style={{ marginBottom: "20px"  , fontSize:"15px"}}>
                        {[
                            "Gadgets",
                            "Hi-End Audio",
                            "Home Theater",
                            "PC Gaming",
                            "Photography",
                            "Robotics & Drones",
                            "Smart Home",
                            "Virtual Reality",
                        ].map((item, idx) => (
                            <li key={idx} style={{ margin: "5px 0", fontWeight: "600" }}>
                                <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* MAIN SECTION */}
                <main className="me-5" style={{ flex: 1, marginTop: "90px", maxWidth: "100%", overflow: "hidden" }}>
                    {/* Banner */}
                    <div
                        className="mb-4"
                        style={{
                            width: "100%",
                            borderRadius: "15px",
                            overflow: "hidden",
                            position: "relative",
                        }}
                    >
                        <img
                            src="https://i.ebayimg.com/images/g/PpEAAOSwQU9oJezf/s-l2400.png"
                            alt="Reconditioned Tech"
                            style={{
                                width: "100%",
                                height: "auto",
                                borderRadius: "15px",
                            }}
                        />
                    </div>

                    {/* CATEGORY CARDS SECTION */}
                    <section style={{ marginTop: "30px" }}>
                        <div className="row g-3">
                            {[
                                {
                                    src: "https://i.ebayimg.com/images/g/oLcAAeSw-Zdoup2q/s-l2400.png",
                                    alt: "Smartphones",
                                    link: "/products"
                                },
                                {
                                    src: "https://i.ebayimg.com/images/g/k0gAAeSw8Xhoup2s/s-l2400.png",
                                    alt: "Computers",
                                    link: "/laptops"
                                },
                                {
                                    src: "https://i.ebayimg.com/images/g/GAsAAeSw78loup2t/s-l2400.png",
                                    alt: "Tablets",
                                    link: "/products"
                                },

                            ].map((item, index) => (
                                <div key={index} className="col-md-4">
                                    <Link
                                        to={item.link}
                                        style={{
                                            borderRadius: "12px",
                                            overflow: "hidden",
                                            transition: "transform 0.3s ease",
                                            cursor: "pointer",
                                            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                                            backgroundColor: "#f9f9f9",
                                            display: "block",
                                            textDecoration: "none",
                                            color: "inherit",
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.currentTarget.style.transform = "translateY(-6px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.currentTarget.style.transform = "translateY(0)")
                                        }
                                    >
                                        <img
                                            src={item.src}
                                            alt={item.alt}
                                            style={{
                                                width: "100%",
                                                height: "auto",
                                                borderRadius: "12px",
                                                objectFit: "contain",
                                            }}
                                        />
                                    </Link>
                                </div>
                            ))
                            }
                        </div>
                    </section>

                    {/* CATEGORY CARDS */}
                    <section>
                        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "30px" , marginTop:"30px"}}>
                            Shop by Category
                        </h2>

                        <div
                            className="d-flex flex-wrap"
                            style={{ gap: "12px", alignItems: "flex-start" }}
                        >
                            {[
                                {
                                    label: "TV, Video & Home Audio Electronics",
                                    img: "https://i.ebayimg.com/thumbs/images/g/k6wAAOSwHZdlqAgO/s-l1200.webp",
                                },
                                {
                                    label: "Cameras & Photo",
                                    img: "https://i.ebayimg.com/thumbs/images/g/F0UAAOSwvtxlqAgR/s-l1200.webp",
                                },
                                {
                                    label: "Video Games & Consoles",
                                    img: "https://i.ebayimg.com/thumbs/images/g/x6QAAOSw0qplqAgV/s-l1200.webp",
                                },
                                {
                                    label: "Surveillance & Smart Home Electronics",
                                    img: "https://i.ebayimg.com/thumbs/images/g/CEUAAOSwKmtlqAga/s-l1200.webp",
                                },
                                {
                                    label: "Portable Audio & Headphones",
                                    img: "https://i.ebayimg.com/thumbs/images/g/1CkAAOSw4QplqAge/s-l1200.webp",
                                },
                            ].map((card, idx) => (
                                <article
                                    key={idx}
                                    className=""
                                    style={cardStyle}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.transform = "translateY(-6px)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.transform = "translateY(0)")
                                    }
                                >
                                    <a href="#" style={linkStyle }>
                                        <img  src={card.img} alt={card.label} style={imgStyle} />
                                        <div style={labelStyle}>{card.label}</div>
                                    </a>
                                </article>
                            ))}
                        </div>
                    </section>

                    {/* BRAND SECTION */}
                    <section className="mt-5">
                        <h2 style={{ fontSize: "28px", fontWeight: "bold", marginTop: "40px" }}>
                            Shop by Brand
                        </h2>
                        <div className="row g-3">
                            {[
                                {
                                    name: "Apple",
                                    img: "https://i.ebayimg.com/thumbs/images/g/kcIAAOSwRBBlqAht/s-l1200.webp",
                                },
                                {
                                    name: "Dell",
                                    img: "https://i.ebayimg.com/thumbs/images/g/agEAAOSwFZVlqAhy/s-l1200.webp",
                                },
                                {
                                    name: "HP",
                                    img: "https://i.ebayimg.com/thumbs/images/g/jKoAAOSwKEplqAh2/s-l1200.webp",
                                },
                                {
                                    name: "Lenovo",
                                    img: "https://i.ebayimg.com/thumbs/images/g/LvkAAOSwr49lqAh5/s-l1200.webp",
                                },
                                {
                                    name: "Samsung",
                                    img: "https://i.ebayimg.com/thumbs/images/g/DKoAAOSweKRlqAh9/s-l1200.webp",
                                },
                            ].map((brand, idx) => (
                                <div
                                    key={idx}
                                    className="col-6 col-md-4 col-lg-2 text-center"
                                    style={{ padding: "10px" }}
                                >
                                    <img
                                        src={brand.img}
                                        alt={brand.name}
                                        style={{
                                            width: "100%",
                                            borderRadius: "10px",
                                            marginBottom: "8px",
                                        }}
                                    />
                                    <p style={{ fontSize: "14px" , fontWeight:"bold"}}>{brand.name}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                                <hr />
                    {/* GAMING CONSOLES */}
                    <section className="mt-5">
                        {/* First Row */}
                        <div className="row g-3">
                            {[
                                "https://i.ebayimg.com/images/g/hXIAAOSwu-BoJfB9/s-l2400.png",
                                "https://i.ebayimg.com/images/g/jqEAAOSwlo1oJfCB/s-l2400.png",
                                "https://i.ebayimg.com/images/g/0w4AAOSwWc1oJfCC/s-l2400.png",
                            ].map((img, idx) => (
                                <div key={idx} className="col-md-4">
                                    <a
                                        href=""
                                        style={{
                                            borderRadius: "12px",
                                            overflow: "hidden",
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            background: "#f9f9f9",
                                            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                                            transition: "transform 0.2s ease",
                                            height: "300px",
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.currentTarget.style.transform = "translateY(-6px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.currentTarget.style.transform = "translateY(0)")
                                        }
                                    >
                                        <img
                                            src={img}
                                            alt="Console"
                                            style={{ width: "99%", height: "100%", objectFit: "contain" }}
                                        />
                                    </a>
                                </div>
                            ))}
                        </div>

                        {/* Second Row */}
                        <div className="row g-3 mt-3">
                            {[
                                "https://i.ebayimg.com/images/g/QP8AAeSwSytouqKl/s-l2400.png",
                                "https://i.ebayimg.com/images/g/bkUAAeSwr7BouqKm/s-l2400.png",
                            ].map((img, idx) => (
                                <div key={idx} className="col-md-6">
                                    <div
                                        style={{
                                            borderRadius: "12px",
                                            overflow: "hidden",
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "start",
                                            background: "#f9f9f9",
                                            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                                            transition: "transform 0.2s ease",
                                            height: "335px",
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.currentTarget.style.transform = "translateY(-6px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.currentTarget.style.transform = "translateY(0)")
                                        }
                                    >
                                        <img
                                            src={img}
                                            alt="Console"
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Description */}
                    <section style={{marginTop:"20px",  width:"92%",lineHeight: "1.5", color: "#0e0a0aff", fontSize: "13px"}}>
                        <p style={{fontWeight:"600"}}>
                            Always stay on top of a changing world with the latest technology, devices and accessories. EBay sellers around the world offer you a wide variety of smartphones, cameras, televisions or video game consoles for you to stay connected, surf the Internet or just enjoy a fun time. If you use mobile phones and accessories from Apple, Samsung, Sony, BlackBerry or Nokia, protect them with cases and cases so they always look like new, or use them with spare batteries, chargers and media that you can easily obtain with our vendors.
                        </p>

                        <p style={{fontWeight:"600"}}>
                            If comfort is your thing, choose a tablet for extra portability and extra storage. Acer, ASUS and Samsung laptops transform any place or waiting room into a functional workplace, while Apple Watch Sport offers you functionality without sacrificing style. If you like fighting fierce enemies or exploring digital domains, don't settle for any gaming system. Explore exciting video games and consoles, such as the PlayStation 4, connect with friends around the world using a wireless headset or fight fun battles on the Wii U.
                        </p>

                        <p style={{fontWeight:"600"}}>
                           When you feel like immersing yourself in a movie, take advantage of the surround audio system and combine it with flat screen TVs for a unique experience. Take advantage of 3D technology to turn your favorite movies into an exceptional experience with the new high resolution TVs, or show your family and friends high quality photos taken with a GoPro camera. EBay sellers also offer you a variety of technology for your car, including alarm systems and GPS navigation to get where you want without problems. Add an attractive touch to your car with the new subwoofers or the speaker system to enjoy your favorite music. And remember: with the wide selection of technology on eBay it is easier to have the latest trends at your fingertips.
                        </p>
                    </section>

                </main>
            </div>

            <EBayFooter/>
        </>
    );
}
