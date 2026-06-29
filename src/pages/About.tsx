import { motion } from 'framer-motion';
import { Target, Eye, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="fade-in">
      <header className="page-header">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>About Precy Shine</motion.h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9 }}>
            A legacy of cleanliness, quality, and trust. Discover the story behind our brand.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our History</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '1.1rem' }}>
              Founded with a passion for hygiene and well-being, Precy Shine started as a small local manufacturer of liquid soap. Over the years, we have grown into a trusted name in the cleaning industry.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              We continuously innovate our formulas to provide powerful, safe, and eco-friendly cleaning solutions for households and businesses alike. Our state-of-the-art manufacturing facility ensures that every drop meets rigorous quality standards.
            </p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div style={{ backgroundColor: 'var(--light-gray)', padding: '4rem', borderRadius: '12px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary-blue)' }}>Certified Excellence</h3>
              <p style={{ color: 'var(--text-muted)' }}>We adhere to strict industry regulations and our products are ISO 9001 certified for quality management.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <Target size={48} color="var(--primary-blue)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Mission</h3>
              <p style={{ color: 'var(--text-muted)' }}>To provide accessible, high-quality, and effective cleaning products that promote healthier and cleaner environments.</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <Eye size={48} color="var(--primary-green)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Vision</h3>
              <p style={{ color: 'var(--text-muted)' }}>To be the leading and most trusted household name for cleaning solutions nationwide, known for innovation and sustainability.</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <Heart size={48} color="var(--accent-green)" style={{ marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Core Values</h3>
              <p style={{ color: 'var(--text-muted)' }}>Quality without compromise, customer-centricity, environmental responsibility, and integrity in every bottle we produce.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
