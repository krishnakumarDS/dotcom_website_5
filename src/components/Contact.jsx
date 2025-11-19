import React from 'react';

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Frequently Asked Questions</h2>
      <p>Transform your business operations with custom AI solutions designed to tackle your unique challenges from predictive analytics to natural language processing.</p>
      <div className="faq">
        <div className="question">
          <h3>What types of AI solutions do you provide?</h3>
          <p>We cover a full spectrum: chatbots, voicebots, AI product development, computer vision, generative AI, automation, consulting, and analytics.</p>
        </div>
        <div className="question">
          <h3>Can chatbots and voicebots really help my business?</h3>
        </div>
        <div className="question">
          <h3>Do you build custom AI products?</h3>
        </div>
        <div className="question">
          <h3>Which industries benefit most from your services?</h3>
        </div>
        <div className="question">
          <h3>Why invest in AI consulting?</h3>
        </div>
      </div>
      <div className="contact-consultation">
        <h2>Book a Quick Consultation</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Your Name *</label>
            <input type="text" id="name" placeholder="Enter Your Name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input type="email" id="email" placeholder="Email" required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input type="tel" id="phone" placeholder="081234 56789" required />
          </div>
          <div className="form-group">
            <label htmlFor="services">Interested services *</label>
            <select id="services" required>
              <option value="">Select interested services</option>
              <option value="ai">AI Solutions</option>
              <option value="mobile">Mobile App Development</option>
              <option value="web">Web Development</option>
              
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="budget">Select Budget</label>
            <select id="budget">
              <option value="">Select Budget</option>
              <option value="1000">Under $1,000</option>
              <option value="5000">$1,000 - $5,000</option>
              <option value="10000">$5,000 - $10,000</option>
              <option value="10000+">$10,000+</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="requirements">Requirements</label>
            <textarea id="requirements" rows="4" placeholder="Requirements"></textarea>
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="contact-locations">
        <h2>Explore Our Locations</h2>
        <div className="locations-grid">
          <div className="location-card">
            <h3>INDIA (Madurai)</h3>
            <p>Plot No 3, Vaigai Colony, Ist Floor, Anna Nagar, Madurai, Tamil Nadu – 625020 India</p>
          </div>
          <div className="location-card">
            <h3>INDIA (Chennai)</h3>
            <p>Awfis Nungambakkam , No 143, 1, Uthamar Gandhi Rd, opp. The Park Hotel, Thousand Lights West, Nungambakkam, Chennai, Tamil Nadu – 600014 India</p>
          </div>
          <div className="location-card">
            <h3>INDONESIA</h3>
            <p>Revenue Tower, 19th Floor, District 8 SCBD, Jl. Jend. Sudirman kav 52-53, Senayan, Kec. Kby. Baru,, Kota Jakarta Selatan,, Daerah Khusus Ibukota Jakarta – 12190 Indonesia</p>
          </div>
          <div className="location-card">
            <h3>AUSTRALIA</h3>
            <p>4 Albion Place, Baulkham Hills, NSW – 2153 Australia</p>
          </div>
          <div className="location-card">
            <h3>THAILAND</h3>
            <p>21/10 Sukhumvit Soi 49, Klongton Nua, Watthana, Bangkok – 10110 Thailand</p>
          </div>
          <div className="location-card">
            <h3>USA</h3>
            <p>447 Broadway 2nd FL, New York, NY – 10013 United States</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;