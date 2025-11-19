import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <a href="#hero">Dot Com Infoway</a>
      </div>
      <ul className="navbar-menu">
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About Us</a>
          <ul className="dropdown">
            <li><a href="#">Company Fact File</a></li>
            <li><a href="#">Meet the Team</a></li>
            <li><a href="#">Our Clients</a></li>
            <li><a href="#">Awards</a></li>
            <li><a href="#">Testimonials</a></li>
            <li><a href="#">Technologies</a></li>
            <li><a href="#">Methodology</a></li>
            <li><a href="#">Alliances</a></li>
            <li><a href="#">Infrastructure</a></li>
            <li><a href="#">Group Companies</a></li>
          </ul>
        </li>
        <li><a href="#services">Services</a>
          <ul className="dropdown">
            <li><a href="#">Mobile Apps Development</a></li>
            <li><a href="#">Digital Marketing</a></li>
            <li><a href="#">Mobile App Marketing Agency</a></li>
            <li><a href="#">Hire Our Dedicated Developers</a></li>
            <li><a href="#">Web Design & Development</a></li>
            <li><a href="#">AI Services</a></li>
            <li><a href="#">GIS Services</a></li>
          </ul>
        </li>
        <li><a href="#">Products</a>
          <ul className="dropdown">
            <li><a href="#">School Management Software</a></li>
            <li><a href="#">Intelligent Business Process Automation Software</a></li>
          </ul>
        </li>
        <li><a href="#">Portfolio</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Case Studies</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#">Become Our Representative</a></li>
        <li><a href="#">Partner With Us</a></li>
        <li><a href="#">Vendor Registration</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;