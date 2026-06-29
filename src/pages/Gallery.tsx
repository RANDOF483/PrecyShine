import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    { src: '/hero_bg.jpg', title: 'Our Happy Customers' },
    { src: '/product_1.jpg', title: 'Multi-Purpose Liquid Soap (Green)' },
    { src: '/product_2.jpg', title: 'Multi-Purpose Liquid Soap (Blue)' }
  ];

  return (
    <div className="fade-in">
      <header className="page-header">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>Gallery</motion.h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
            Take a look at our amazing products and satisfied customers in action.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {images.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
              >
                <div style={{ width: '100%', height: '250px', backgroundColor: 'var(--light-gray)' }}>
                   <img src={img.src} alt={img.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'var(--white)' }}>
                  <h4 style={{ margin: 0, textAlign: 'center' }}>{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
