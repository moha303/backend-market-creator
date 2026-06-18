import '../style/about.css';
export default function About(){
  localStorage.setItem("nav","show")
    return(<div className="about-container">
      
        <div className="about-hero">
        <h1>About <span>Market Creator</span></h1>
        <p>Your Trusted Shopping Builder Since 2024</p>
      </div>
      
      <div className="about-content">
        <div className="about-section">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Founded in 2025, RoyalMarket Builder was born from a simple idea: 
              anyone should be able to create a professional online marketplace 
              without writing a single line of code. We saw talented entrepreneurs, 
              artists, and small business owners struggling with complex e-commerce 
              platforms, so we decided to change that.
            </p>
            <p>
              we Start with  a simple website that contain adding some text and some image in the web without writing a single line over time
              we added all the needs to create a modern market place
            </p>
          </div>
          <div className="about-image">
            <div className="image-placeholder">🏪</div>
          </div>
        </div>

        <div className="about-section reverse">
          <div className="about-text">
            <h2>Our Mission</h2>
            <p>
              To deliver exceptional value and quality products while providing 
              outstanding customer service. We believe in making shopping convenient, 
              enjoyable, and rewarding for everyone.
            </p>
            <ul className="mission-list">
              <li>✓ Quality Products Guaranteed</li>
              <li>✓ Best Price Promise</li>
              <li>✓ Fast & Reliable Delivery</li>
              <li>✓ 24/7 Customer Support</li>
            </ul>
          </div>
          <div className="about-image">
            <div className="image-placeholder">🎯</div>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">Years of Excellence</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50k+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>

        <div className="values-section">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">💎</div>
              <h3>Quality</h3>
              <p>We never compromise on product quality</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Trust</h3>
              <p>Building lasting relationships with customers</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚡</div>
              <h3>Innovation</h3>
              <p>Embracing technology for better shopping</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h3>Sustainability</h3>
              <p>Committed to eco-friendly practices</p>
            </div>
          </div>
        </div>
      </div>
    </div>);
}