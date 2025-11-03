import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaFacebook, FaTwitter } from "react-icons/fa";

const HomeFooter = () => {
    const footerData = [
        {
            title: "Buy",
            links: [
                "Registration",
                "Bidding & buying help",
                "Stores",
                "Creator Collections",
                "eBay for Charity",
                "Charity Shop",
                "Seasonal Sales and events",
                "eBay Gift Cards",
            ],
        },
        {
            title: "Sell",
            links: ["Start selling", "How to sell", "Business sellers", "Affiliates"],
            extra: {
                title: "Tools & apps",
                links: ["Developers", "Security center", "Site map"],
            },
        },
        {
            title: "eBay companies",
            links: ["TCGplayer"],
            social: [ "Facebook", "X (Twitter)"],
        },
        {
            title: "About eBay",
            links: [
                "Company info",
                "News",
                "Deferred Prosecution Agreement with District of Massachusetts",
                "Investors",
                "Careers",
                "Diversity & Inclusion",
                "Global Impact",
                "Government relations",
                "Advertise with us",
                "Policies",
                "Verified Rights Owner (VeRO) Program",
                "eCI Licenses",
            ],
        },
        {
            title: "Help & Contact",
            links: [
                "Seller Center",
                "Contact Us",
                "eBay returns",
                "eBay Money Back Guarantee",
            ],
            extra: {
                title: "Community",
                links: ["Announcements", "eBay Community", "eBay for Business Podcast"],
            },
        },
    ];

    return (
        <footer
            style={{ fontSize: "13px" }}
            className="bg-light border-top mt-5 pt-4 text-muted small"
        >
            <div className="container-fluid">
                {/* Footer columns */}
                <div className="row">
                    {footerData.map((col, i) => (
                        <div className="col-6 col-md-4 col-lg-2 ms-auto" key={i}>
                            <h6
                                style={{ fontSize: "13px", color: "black" }}
                                className="fw-bold mb-3"
                            >
                                {col.title}
                            </h6>
                            <ul className="list-unstyled mb-3">
                                {col.links.map((link, j) => (
                                    <li key={j}>
                                        <a
                                            href="#"
                                            className="text-decoration-none text-secondary d-block mb-1"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            {/* Extra section (Tools & apps, Community, etc.) */}
                            {col.extra && (
                                <>
                                    <h6
                                        style={{ fontSize: "13px", color: "black" }}
                                        className="fw-bold mb-2"
                                    >
                                        {col.extra.title}
                                    </h6>
                                    <ul className="list-unstyled">
                                        {col.extra.links.map((link, k) => (
                                            <li key={k}>
                                                <a
                                                    href="#"
                                                    className="text-decoration-none text-secondary d-block mb-1"
                                                >
                                                    {link}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Show eBay Sites selector if Community section */}
                                    {col.extra.title === "Community" && (
                                        <>
                                            <h6
                                                style={{ fontSize: "13px", color: "black" }}
                                                className="fw-bold mb-2 mt-3"
                                            >
                                                eBay Sites
                                            </h6>
                                            <select className="form-select form-select-sm w-auto mt-2">
                                                <option>United States</option>
                                                <option>United Kingdom</option>
                                                <option>Germany</option>
                                                <option>Australia</option>
                                                <option>Australia</option>
                                                <option>Australia</option>
                                                <option>Australia</option>
                                                <option>Australia</option>
                                            </select>
                                        </>
                                    )}
                                </>
                            )}

                            {/* Social section */}
                            {col.social && (
  <div className="mt-3">
    <p className="fw-bold mb-1" style={{ fontSize: "13px" }}>
      Stay connected
    </p>
    <div className="d-flex flex-column">
      <a
        href="#"
        className="text-decoration-none text-secondary d-flex align-items-center mb-1"
      >
        <FaFacebook className="me-2" /> Facebook
      </a>
      <a
        href="#"
        className="text-decoration-none text-secondary d-flex align-items-center mb-1"
      >
        <FaTwitter className="me-2" /> X (Twitter)
      </a>
    </div>
  </div>
)}

                        </div>
                    ))}
                </div>

                {/* Bottom row */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center py-3">
                    <div
                        className="small ms-5 mb-4 text-dark"
                        style={{ fontSize: "12px" }}
                    >
                        Copyright © 1995–2025 eBay Inc. All Rights Reserved.{" "}
                        <a href="#" className="text-primary">
                            Accessibility
                        </a>
                        ,{" "}
                        <a href="#" className="text-primary">
                            User Agreement
                        </a>
                        ,{" "}
                        <a href="#" className="text-primary">
                            Privacy
                        </a>
                        ,{" "}
                        <a href="#" className="text-primary">
                            Consumer Health Data
                        </a>
                        ,{" "}
                        <a href="#" className="text-primary">
                            Payments Terms of Use
                        </a>
                        ,{" "}
                        <a href="#" className="text-primary">
                            Cookies
                        </a>
                        ,{" "}
                        <a href="#" className="text-primary">
                            CA Privacy Notice
                        </a>
                        ,{" "}
                        <a href="#" className="text-primary">
                            Your Privacy Choices
                            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3MzAiIGhlaWdodD0iMzUwIiBzdHlsZT0ic2hhcGUtcmVuZGVyaW5nOmdlb21ldHJpY1ByZWNpc2lvbjt0ZXh0LXJlbmRlcmluZzpnZW9tZXRyaWNQcmVjaXNpb247aW1hZ2UtcmVuZGVyaW5nOm9wdGltaXplUXVhbGl0eTtmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZCI+PHBhdGggc3R5bGU9Im9wYWNpdHk6Ljk5NiIgZmlsbD0iIzAxNjZmZiIgZD0iTTcyOS41IDE3My41djNjLTMuNjk0IDY5LjI0NS0zNS42OTQgMTIwLjc0NS05NiAxNTQuNS0yMC4wNzggOS43NTMtNDEuMDc4IDE1LjkyLTYzIDE4LjVoLTQxMkM4Mi41OCAzMzguNzU0IDMyLjA4IDI5Ny4wODcgNyAyMjQuNS0xMC42NjIgMTUzLjYyMyA2LjgzOCA5My4xMjMgNTkuNSA0M2MyNy44MjgtMjQuMDczIDYwLjE2MS0zOC4wNzMgOTctNDIgMTM4LjY2Ny0uNjY3IDI3Ny4zMzMtLjY2NyA0MTYgMEM2MzEuNzg5IDguODcyIDY3Ni42MjIgMzguMzcyIDcwNyA4OS41YzE0LjA5IDI2LjM2NyAyMS41OSA1NC4zNjcgMjIuNSA4NFoiLz48cGF0aCBzdHlsZT0ib3BhY2l0eToxIiBmaWxsPSIjZmVmZWZmIiBkPSJNMTU5LjUgMzAuNWgyNDdhMTEzOTUzLjEyOSAxMTM5NTMuMTI5IDAgMCAwLTc3IDI4OWMtNTUuNjY4LjE2Ny0xMTEuMzM0IDAtMTY3LS41Qzk3LjQwMyAzMDkuODk5IDU0LjkwMyAyNzQuMDY2IDM1IDIxMS41IDIxLjU5MSAxNDcuMzczIDQwLjc1OCA5NS41NCA5Mi41IDU2YzIwLjQxOC0xMy43NDcgNDIuNzUxLTIyLjI0NyA2Ny0yNS41WiIvPjxwYXRoIHN0eWxlPSJvcGFjaXR5OjEiIGZpbGw9IiNmY2ZkZmYiIGQ9Ik00NjAuNSA5NS41YzQuOTEyLS40MzcgOS41NzguMzk2IDE0IDIuNWE0MzkxLjgwNSA0MzkxLjgwNSAwIDAgMCA1NiA1NS41IDk1OS41MSA5NTkuNTEgMCAwIDEgNTktNTcuNWM2LjQyNi0xLjY1IDExLjkyNi0uMTUgMTYuNSA0LjUgNC4yMDEgNS43NTcgNC41MzUgMTEuNzU3IDEgMThhMjIxNS4xMyAyMjE1LjEzIDAgMCAxLTU1LjUgNTYuNWw1NS41IDU1LjVjNC40MTMgOC43NDUgMi45MTMgMTYuMjQ1LTQuNSAyMi41LTcuMDA4IDIuNzM3LTEzLjM0MSAxLjczNy0xOS0zYTQwMDMuNzEgNDAwMy43MSAwIDAgMS01My01My41IDQzMTAuMjY4IDQzMTAuMjY4IDAgMCAxLTU1IDU1LjVjLTEwLjg0MyA2LjMzMi0xOS4wMDkgMy44MzItMjQuNS03LjUtMS4zMTUtNS43MDQuMDE4LTEwLjcwNCA0LTE1YTIwNTguOTkgMjA1OC45OSAwIDAgMCA1My41LTU0LjUgMjIxMi43MTcgMjIxMi43MTcgMCAwIDAtNTUuNS01Ni41Yy00LjU4Ni0xMC4wNzUtMi4wODYtMTcuNzQxIDcuNS0yM1oiLz48cGF0aCBzdHlsZT0ib3BhY2l0eToxIiBmaWxsPSIjMDU2N2ZmIiBkPSJNMjkyLjUgOTguNWMxNS4zNDgtLjE1NyAyMS4xODIgNy4xNzYgMTcuNSAyMmExNDM0NC40OTYgMTQzNDQuNDk2IDAgMCAxLTEwNCAxMjNjLTYuNjgzIDguMjgyLTE0Ljg0OSAxMC40NDktMjQuNSA2LjVMMTIyIDE5MC41Yy01LjMzOS0xMC40NjUtMi44MzktMTguMjk4IDcuNS0yMy41IDMuNzYxLS43MzggNy40MjgtLjQwNSAxMSAxYTE1OTIuNDE1IDE1OTIuNDE1IDAgMCAxIDQ4IDQ3Yy42NjcuNjY3IDEuMzMzLjY2NyAyIDBMMjgwIDEwOS41YzMuNDY5LTQuNjQ3IDcuNjM2LTguMzEzIDEyLjUtMTFaIi8+PC9zdmc+" alt="" width={"25px"} />
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-primary">
                            AdChoice
                        </a>
                        <span
                            className="text-primary"
                            style={{ fontSize: "1.2em" }}
                        >
                            {" "}
                            ⓘ
                        </span>
                    </div>
                </div>
            </div>

            {/* Floating Help Button */}
            <button
                className="btn btn-light border rounded-circle shadow position-fixed"
                style={{
                    bottom: "20px",
                    right: "20px",
                    width: "45px",
                    height: "45px",
                }}
                title="Help"
            >
                <svg
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.228 9c0-1.543 1.333-3 2.98-3C14.172 6 15 7.656 15 9c0 1.488-1.228 2.309-2.508 2.684l-1.18 2.2m-3.322.917l1.378-2.316A7.47 7.47 0 0110 13a4.51 4.51 0 00-2.28.917M14 16h2.5a4.51 4.51 0 004.5-4.5V7a2.5 2.5 0 00-2.5-2.5h-15A2.5 2.5 0 001 7v7.5A4.51 4.51 0 005.5 19H8"
                    />
                </svg>
            </button>
        </footer>
    );
};

export default HomeFooter;
