import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Eye, EyeOff, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


// ======================== MAIN COMPONENT ==========================
const LoginForm = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [emailOrUsername, setEmailOrUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null); // { type: 'success' | 'danger', text: '...' }
    const [showPassword, setShowPassword] = useState(false);
    const [login,setLogin] = useState(false);

    // Check if user exists on mount
    useEffect(() => {
        if (user) {
            setLogin(true);
        }
    }, [user]);

    // Navigate to homepage if login is true
    useEffect(() => {
  if (login) {
    // Wait 1.5 seconds before redirecting
    const timer = setTimeout(() => {
      navigate('/');
    }, 1500);
    return () => clearTimeout(timer);
  }
}, [login, navigate]);


    // Clear message on input change
    useEffect(() => {
        setMessage(null);
    }, [emailOrUsername, password]);

    // ======================== HANDLERS (SIMPLIFIED) ==========================
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        // Check if auth is available (for local testing/mocking)
        if (!auth) {
            console.error("Firebase auth is not initialized. Mocking successful login.");
            setMessage({ type: 'success', text: 'Login successful (Mocked).'});
            setLoading(false);
            return;
        }

        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                emailOrUsername,
                password
            );
            setMessage({
                type: 'success',
                text: `Welcome back, ${userCredential.user.email}`,
            });
            setLogin(true);
        } catch (error) {
            let errorMessage = 'Incorrect email or password.';
            if (error.code === 'auth/invalid-email') {
                errorMessage = 'Please enter a valid email address.';
            } else if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
                errorMessage = 'Invalid email or password.';
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'Incorrect password. Try again.';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many attempts. Please try again later.';
            }
            setMessage({ type: 'danger', text: errorMessage });
            console.log("Message set:", errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // ======================== SMALL COMPONENTS ==========================
    const SocialButton = ({ icon, text }) => (
        <Button
            variant="outline-secondary"
            className="w-100 py-2 d-flex align-items-center justify-content-center fw-semibold mb-2"
            style={{ borderColor: '#ccc', color: '#111', borderRadius: '24px' }}
        >
            <span style={{ width: '24px', height: '24px', marginRight: '8px' }}>{icon}</span>
            {text}
        </Button>
    );

    const EBayLogo = () => (
        <svg
            height="32"
            viewBox="0 0 100 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ebay-logo"
        >
            <style jsx>{`
                .ebay-logo text {
                    font-family: Arial, sans-serif;
                    font-weight: 800;
                    font-style: italic;
                    letter-spacing: -2.5px;
                }
            `}</style>
            <text x="0" y="24" fill="#E53238" fontSize="26">
                e
            </text>
            <text x="17" y="24" fill="#0064D2" fontSize="26">
                b
            </text>
            <text x="34" y="24" fill="#F5AF02" fontSize="26">
                a
            </text>
            <text x="51" y="24" fill="#86B817" fontSize="26">
                y
            </text>
        </svg>
    );


    // ======================== CUSTOM STYLES ==========================
    const customStyles = `
        body {
            background-color: #f7f7f7;
            font-family: 'Inter', sans-serif;
        }
        .login-card {
            max-width: 350px;
            
            padding: 10px 20px;
            border-radius: 4px;
        }
        .info-box {
            background-color: #0f53ffff;
            color: #ffffffff;
            border-radius: 4px;
            padding: 1rem;
            display: flex;
            align-items: flex-start;
            margin-bottom: 2rem;
            font-size: 0.655rem;
            line-height: 1.4;
            // border: 1px solid #cce1ff;
        }
        .info-box a {
            color: #ffffffff;
            font-Weight:600;
            text-decoration: underline;
        }
        .info-box .icon {
            margin-right: 12px;
            min-width: 20px;
        }
        .btn-primary {
            background-color: #007bffff !important;
            // border-color: #0064D2 !important;
            font-weight: 600;
            padding: 5px 15px;
            border-radius: 24px;
            font-size:15px
        }
        .form-control {
            border-radius: 4px;
            border: 1px solid #999;
            height: 31px;
            padding: 10px;
            font-size:14px;
        }
        .separator {
            display: flex;
            align-items: center;
            text-align: center;
            color: #666;
            margin: 20px 0;
            font-size: 0.85rem;
        }
        .separator::before, .separator::after {
            content: '';
            flex: 1;
            border-bottom: 1px solid #ccc;
        }
        .separator:not(:empty)::before { margin-right: .5em; }
        .separator:not(:empty)::after { margin-left: .5em; }
        .app-footer {
            font-size: 0.68rem;
            color: #666;
            margin-top: 80px;
            padding: 15px 0;
        }
        .app-footer a {
            color: #0064D2;
            text-decoration: none;
            margin: 0 5px;
        }
        .stay-signed-in {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-top: 15px;
        }
        .stay-signed-in .form-check-label {
            margin-left: 5px;
            color: #555;
            font-size: 0.8rem;
            display: flex;
            align-items: center;
        }
        .stay-signed-in .info-icon {
            width: 14px;
            height: 14px;
            margin-left: 5px;
            color: #555;
        }
        .new-to-ebay-row {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 25px;
        }
        .new-to-ebay-row span {
            font-size: 0.9rem;
            color: #333;
            margin-right: 15px;
            font-weight: 500;
        }
        .new-to-ebay-row .btn-create {
            border-radius: 24px;
            padding: 6px 16px;
            font-weight: 600;
            font-size: 0.9rem;
            border-color: #333;
            color: #333;
        }
        .top-right-link {
            position: absolute;
            top: 20px;
            right: 20px;
            font-size: 0.8rem;
            color: #666;
            text-decoration: none;
        }
        .password-toggle {
            position: absolute;
            right: 15px;
            top: 50%;
            transform: translateY(-50%);
            cursor: pointer;
            color: #666;
            z-index: 10;
            display: flex;
            align-items: center;
        }
    `;

    // ======================== RETURN JSX ==========================
    return (
        <>
            <style>{customStyles}</style>

            <Container fluid className="p-0">
                <a href="#" className="top-right-link">Tell us what you think</a>

                {/* Header */}
                <Row className="py-2 px-4 px-md-5" style={{ borderBottom: '1px solid #f2f2f2' }}>
                   <div className="me-4" style={{ lineHeight: '1' }}>
            <img
              style={{ height: '45px' }}
              src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
              alt="eBay Logo"
            />
          </div>
                </Row>

                {/* Login Card */}
                <Row className="justify-content-center">
                    <Col xs={12} sm={10} md={8} lg={5} xl={4} className="login-card">

                        {/* Info Box */}
                        <div className="info-box mb-2">
                            <div className="icon"><Info size={20} /></div>
                            <div>
                                To buy and sell on <a href="https://www.ebay.com">www.ebay.com</a> or other eBay sites internationally,
                                existing users can login using their credentials or new users can register an eBay account on ebay.in.
                                Kindly note you can no longer buy or sell on ebay.in.
                            </div>
                        </div>

                        <h2 className="h5 fw-semibold text-center">Sign in to your account</h2>

                        {/* New to eBay */}
                        <div style={{backgroundColor:"#f1f0f0ff" , borderRadius:"10px" , padding:"8px" , display:"flex" , justifyContent:"space-between"}} className="new-to-ebay-row">
                            <span style={{fontSize:"12px "}}>New to eBay?</span>
                            <Button variant="outline-dark" className="btn" style={{fontSize:"11px" , borderRadius:"50px"}} onClick={() => navigate('/register')}>Create account</Button>
                        </div>

                        {/* Login Form (Simplified to single step) */}
                        <Form onSubmit={handleLogin}>
                            {/* Email */}
                            <Form.Group className="mb-3">
                                <Form.Control
                                    type="email"
                                    placeholder="Email"
                                    value={emailOrUsername}
                                    onChange={(e) => setEmailOrUsername(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            {/* Password with Toggle */}
                            <Form.Group className="mb-4 position-relative">
                                <Form.Control
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <span
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="password-toggle"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </span>
                            </Form.Group>


                            {/* Sign In Button */}
                            <Button
                                variant="primary"
                                type="submit"
                                className="w-100 mb-2"
                                disabled={loading || !emailOrUsername || !password}
                            >
                                {loading ? 'Signing In...' : 'Sign in'}
                            </Button>
                        </Form>

                        {/* Alert Message */}
                        {message && (
                            <Alert
                                variant={message.type}
                                onClose={() => setMessage(null)}
                                dismissible
                                className="mt-3 text-center"
                            >
                                {message.text}
                            </Alert>
                        )}

                        <div style={{fontSize:"10px"}} className="separator">or</div>

                        {/* Social Buttons */}
                        {/* Social Login Buttons */}
<div className="d-flex flex-column align-items-center w-100">
  {/* Google */}
  <Button
    variant="outline-secondary"
    className="w-100 py-2 d-flex align-items-center position-relative fw-semibold mb-2 social-btn"
    style={{
      borderColor: '#ccc',
      color: '#111',
      borderRadius: '24px',
      backgroundColor: '#fff',
    }}
  >
    {/* Icon left */}
    <span
      className="position-absolute start-1 d-flex align-items-center justify-content-center"
      style={{ left: '16px' }}
    >
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="23"
        height="23"
        viewBox="0 0 26 26"
        className="social-icon"
      >
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 
                1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 
                3.28-4.74 3.28-8.09z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 
                1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 
                20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 
                8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 
                2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 
                7.07l3.66 2.84c.87-2.6 3.3-4.53 
                6.16-4.53z"
          fill="#EA4335"
        />
      </svg>
    </span>

    {/* Center text */}
    <span className="mx-auto fw-semibold " style={{fontSize:"14px"}}>Continue with Google</span>
  </Button>

  {/* Facebook */}
  <Button
    variant="outline-secondary"
    className="w-100 py-2 d-flex align-items-center position-relative fw-semibold mb-2 social-btn"
    style={{
      borderColor: '#ccc',
      color: '#111',
      borderRadius: '24px',
      backgroundColor: '#fff',
    }}
  >
    <span
      className="position-absolute start-1 d-flex align-items-center justify-content-center"
      style={{ left: '16px' }}
    >
      <svg
        aria-hidden="true"
        width="23"
        height="23"
        viewBox="0 0 26 26"
        xmlns="http://www.w3.org/2000/svg"
        className="social-icon"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M25.832 13.2239C25.832 6.14766 20.0863 0.411255 
              12.9987 0.411255C5.91101 0.411255 0.165337 6.14766 
              0.165337 13.2239C0.165337 19.619 4.8583 24.9197 
              10.9935 25.8809V16.9275H7.735V13.2239H10.9935V10.4011C10.9935 
              7.18994 12.9094 5.41619 15.8408 5.41619C17.2449 5.41619 
              18.7135 5.66644 18.7135 5.66644V8.81955H17.0953C15.501 
              8.81955 15.0039 9.8072 15.0039 10.8204V13.2239H18.5631L17.9941 
              16.9275H15.0039V25.8809C21.139 24.9197 25.832 19.619 
              25.832 13.2239Z"
          fill="#1877F2"
        />
      </svg>
    </span>

    <span className="mx-auto fw-semibold" style={{fontSize:"14px"}}>Continue with Facebook</span>
  </Button>

  {/* Apple */}
  <Button
    variant="outline-secondary"
    className="w-100 py-2 d-flex align-items-center position-relative fw-semibold mb-2 social-btn"
    style={{
      borderColor: '#ccc',
      color: '#111',
      borderRadius: '24px',
      backgroundColor: '#fff',
    }}
  >
    <span
      className="position-absolute start-0 d-flex align-items-center justify-content-center"
      style={{ left: '16px' }}
    >
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="65"
        height="65"
        viewBox="10 -9 30 60"
        className="social-icon"
      >
        <path
          fill="#000"
          d="M19.82 13.138c1.083 0 2.44-.732 3.25-1.708.732-.885 
                1.266-2.121 1.266-3.357 0-.168-.015-.336-.046-.473-1.205.046-2.655.809-3.524 
                1.83-.687.779-1.313 2-1.313 3.25 0 .184.031.367.046.428.077.015.199.03.32.03zM16.005 
                31.6c1.48 0 2.136-.992 3.983-.992 1.876 0 2.288.961 3.936.961 1.617 0 2.7-1.495 
                3.723-2.96 1.144-1.678 1.617-3.326 1.648-3.402-.107-.03-3.205-1.297-3.205-4.852 
                0-3.082 2.442-4.47 2.579-4.577-1.617-2.32-4.074-2.38-4.745-2.38-1.816 
                0-3.296 1.098-4.226 1.098-1.007 0-2.335-1.037-3.906-1.037-2.99 0-6.027 
                2.472-6.027 7.14 0 2.9 1.13 5.966 2.517 7.95 1.19 1.678 2.228 3.051 
                3.723 3.051z"
        />
      </svg>
    </span>

    <span className="mx-auto fw-semibold" style={{fontSize:"14px"}}>Continue with Apple</span>
  </Button>
</div>


                        {/* Stay signed in */}
                        <div className="stay-signed-in my-0">
                            <Form.Check
                                type="checkbox"
                                id="staySignedIn"
                                label={
                                    <span className="form-check-label">
                                        Stay signed in <Info size={14} className="info-icon" />
                                    </span>
                                }
                            />
                        </div>
                    </Col>
                </Row>

                {/* Footer */}
                <div className="small text-dark fw-semibold" style={{fontSize:"11.5px ", textAlign:"center"  , marginBottom:"15px"}}>
          Copyright © 1995-2025 eBay Inc. All Rights Reserved.
          {' '}
          <a href="#" className="text-primary">Accessibility</a>,
          {' '}
          <a href="#" className="text-primary">User Agreement</a>,
          {' '}
          <a href="#" className="text-primary">Privacy</a>,
          {' '}
          <a href="#" className="text-primary">Consumer Health Data</a>,
          {' '}
          <a href="#" className="text-primary">Payments Terms of Use</a>,
          {' '}
          <a href="#" className="text-primary">Cookies</a>,
          {' '}
          <a href="#" className="text-primary">CA Privacy Notice</a>,
          {' '}
          <a href="#" className=" text-primary">Your Privacy Choices <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3MzAiIGhlaWdodD0iMzUwIiBzdHlsZT0ic2hhcGUtcmVuZGVyaW5nOmdlb21ldHJpY1ByZWNpc2lvbjt0ZXh0LXJlbmRlcmluZzpnZW9tZXRyaWNQcmVjaXNpb247aW1hZ2UtcmVuZGVyaW5nOm9wdGltaXplUXVhbGl0eTtmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZCI+PHBhdGggc3R5bGU9Im9wYWNpdHk6Ljk5NiIgZmlsbD0iIzAxNjZmZiIgZD0iTTcyOS41IDE3My41djNjLTMuNjk0IDY5LjI0NS0zNS42OTQgMTIwLjc0NS05NiAxNTQuNS0yMC4wNzggOS43NTMtNDEuMDc4IDE1LjkyLTYzIDE4LjVoLTQxMkM4Mi41OCAzMzguNzU0IDMyLjA4IDI5Ny4wODcgNyAyMjQuNS0xMC42NjIgMTUzLjYyMyA2LjgzOCA5My4xMjMgNTkuNSA0M2MyNy44MjgtMjQuMDczIDYwLjE2MS0zOC4wNzMgOTctNDIgMTM4LjY2Ny0uNjY3IDI3Ny4zMzMtLjY2NyA0MTYgMEM2MzEuNzg5IDguODcyIDY3Ni42MjIgMzguMzcyIDcwNyA4OS41YzE0LjA5IDI2LjM2NyAyMS41OSA1NC4zNjcgMjIuNSA4NFoiLz48cGF0aCBzdHlsZT0ib3BhY2l0eToxIiBmaWxsPSIjZmVmZWZmIiBkPSJNMTU5LjUgMzAuNWgyNDdhMTEzOTUzLjEyOSAxMTM5NTMuMTI5IDAgMCAwLTc3IDI4OWMtNTUuNjY4LjE2Ny0xMTEuMzM0IDAtMTY3LS41Qzk3LjQwMyAzMDkuODk5IDU0LjkwMyAyNzQuMDY2IDM1IDIxMS41IDIxLjU5MSAxNDcuMzczIDQwLjc1OCA5NS41NCA5Mi41IDU2YzIwLjQxOC0xMy43NDcgNDIuNzUxLTIyLjI0NyA2Ny0yNS41WiIvPjxwYXRoIHN0eWxlPSJvcGFjaXR5OjEiIGZpbGw9IiNmY2ZkZmYiIGQ9Ik00NjAuNSA5NS41YzQuOTEyLS40MzcgOS41NzguMzk2IDE0IDIuNWE0MzkxLjgwNSA0MzkxLjgwNSAwIDAgMCA1NiA1NS41IDk1OS41MSA5NTkuNTEgMCAwIDEgNTktNTcuNWM2LjQyNi0xLjY1IDExLjkyNi0uMTUgMTYuNSA0LjUgNC4yMDEgNS43NTcgNC41MzUgMTEuNzU3IDEgMThhMjIxNS4xMyAyMjE1LjEzIDAgMCAxLTU1LjUgNTYuNWw1NS41IDU1LjVjNC40MTMgOC43NDUgMi45MTMgMTYuMjQ1LTQuNSAyMi41LTcuMDA4IDIuNzM3LTEzLjM0MSAxLjczNy0xOS0zYTQwMDMuNzEgNDAwMy43MSAwIDAgMS01My01My41IDQzMTAuMjY4IDQzMTAuMjY4IDAgMCAxLTU1IDU1LjVjLTEwLjg0MyA2LjMzMi0xOS4wMDkgMy44MzItMjQuNS03LjUtMS4zMTUtNS43MDQuMDE4LTEwLjcwNCA0LTE1YTIwNTguOTkgMjA1OC45OSAwIDAgMCA1My41LTU0LjUgMjIxMi43MTcgMjIxMi43MTcgMCAwIDAtNTUuNS01Ni41Yy00LjU4Ni0xMC4wNzUtMi4wODYtMTcuNzQxIDcuNS0yM1oiLz48cGF0aCBzdHlsZT0ib3BhY2l0eToxIiBmaWxsPSIjMDU2N2ZmIiBkPSJNMjkyLjUgOTguNWMxNS4zNDgtLjE1NyAyMS4xODIgNy4xNzYgMTcuNSAyMmExNDM0NC40OTYgMTQzNDQuNDk2IDAgMCAxLTEwNCAxMjNjLTYuNjgzIDguMjgyLTE0Ljg0OSAxMC40NDktMjQuNSA2LjVMMTIyIDE5MC41Yy01LjMzOS0xMC40NjUtMi44MzktMTguMjk4IDcuNS0yMy41IDMuNzYxLS43MzggNy40MjgtLjQwNSAxMSAxYTE1OTIuNDE1IDE1OTIuNDE1IDAgMCAxIDQ4IDQ3Yy42NjcuNjY3IDEuMzMzLjY2NyAyIDBMMjgwIDEwOS41YzMuNDY5LTQuNjQ3IDcuNjM2LTguMzEzIDEyLjUtMTFaIi8+PC9zdmc+" alt="" width={"25px"} /> </a>
          {/* Note: The image uses a specific icon for privacy choices, 
             we'll use a standard character or icon mock here */}
             
          and
          {' '}
          <a href="#" className=" text-primary">AdChoice</a>
          <span className=" text-primary" style={{ fontSize: '1.2em' , }}> ⓘ</span>
        </div>
        
            </Container>
        </>
    );
};

export default LoginForm;
