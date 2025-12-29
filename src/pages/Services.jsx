import services from '../data/services';

function Services() {
  return (
    <section className='service'>
    
      <h2>Services</h2>
      {services.map((service) => (
        <div key={service.id} className="card">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Services;
