import { Link } from 'react-router-dom';
import { ShieldCheck, Droplets, Leaf, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const features = [
    {
      icon: <Droplets size={40} color="var(--primary-blue)" />,
      title: 'Superior Cleaning Power',
      description: 'Our advanced formula ensures deep cleaning and removal of tough stains.'
    },
    {
      icon: <Leaf size={40} color="var(--primary-green)" />,
      title: 'Eco-Friendly Ingredients',
      description: 'We care about the environment. Our products are safe and biodegradable.'
    },
    {
      icon: <ShieldCheck size={40} color="var(--accent-green)" />,
      title: 'Trusted Quality',
      description: 'Certified manufacturing processes guarantee the highest quality standards.'
    }
  ];

  const testimonials = [
    { name: 'Sarah Jenkins', text: 'Precy Shine dishwashing liquid is a game changer! It cuts through grease like nothing else.', role: 'Restaurant Owner' },
    { name: 'Michael O.', text: 'We use their bulk floor cleaners for our offices. The scent is amazing and the floors shine.', role: 'Facility Manager' },
    { name: 'Linda T.', text: 'Affordable, effective, and gentle on the hands. Highly recommended.', role: 'Homemaker' }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero" style={{ 
        minHeight: '90vh', 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(rgba(10, 36, 99, 0.65), rgba(36, 123, 160, 0.65)), url(/hero_bg.jpg) center/cover no-repeat',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        padding: '4rem 1.5rem'
      }}>
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', marginBottom: '1.5rem', color: 'white', lineHeight: 1.2 }}>
              Shine Brighter. Clean Better.
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', marginBottom: '2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem' }}>
              Experience the power of premium liquid soap and cleaning products designed for your home and business. Proudly produced in Cameroon. 🇨🇲
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn btn-primary" style={{ backgroundColor: 'var(--white)', color: 'var(--primary-blue)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                Explore Products
              </Link>
              <Link to="/contact" className="btn btn-outline" style={{ borderColor: 'var(--white)', color: 'var(--white)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                Get a Quote on WhatsApp
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem' }}>Why Choose Precy Shine?</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              We bring you cleaning solutions that are powerful on dirt but gentle on you and the environment.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'var(--light-gray)', borderRadius: '8px', transition: 'all 0.3s ease' }}
              >
                <div style={{ marginBottom: '1.5rem' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Mini */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Popular Products</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>Discover our most loved cleaning solutions.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {['Dishwashing Liquid', 'Multi-Purpose Cleaner', 'Laundry Liquid Detergent', 'Hand Wash'].map((prod, idx) => (
              <div key={idx} style={{ backgroundColor: 'var(--white)', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ height: '200px', backgroundColor: 'var(--light-gray)', borderRadius: '4px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Droplets size={48} color="var(--primary-blue)" opacity={0.5} />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{prod}</h3>
                <Link to="/products" className="btn btn-outline" style={{ width: '100%' }}>View Details</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ backgroundColor: 'var(--primary-blue)', color: 'white' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: 'white' }}>What Our Customers Say</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {testimonials.map((test, idx) => (
              <div key={idx} style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '8px' }}>
                <div style={{ display: 'flex', color: '#FFD700', marginBottom: '1rem' }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: 1.8 }}>"{test.text}"</p>
                <div>
                  <h4 style={{ color: 'white', marginBottom: '0.25rem' }}>{test.name}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--primary-green)' }}>{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
