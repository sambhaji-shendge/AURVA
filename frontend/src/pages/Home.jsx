
function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-heading">THE ART OF FINE JEWELLERY</p>
          <h1>Elegance That<br />Lasts Forever.</h1>
          <p className="hero-description">
            Discover jewellery that tells your story.
            Beautifully crafted for every special moment.
          </p>
          <a href="/products" className="gold-button">
            EXPLORE COLLECTION →
          </a>
        </div>
      </section>

      <section className="categories section" id="collections">
        <div className="section-heading">
          <p>EXPLORE OUR WORLD</p>
          <h2>Our Collections</h2>
          <span>Find the perfect piece that reflects your elegance.</span>
        </div>

        <div className="category-grid">
          <a href="/products" className="category-card">
            <img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700" alt="Gold jewellery" />
            <div><h3>Gold Jewellery</h3><span>Explore More →</span></div>
          </a>

          <a href="/products" className="category-card">
            <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700" alt="Diamond jewellery" />
            <div><h3>Diamond Jewellery</h3><span>Explore More →</span></div>
          </a>

          <a href="/products" className="category-card">
            <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700" alt="Silver jewellery" />
            <div><h3>Silver Jewellery</h3><span>Explore More →</span></div>
          </a>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900" alt="AURVA jewellery" />
        </div>
        <div className="about-content">
          <p className="small-heading">OUR STORY</p>
          <h2>Beauty in Every Detail.</h2>
          <p>
            At AURVA, we believe jewellery is more than an accessory.
            It is an expression of love, beauty and individuality.
            Every piece celebrates your special moments.
          </p>
          <a href="/contact" className="gold-button">KNOW MORE →</a>
        </div>
      </section>
    </>
  );
}

export default Home;
