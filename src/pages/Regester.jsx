// src/SignupForm.jsx
import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref, set } from 'firebase/database';
// Import Link for the 'Sign in' link in the header
import { useNavigate, Link } from 'react-router-dom'; 
import { auth, database } from '../firebaseConfig';
import { FaRegEyeSlash , FaRegEye  } from "react-icons/fa";

export default function SignupForm() {
  const navigate = useNavigate();
  // Added 'lastName' for visual fidelity, though it's not saved in the original Firebase logic.
  const [formData, setFormData] = useState({ email: '', password: '', firstName: '', lastName: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [accountType, setAccountType] = useState('Personal'); // For tab visual state
  const [showPassword, setShowPassword] = useState(false); // For toggling password visibility
  const isFormFilled = Object.values(formData).every((val) => val.trim() !== "");


  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      // 1️⃣ Create user with Firebase Authentication (LOGIC UNCHANGED)
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;

      // 2️⃣ Save additional data in Realtime Database (LOGIC UNCHANGED)
      await set(ref(database, `users/${user.uid}`), {
        firstName: formData.firstName,
        email: formData.email,
        accountType: accountType.toLowerCase(),
      });

      setSuccess('Account created successfully!');
      navigate('/login');
    } catch (err) {
      let errorMessage = err.message;
      if (err.code === 'auth/email-already-in-use') {
        errorMessage = 'This email is already in use. Please sign in instead.';
      } else if (err.code === 'auth/weak-password') {
        errorMessage = 'Password should be at least 6 characters.';
      }
      setError(errorMessage);
    }
  };

  // --- Styled JSX Output using Bootstrap 5 ---

  return (
    <div className="min-vh-100 bg-white">
      
      {/* 🚢 Header: eBay Logo and Sign In Link */}
      <header className="d-flex justify-content-between align-items-center p-3 border-bottom border-light">
        <div className="fs-3">
            <img
              style={{ height: '45px' }}
              src="https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg"
              alt="eBay Logo"
            />
        </div>
        <p className="mb-0 small">
          Already have an account?{' '}
          <Link to="/login" className="text-primary fw-semibold text-decoration-none">
            Sign in
          </Link>
        </p>
      </header>

      {/* 🏛️ Main Content: Image Column and Form Column */}
      <main className="d-flex">
        
        {/* Left Side: Placeholder Image Area (Hidden on small screens) */}
        <div className="d-none d-lg-flex col-lg-6 p-4 pt-1 align-items-center justify-content-end">
          {/* This div represents the large image area on the left from the screenshot */}
          <img style={{borderRadius:"20px" , height:"100%" , width:"100%"}} src="https://ir.ebaystatic.com/cr/v/c01/buyer_dweb_individual.jpg" alt="" />
          <div className="w-100 h-100" style={{ maxWidth: '600px', maxHeight: '700px' }}>
             
          </div>
        </div>

        {/* Right Side: Form Area */}
        <div style={{marginLeft:"100px"}} className="col-12 col-lg-6 p-4 p-md-5 d-flex justify-content-start">
          <div className="w-100" style={{ maxWidth: '400px' }}>
            
            {/* ⚠️ Info Alert Box (Matching the blue box in the screenshot) */}
            <div className="alert alert-info bg-primary text-white rounded-0 shadow-sm mb-4" role="alert">
                <div className="d-flex">
                    <svg className="bi flex-shrink-0 me-2" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" style={{ color: '#3182CE'  , backgroundColor:"white" , borderRadius:"50%" }}>
                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                        <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 5.5l.4 4A.905.905 0 0 0 8 10h.5a.905.905 0 0 0 .9-.9l.4-4A.905.905 0 0 0 8.5 4h-1a.905.905 0 0 0-.9.9z"/>
                    </svg>
                    <small>
                     
                        To buy and sell on  <a href="" style={{color:"white"}}>www.ebay.com</a> or other eBay sites internationally, existing users can login using their credentials or new users can register an eBay account on ebay.in. Kindly note you can no longer buy or sell on ebay.in
                    </small>
                </div>
            </div>

            <h2 className="fs-3 fw-semibold mb-4">Create an account</h2>

            {/* 🏷️ Personal / Business Tabs */} 
            <div className="btn-group mb-4 w-100 border p-1" role="group" style={{ maxWidth: '400px', borderRadius:"50px" }}>
              <button
              style={{borderRadius:"50px"}}
                type="button"
                onClick={() => setAccountType('Personal')}
                className={`btn btn-sm fw-semibold ${
                  accountType === 'Personal'
                    ? 'btn-dark' // Active tab: dark background
                    : 'btn-light text-dark' // Inactive tab: light background, dark text, border
                }`}
              >
                Personal
              </button>
              <button
                type="button"
                style={{border:"0px"}}
                onClick={() => setAccountType('Business')}
                className={`btn m-1 btn-sm fw-semibold ${
                  accountType === 'Business'
                    ? 'btn-dark'
                    : 'btn-light text-muted '
                }`}
                disabled
              >
                Business
              </button>
            </div>

            {/* 📝 The Form Fields */}
            <form onSubmit={handleSubmit} className="row g-2">
              
              {/* First Name and Last Name */}
              <div className="col-6">
                <input
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="form-control form-control-lg" // Added form-control-lg for taller fields
                  required
                  style={{fontSize:"15px" , border:"1px solid grey" , backgroundColor:"#f0f0f0ff"}}
                />
              </div>
              <div className="col-6">
                <input
                  name="lastName" // Added for design-only
                  type="text"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="form-control form-control-lg"
                  style={{fontSize:"15px" , border:"1px solid grey" , backgroundColor:"#f0f0f0ff"}}
                />
              </div>

              {/* Email */}
              <div className="col-12">
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control form-control-lg"
                  required
                  style={{fontSize:"15px" , border:"1px solid grey" , backgroundColor:"#f0f0f0ff"}}
                />
              </div>

              {/* Password with Eye Icon */}
              <div className="col-12">
                <div className="input-group">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control form-control-lg"
                    required
                    style={{fontSize:"15px" , border:"1px solid grey" ,borderRight:"0px" ,backgroundColor:"#f0f0f0ff"}}
                  />
                  {/* Visual placeholder for the eye icon */}
                  <button 
  onClick={() => setShowPassword(!showPassword)} 
  className="input-group-text border-start-0" 
  style={{fontSize:"15px" , border:"1px solid grey" , backgroundColor:"#f0f0f0ff"}}
>
  {/* <div className="bi" border="0" > */}
    {/* Conditional Rendering Logic: */}
    {showPassword ? (
      // 1. If showPassword is TRUE (password visible), show the 'Open Eye' icon
      <>
       <FaRegEye />
      </>
    ) : (
      // 2. If showPassword is FALSE (password hidden), show the 'Slashed Eye' icon
      <>
        <FaRegEyeSlash />
      </>
    )}
  {/* </div> */}
</button>
                </div>
              </div>
              
              {/* Privacy text area */}
              <div className="col-12 mt-3">
                  <p className="text-muted small " style={{fontSize:"12px"}}>
                    By selecting <strong> Create personal account</strong>, you agree to our{' '}
                    <a href="#" className="text-decoration-none text-primary">User Agreement</a> 
                    {' '}and acknowledge reading our{' '}
                    <a href="#" className="text-decoration-none text-primary">User Privacy Notice</a>.
                  </p>
              </div>

              {/* Create Account Button */}
              <div className="col-12">
                <button
  type="submit"
  className="btn btn-primary btn-lg w-100 fw-semibold"
  style={{
    padding: "10px",
    backgroundColor: isFormFilled ? "#3665f3" : "grey",
    borderColor: isFormFilled ? "#3665f3" : "grey",
    borderRadius: "50px",
    fontSize: "15px",
    cursor: isFormFilled ? "pointer" : "not-allowed",
    opacity: isFormFilled ? 1 : 0.7,
  }}
  disabled={!isFormFilled} // disables click when not filled
>
  Create personal account
</button>

              </div>

              {/* Error/Success Messages */}
              {error && <p className="text-danger small mt-2">{error}</p>}
              {success && <p className="text-success small mt-2">{success}</p>}
              
              {/* 'or continue with' section (separator) */}
              <div className="col-12 my-3">
                  <div className="d-flex align-items-center">
                      <div className="flex-grow-1 border-top border"></div>
                      <span style={{fontSize:"12px"}} className=" small px-1 ">or continue with</span>
                      <div className="flex-grow-1 border-top border"></div>
                  </div>
              </div>
              
              {/* Social Login Buttons */}
              <div className="col-12">
                <div className="d-flex gap-2">
                    <button style={{borderRadius:"50px" , color:"black" , fontWeight:"500"}} type="button" className="btn btn-outline-secondary flex-grow-1 bg-white">
                       <span ><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" className="social-icon me-2" focusable="false"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path><path d="M1 1h22v22H1z" fill="none"></path></svg></span>
                        Google
                    </button>
                    <button style={{borderRadius:"50px" , color:"black" , fontWeight:"500"}} type="button" className="btn btn-outline-secondary flex-grow-1 bg-white">
                      <span><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 -3 37 50" className="social-icon-apple " focusable="false"><g fill="none" fillRule="evenodd" stroke="none" strokeWidth="1"><path fill="#FFF" d="M0 0H39V44H0z"></path><path fill="#000" fillRule="nonzero" d="M19.82 13.138c1.083 0 2.44-.732 3.25-1.708.732-.885 1.266-2.121 1.266-3.357 0-.168-.015-.336-.046-.473-1.205.046-2.655.809-3.524 1.83-.687.779-1.313 2-1.313 3.25 0 .184.031.367.046.428.077.015.199.03.32.03zM16.005 31.6c1.48 0 2.136-.992 3.983-.992 1.876 0 2.288.961 3.936.961 1.617 0 2.7-1.495 3.723-2.96 1.144-1.678 1.617-3.326 1.648-3.402-.107-.03-3.205-1.297-3.205-4.852 0-3.082 2.442-4.47 2.579-4.577-1.617-2.32-4.074-2.38-4.745-2.38-1.816 0-3.296 1.098-4.226 1.098-1.007 0-2.335-1.037-3.906-1.037-2.99 0-6.027 2.472-6.027 7.14 0 2.9 1.13 5.966 2.517 7.95 1.19 1.678 2.228 3.051 3.723 3.051z"></path></g></svg></span>
                        Apple
                    </button>
                    <button style={{borderRadius:"50px" , color:"black" , fontWeight:"500"}} type="button" className="bg-white btn btn-outline-secondary flex-grow-1">
                      <span><svg aria-hidden="true" width="17" height="17" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" className="social-icon me-2"><path fillRule="evenodd" clipRule="evenodd" d="M25.832 13.2239C25.832 6.14766 20.0863 0.411255 12.9987 0.411255C5.91101 0.411255 0.165337 6.14766 0.165337 13.2239C0.165337 19.619 4.8583 24.9197 10.9935 25.8809V16.9275H7.735V13.2239H10.9935V10.4011C10.9935 7.18994 12.9094 5.41619 15.8408 5.41619C17.2449 5.41619 18.7135 5.66644 18.7135 5.66644V8.81955H17.0953C15.501 8.81955 15.0039 9.8072 15.0039 10.8204V13.2239H18.5631L17.9941 16.9275H15.0039V25.8809C21.139 24.9197 25.832 19.619 25.832 13.2239Z" fill="#1877F2"></path></svg></span>
                        Facebook
                    </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      </main>
      <div className="small text-dark fw-semibold" style={{fontSize:"11.5px ", textAlign:"center" , marginTop:"17px" , marginBottom:"25px"}}>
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
        
    </div>
  );
}