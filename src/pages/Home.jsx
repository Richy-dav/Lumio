import Project from "./Project.jsx";

function Home() {
  return (
    <section className="home">

      {/* Hero */}
      <div className="hero">
        <h1>Where innovation shines</h1>
        <p>We build modern websites and web apps for ambitious brands.</p>
        <button className="cta-btn">Get a Quote</button>
      </div>

      {/* Intro / About */}
      <div className="intro">
        <div className="intro-card">
          <img src="https://i.pinimg.com/1200x/5f/f8/ad/5ff8ad128aca4e283cdbc9030b6ae403.jpg" alt="intro" />
          <div className="intro-text">
            <h2>About Novyrox</h2>
            <p>
              Novyrox is a digital agency specialized in frontend development
              and seamless API integration. We craft high-performing and
              modern websites.
            </p>
          </div>
        </div>
      </div>

      {/* Why */}
      <div className="why">
        <h2>Why Choose Us</h2>
        <div className="why-cards">
          <div className="why-card">
            <img src="https://i.pinimg.com/736x/9a/50/0d/9a500d9f246cfb1431b1f3ea14fcbfde.jpg" alt="fast" />
            <h3>Fast & Reliable</h3>
            <p>We deliver performant websites on time, every time.</p>
          </div>
          <div className="why-card">
            <img src="https://i.pinimg.com/736x/2a/e5/54/2ae554308bb04966cb82f1300f8c43f7.jpg" alt="creative" />
            <h3>Creative Design</h3>
            <p>Modern, intuitive designs that engage your audience.</p>
          </div>
          <div className="why-card">
            <img src="https://i.pinimg.com/736x/c8/cd/90/c8cd9002a6edbf84f1e42a182eb00797.jpg" alt="support" />
            <h3>Support & Maintenance</h3>
            <p>We keep your projects running smoothly after launch.</p>
          </div>
        </div>
      </div>

      {/* Projects */}
      <Project />

      {/* Testimonials */}
      <div className="comments">
        <h2>What Our Clients Say</h2>
        <div className="testimonial">
          <p>"Novyrox transformed our online presence. Their expertise helped us reach new heights."</p>
          <h4>- Alvera Ontindo -</h4>
        </div>
        <div className="testimonial">
          <p>"Their team created a stunning website representing our brand perfectly."</p>
          <h4>- Max Donchi -</h4>
        </div>
        <div className="testimonial">
          <p>"Our web app is now faster and user-friendly thanks to Novyrox."</p>
          <h4>- Petson Jordan -</h4>
        </div>
      </div>

      {/* Call to Action */}
      <div className="cta">
        <h2>Ready to elevate your online presence?</h2>
        <button className="cta-btn">Contact Us</button>
      </div>

    </section>
  );
}

export default Home;
