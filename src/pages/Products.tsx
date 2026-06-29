import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const products = [
  { name: 'Multi-Purpose Liquid Soap (Green)', category: 'Household', sizes: ['2L', '3L', '5L'], description: 'Versatile cleaner for all types of surfaces. Perfect for everyday use.', image: '/product_1.jpg' },
  { name: 'Multi-Purpose Liquid Soap (Blue)', category: 'Household', sizes: ['2L', '3L', '5L'], description: 'Powerful formula for extended use. Cuts through tough stains with ease.', image: '/product_2.jpg' },
  { name: 'Dishwashing Liquid', category: 'Kitchen', sizes: ['500ml', '1L', '5L'], description: 'Cuts through tough grease for sparkling clean dishes.', image: '/dishwashing_liquid.png' },
  { name: 'Laundry Liquid Detergent', category: 'Laundry', sizes: ['1L', '2L', '5L'], description: 'Removes stubborn stains while keeping fabrics soft.', image: '/laundry_detergent.png' },
  { name: 'Hand Wash', category: 'Personal Care', sizes: ['250ml', '500ml', '5L'], description: 'Gentle on skin with antibacterial protection.', image: '/product_2.jpg' },
  { name: 'Toilet Cleaner', category: 'Bathroom', sizes: ['750ml', '5L'], description: 'Kills 99.9% of germs and removes limescale.', image: '/product_2.jpg' },
  { name: 'Floor Cleaner', category: 'Household', sizes: ['1L', '5L'], description: 'Leaves floors shiny with a long-lasting fragrance.', image: '/product_2.jpg' }
];

const Products = () => {
  return (
    <div className="fade-in">
      <header className="page-header">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>Our Products</motion.h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
            Explore our complete range of premium cleaning solutions designed for every need.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {products.map((product, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                style={{ backgroundColor: 'var(--white)', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
              >
                <div style={{ height: '250px', backgroundColor: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {product.image ? (
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ color: 'var(--primary-blue)', fontSize: '4rem', opacity: 0.2 }}>{product.name[0]}</span>
                  )}
                </div>
                <div style={{ padding: '2rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-green)', textTransform: 'uppercase', letterSpacing: '1px' }}>{product.category}</span>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>{product.name}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', minHeight: '50px' }}>{product.description}</p>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <strong style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Available Sizes:</strong>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {product.sizes.map(size => (
                        <span key={size} style={{ padding: '0.25rem 0.75rem', backgroundColor: 'var(--light-gray)', borderRadius: '20px', fontSize: '0.85rem' }}>{size}</span>
                      ))}
                    </div>
                  </div>
                  
                  <Link to="/contact" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>Request Quote</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
