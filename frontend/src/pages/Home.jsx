
function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="small-title">🌿 SMART PLANT CARE</p>

          <h1>
            Keep Your Plants
            <br />
            <span>Healthy & Happy</span>
          </h1>

          <p className="hero-description">
            Monitor your plants, check their health, and get simple
            AI-powered care suggestions for better plant growth.
          </p>

          <div className="hero-buttons">
            <a href="/my-plants" className="primary-button">
              🌱 My Plants
            </a>

            <a href="/plant-check" className="secondary-button">
              🔍 Check Plant Health
            </a>
          </div>
        </div>

        <div className="hero-plant">
          <img
            src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700&auto=format&fit=crop&q=80"
            alt="Healthy green plants"
            className="hero-plant-image"
          />
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <h2>Welcome to PlantCare AI</h2>

        <p>
          A simple AI-powered system that helps you understand your
          plant's health and provides educational care suggestions.
        </p>
      </section>

      {/* Feature Cards */}
      <section className="feature-grid">
        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&auto=format&fit=crop&q=80"
            alt="Gardener taking care of plants"
            className="feature-image"
          />

          <h3>People</h3>

          <p>
            Manage people who are taking care of plants.
          </p>
        </div>

        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&auto=format&fit=crop&q=80"
            alt="Natural green plants"
            className="feature-image"
          />

          <h3>My Plants</h3>

          <p>
            Add and manage your plants in one place.
          </p>
        </div>

        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&auto=format&fit=crop&q=80"
            alt="Close-up of green plant leaves"
            className="feature-image"
          />

          <h3>Plant Check</h3>

          <p>
            Describe your plant symptoms and get AI-based
            health suggestions.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;