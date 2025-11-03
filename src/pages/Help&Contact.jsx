import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import {
  BsSearch,
  BsCart,
  BsTag,
  BsPerson,
  BsArrowCounterclockwise,
  BsTruck,
  BsReceipt,
  BsChatDots,
} from 'react-icons/bs';
import 'bootstrap/dist/css/bootstrap.min.css';
// import './App.css';
import "../index.css"
import EBayNavbar from '../components/common/NavBar';
import EBayFooter from '../components/common/Footer';
import { useAuth } from '../context/AuthContext';

export default function HelpAndContact() {
  const { user, firstName } = useAuth();

  const searchHelp = (e) => {
    e.preventDefault();
    const query = e.target.elements.searchHelp.value;
    if (query.trim() === '') {
      alert('Please enter a search term.');
    } else {
      alert(`You searched for: ${query}`);
    }
  };

  const contactUs = () => alert('Redirecting to the eBay Help contact page...');
  const giveFeedback = () => {
    const feedback = prompt('We value your feedback! Please share your thoughts:');
    if (feedback) {
      alert('Thank you for your feedback!');
    }
  };

  const categories = [
    { icon: BsCart, text: 'Buying' },
    { icon: BsTag, text: 'Selling' },
    { icon: BsPerson, text: 'Account' },
    { icon: BsArrowCounterclockwise, text: 'Returns and refunds' },
    { icon: BsTruck, text: 'Shipping and tracking' },
    { icon: BsReceipt, text: 'Fees and billing' },
  ];

  return (
    <>
      {/* Main Header */}
      <EBayNavbar/>
      <header className="d-flex align-items-center py-4 px-3 bg-white border-bottom">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
          alt="eBay Logo"
          className="ebay-logo"
        />
        <h1 className="fs-3 fw-normal ms-3 text-dark">Customer Service</h1>
      </header>

      {/* Help Search Section */}
      <section className="ebay-blue-bg py-5">
        <Container className="px-3">
          <h2 className="fs-3 fw-bold mb-4 text-start">How can we help you today?</h2>
          <Form onSubmit={searchHelp} className="d-flex align-items-center">
            <div style={{width:"60%"}} className="search-box-custom border border-secondary me-3 shadow-sm d-flex align-items-center px-2">
              <BsSearch className="text-secondary  me-2" />
              <Form.Control
                type="text"
                id="searchHelp"
                placeholder="Search eBay Help"
                className="p-0 border-0 shadow-none"
              />
            </div>
            <Button type="submit" style={{borderRadius:"100px"}} className="search-btn-custom  p-0 flex-shrink-0">
              <BsSearch size={20} />
            </Button>
          </Form>
        </Container>
      </section>

      {/* Suggestions Section */}
      <section className="py-5">
        <Container>
          <Card className="rounded-4 border-0 shadow-sm p-4 bg-light">
            <Row>
              {user ? (
                <>
                  <Col className="border-end border-light-subtle mb-4">
                    <h2 className="fs-5 fw-bold mb-1">Welcome back!</h2>
                    <p className="small text-secondary mb-3">
                      Get personalized help and see your recent orders
                    </p>
                    <h3 className="fs-6 fw-normal mb-3">
                      {firstName}'s Account
                    </h3>
                    <div className="mb-3">
                      <p className="small text-secondary mb-1">Recent orders</p>
                      <p className="small text-secondary mb-1">Account settings</p>
                      <p className="small text-secondary mb-1">Payment methods</p>
                    </div>
                  </Col>
                  <Col>
                    <Row className="gy-4">
                      {[
                        ['Track your orders', '2 min'],
                        ['Return or exchange an item', '3 min'],
                        ['Update your payment information', '2 min'],
                        ['Contact seller support', '4 min'],
                        ['View your purchase history', '1 min'],
                        ['Manage your account preferences', '3 min'],
                      ].map(([title, duration], index) => (
                        <Col sm={6} key={index}>
                          <a
                            href="#"
                            className="d-block fw-bold text-dark text-decoration-none mb-0"
                          >
                            {title}
                          </a>
                          <p className="small text-secondary mb-0">
                            Popular article - {duration}
                          </p>
                        </Col>
                      ))}
                    </Row>
                  </Col>
                </>
              ) : (
                <>
                  <Col className="border-end border-light-subtle mb-4">
                    <h2 className="fs-5 fw-bold mb-1">Suggestions for you</h2>
                    <p className="small text-secondary mb-3">
                      Select an action or article to learn more
                    </p>
                    <h3 className="fs-6 fw-normal mb-3">
                      Get personalized help and see your recent orders
                    </h3>
                    <Button
                      variant="primary"
                      className="rounded-pill px-4 py-2 fw-semibold"
                      style={{ width: '180px' }}
                    >
                      Sign in
                    </Button>
                    <p className="mt-3 mb-0 small text-secondary">Don't have an account?</p>
                    <a href="#" className="small text-decoration-none text-primary fw-semibold">
                      Register now
                    </a>
                  </Col>

                  <Col>
                    <Row className="gy-4">
                      {[
                        ['Buying as a guest', '4 min'],
                        ["Get help with an item that hasn't arrived", '4 min'],
                        ['Get help with a hacked account', '2 min'],
                        ['Get help if you bought as a guest', '3 min'],
                        ['Creating an eBay account', '2 min'],
                        ['Reset your password', '2 min'],
                      ].map(([title, duration], index) => (
                        <Col sm={6} key={index}>
                          <a
                            href="#"
                            className="d-block fw-bold text-dark text-decoration-none mb-0"
                          >
                            {title}
                          </a>
                          <p className="small text-secondary mb-0">
                            Popular article - {duration}
                          </p>
                        </Col>
                      ))}
                    </Row>
                  </Col>
                </>
              )}
            </Row>
          </Card>
        </Container>
      </section>

      {/* Browse Articles */}
      <section className="py-5">
        <Container className="text-center">
          <h2 className="fs-4 fw-bold mb-5 text-start">Browse help articles</h2>
          <Row className="justify-content-center">
            {categories.map((category, index) => (
              <Col xs={6} sm={4} md={2} key={index}>
                <a  href="#" className="text-decoration-none text-dark">
                  <div style={{fontSize:"60px" , width:"180px" , height:"180px"}} className="browse-icon-wrapper  mx-auto">
                    <category.icon style={{strokeWidth:"0.2"}} />
                  </div>
                  <p className="small fw-bold mt-2">{category.text}</p>
                </a>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Help Options */}
      <div className="py-5">
        <Container>
          <Row className="justify-content-center g-4">
            <Col md={5}>
              <Card  className="p-4 text-center h-100 bg-light border-0">
                <Card.Body>
                  <h3 className="fs-5 fw-bold mb-2">Need more help?</h3>
                  <p className="text-secondary mb-4">
                    Get the help you need from our automated assistant, or contact an agent
                  </p>
                  <Button
                    onClick={contactUs}
                    variant="primary"
                    className="rounded-pill px-5 py-3 fw-semibold"
                  >
                    <BsChatDots className="me-2" /> Contact us
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={5}>
              <Card className="p-4 h-100 bg-light border-0">
                <Card.Body>
                  <h3 className="fs-5 fw-bold mb-3">Other options for you</h3>
                  <div className="text-start">
                    <a
                      href="#"
                      className="d-block text-primary fw-semibold text-decoration-none py-1"
                    >
                      Ask the Community
                    </a>
                    <a
                      href="#"
                      className="d-block text-primary fw-semibold text-decoration-none py-1"
                    >
                      Start a return
                    </a>
                    <a
                      href="#"
                      className="d-block text-primary fw-semibold text-decoration-none py-1"
                    >
                      Report an item that hasn’t arrived
                    </a>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Feedback Button */}
      <button className="feedback-btn" onClick={giveFeedback}>
        Give Feedback
      </button>

      <EBayFooter/>
    </>
  );
}
