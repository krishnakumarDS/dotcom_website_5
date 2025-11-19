import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>We provide 360° Mobile, Web, and AI solutions that turn your ideas into world-class products and help you reach your target customers. Since 2000, we have been a leader in creating user-centric and functional business and marketing solutions, with AI integration enhancing our offerings in recent years.</p>
          <h4>Follow Us on Social Media</h4>
          <div className="social-media">
            <a href="https://www.facebook.com/dotcominfoway" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
            <a href="https://twitter.com/dotcominfoway" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
            <a href="https://www.linkedin.com/company/dot-com-infoway" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="https://www.instagram.com/dotcominfoway" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Mobile Solutions</h3>
          <ul>
            <li><a href="#">iOS App Development</a></li>
            <li><a href="#">Android App Development</a></li>
            <li><a href="#">Mobile Games Marketing</a></li>
            <li><a href="#">App Store Optimization Services</a></li>
            <li><a href="#">IoT Development Services</a></li>
            <li><a href="#">AI Services</a></li>
            <li><a href="#">GIS Services</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Web Solutions</h3>
          <ul>
            <li><a href="#">Web App Development</a></li>
            <li><a href="#">Conversion Rate Optimization Services</a></li>
            <li><a href="#">Performance Marketing Services</a></li>
            <li><a href="#">Performance Marketing Chennai</a></li>
            <li><a href="#">SEO Company in Chennai</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Other Links</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Become Our Representative</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Sitemap</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Products</h3>
          <ul>
            <li><a href="#">School Management Software</a></li>
            <li><a href="#">Intelligent Business Process Automation Software</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>+919500988980</p>
          <p>+91-452-2522257</p>
          <p><a href="mailto:ask@dotcominfoway.com">ask@dotcominfoway.com</a></p>
          <p>For Job Enquiry</p>
        </div>
      </div>

      <div className="footer-section newsletter">
        <h3>Subscribe to our Newsletter</h3>
        <p>Want the latest updates? Sign up for our free newsletter and be part of our growing community!</p>
        <form>
          <input type="email" placeholder="Enter your email" />
          <button type="submit">➤</button>
        </form>
      </div>

      <div className="footer-bottom">
        <p>Copyright ©️ 2025 - 2026 DCI | All Rights Reserved.</p>
        <div className="bottom-links">
          <a href="#">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#">Portfolio</a>
          <a href="#">Blog</a>
          <a href="#">Case Studies</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;