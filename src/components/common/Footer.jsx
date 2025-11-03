// src/components/EBayFooter.jsx
import React from 'react';

const EBayFooter = () => {
  return (
    <footer className="mt-5 border-top bg-light pt-4 pb-3">
      <div className="container-fluid px-5 mb-4" >
        
        {/* Row 1: Site Links */}
        <div className="d-flex justify-content-start gap-3 mb-3 small text-secondary" style={{fontSize:"13px"}}>
          <a href="#" className="text-decoration-none text-secondary">About eBay</a>
          <a href="#" className="text-decoration-none text-secondary">Announcements</a>
          <a href="#" className="text-decoration-none text-secondary">Community</a>
          <a href="#" className="text-decoration-none text-secondary">Security Center</a>
          <a href="#" className="text-decoration-none text-secondary">Seller Center</a>
          <a href="#" className="text-decoration-none text-secondary">Policies</a>
          <a href="#" className="text-decoration-none text-secondary">Affiliates</a>
          <a href="#" className="text-decoration-none text-secondary">Help & Contact</a>
          <a href="#" className="text-decoration-none text-secondary">Site Map</a>
        </div>
        
        {/* Row 2: Copyright and Legal */}
        <div className="small text-dark fw-semibold" style={{fontSize:"11.5px"}}>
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
    </footer>
  );
};

export default EBayFooter;