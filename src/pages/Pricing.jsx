function Pricing() {
  return (
    <section className="pricing">
      <h2>Pricing</h2>
      <div className="pricing-cards">

        <div className="card starter">
          <h3>Starter - 200 000 XAF</h3>
          <p>Perfect for solo projects or small businesses. Includes:</p>
          <ul>
            <li>1 Landing Page</li>
            <li>Responsive Design (Desktop + Mobile)</li>
            <li>CSS / React Integration</li>
            <li>Deployment & Online Launch</li>
          </ul>
        </div>

        <div className="card professional">
          <h3>Professional - 350 000 XAF</h3>
          <p>Ideal for growing businesses. Includes:</p>
          <ul>
            <li>Multi-page website (2-4 pages)</li>
            <li>Custom design & branding</li>
            <li>Advanced CSS/React features</li>
            <li>SEO basics + deployment</li>
          </ul>
        </div>

        <div className="card premium">
          <h3>Premium - 500 000+ XAF</h3>
          <p>Best for ambitious projects or web apps. Includes:</p>
          <ul>
            <li>Complex site or web application</li>
            <li>Custom features & interactive UI</li>
            <li>Ongoing support / maintenance</li>
            <li>Advanced SEO & deployment</li>
          </ul>
        </div>

      </div>

      <div className="note">
        <h4>Note:</h4>
        <p>Final pricing depends on the project scope and complexity. Contact us for a custom quote.</p>
      </div>
    </section>
  );
}

export default Pricing;
