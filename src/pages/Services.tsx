import { motion } from 'framer-motion';

const Services = () => {
  const servicesList = [
    { title: 'Wholesale Supply', desc: 'Bulk quantities for distributors and supermarkets at competitive wholesale prices.' },
    { title: 'Retail Supply', desc: 'Direct supply to small businesses, schools, and offices.' },
    { title: 'Custom Branding', desc: 'White-label manufacturing. We produce, you put your brand name on it.' },
    { title: 'Bulk Orders', desc: 'Special discounts and packaging for extremely large volumes.' },
    { title: 'Delivery Services', desc: 'Fast and reliable delivery right to your doorstep or warehouse.' },
  ];

  return (
    <div className="fade-in">
      <header className="page-header">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>Our Services</motion.h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
            Tailored solutions to meet your business and personal cleaning needs.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {servicesList.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                style={{ padding: '3rem 2rem', backgroundColor: 'var(--white)', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderBottom: '4px solid var(--primary-blue)' }}
              >
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
