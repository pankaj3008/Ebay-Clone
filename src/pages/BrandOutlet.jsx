import React from 'react';
import EBayNavbar from '../components/common/NavBar';
import EBaySearchBar from '../components/common/SearchBar';
import EBayFooter from '../components/common/Footer';

// Main App component
const BrandOtlet = () => {
  // Utility component to style the links (brands)
  const BrandLink = ({ children }) => (
    <a href="#" className="text-primary text-decoration-none fw-normal hover-underline">
      {children}
    </a>
  );

  // Component for the main content block sections
  const ContentSection = ({ title, children, className = "" }) => (
    <div className={`mb-4 ${className}`}>
      <p className="fw-bold text-dark mb-1">{title}</p>
      <p className="text-secondary mb-0">{children}</p>
    </div>
  );

  return (
    <>
      <EBayNavbar />
      <EBaySearchBar />

      <div className="min-vh-100 bg-white">
        {/* Header */}
        <header className="py-5 px-4 border-bottom border-light">
          <h1 style={{fontSize:"28px"}} className="display-5 fw-bold text-dark mb-0">Brand Outlet</h1>
        </header>

        {/* Main Container */}
        <div className="container-fluid px-md-5 py-2">
          <div className="row">
            
            {/* Left Column: Now wider (col-md-8) */}
            <div className="col-12 col-md-2 mb-4 mb-md-0 ">
              <p className="fw-semibold text-dark mb-2">Shop by Category</p>
              <p className="text-muted small mb-0 border-bottom pb-2">
                <a href="#" className="text-decoration-none text-dark fw-normal ">
                  Clothing, Shoes & Accessories
                </a>
              </p>
            </div>

            {/* Right Column: Now narrower (col-md-4) */}
            <div className="col-12 col-md-10">
              <div className="mb-4">
                <p className="text-secondary mb-0">
                  If you're looking for the hottest brands at great prices, eBay is an excellent site to shop.
                  Here you'll find our best direct brands, authorized resellers, and trusted sellers. Shop your favorite
                  designers at a fraction of the cost including Rolex, Citizen, Michael Kors, Oakley, and Ray-Ban.
                  Whether you're hunting for a luxury item or the perfect <strong>fashion staple</strong>,
                  you'll find it on eBay from your favorite label.
                </p>
              </div>

              {/* Content Sections */}
              <ContentSection title="Get Sporty">
                When you think about sports accessories and equipment, you might picture spending hours in a store
                searching for the exact product you had in mind. On eBay, you'll find all your favorite brands, like{" "}
                <BrandLink>adidas</BrandLink>, <BrandLink>PUMA</BrandLink>, <BrandLink>Reebok</BrandLink>, and{" "}
                <BrandLink>New Balance</BrandLink>. If you're looking for basics, there are{" "}
                <BrandLink>Hanes</BrandLink> and <BrandLink>Champion</BrandLink> tees and athletic socks for working out.
                If you'd rather golf, eBay has a nice selection of <BrandLink>Callaway</BrandLink> products, so you'll be ready to hit the green.
              </ContentSection>

              <ContentSection title="Tech Essentials">
                Browse <BrandLink>Bose</BrandLink> products on eBay for your audio needs. Check out{" "}
                <BrandLink>HP</BrandLink> for new equipment for your office.
              </ContentSection>

              <ContentSection title="For Your Home">
                eBay carries a variety of brands for sprucing up your home, including{" "}
                <BrandLink>Dyson</BrandLink>, <BrandLink>KitchenAid</BrandLink>, <BrandLink>Keurig</BrandLink>, and{" "}
                <BrandLink>WORX</BrandLink>. Grab your indoor and outdoor essentials on eBay so you don't have to make
                an extra trip by shopping <BrandLink>Snow Joe</BrandLink>, <BrandLink>Royal Gourmet</BrandLink>, and{" "}
                <BrandLink>SodaStream</BrandLink>.
              </ContentSection>

              <ContentSection title="Something for Everyone">
                Whether you're shopping for family members, friends, or yourself, there's something perfect for everyone.
                Kids will have a blast with <BrandLink>Hasbro</BrandLink> products available on eBay. Also check out{" "}
                <BrandLink>Chauvet DJ</BrandLink> and <BrandLink>KidKraft</BrandLink>.
              </ContentSection>

              <ContentSection title="Treat Yourself" className="mb-0">
                Now that you have the essentials, reward yourself. Make sure to pick out a{" "}
                <BrandLink>Samsonite</BrandLink> or <BrandLink>Traveler's Choice</BrandLink> suitcase for your upcoming
                trip or a new bag from <BrandLink>Dooney & Bourke</BrandLink>.
              </ContentSection>
            </div>
          </div>
        </div>
      </div>

      <EBayFooter />
    </>
  );
};

export default BrandOtlet;
