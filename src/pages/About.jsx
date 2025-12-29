function About() {
  return (
    <section className="about">
      <h2>About Novyrox</h2>

      <div className="about-section story">
        <img src="https://i.pinimg.com/736x/5f/a6/8a/5fa68ab872488172eaadbe0b423a6bf9.jpg" alt="Our Story" />
        <div className="about-text">
          <h3>Our Story</h3>
          <p>
            Founded in 2025, Novyrox has quickly established itself as a leading
            digital agency. Our team of passionate designers and developers is
            dedicated to creating stunning websites that not only look great but
            also perform flawlessly.
          </p>
        </div>
      </div>

      <div className="about-section mission">
        <div className="about-text">
          <h3>Mission & Vision</h3>
          <p>
            Novyrox is a digital agency focused on clean design and modern tech. We
            specialize in building frontend websites with seamless API integration
            to help brands thrive online.
          </p>
        </div>
        <img src="https://i.pinimg.com/736x/19/8e/a0/198ea0fee557bb5e858b3ef19d3416d0.jpg" alt="Mission & Vision" />
      </div>

      <div className="about-section values">
        <img src="https://i.pinimg.com/736x/a7/30/fb/a730fb668ec6cd4c6e9a2f434322fa8b.jpg" alt="Values" />
        <div className="about-text">
          <h3>Values</h3>
          <p>
            Our core values are innovation, integrity, and customer-centricity. We
            believe in pushing the boundaries of design and technology to deliver
            exceptional results for our clients.
          </p>
        </div>
      </div>

      <div className="about-section tech-stack">
        <div className="about-text">
          <h3>Tech-Stack</h3>
          <p>
            We leverage the latest technologies including React, CSS, and various
            APIs to build dynamic and responsive web applications that meet the
            unique needs of our clients.
          </p>
        </div>
        <img src="https://i.pinimg.com/736x/7d/f4/cc/7df4cc43e97219f656e2f9df83aa1729.jpg" alt="Tech Stack" />
      </div>
    </section>
  );
}


export default About;