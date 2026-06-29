import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <div className="fade-in">
      <header className="page-header">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>Contact Us</motion.h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
            The fastest way to reach us is directly on WhatsApp. We respond quickly!
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">

          {/* WhatsApp CTA - Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ textAlign: 'center', marginBottom: '4rem', padding: '3rem', backgroundColor: '#f0fff4', borderRadius: '16px', border: '2px solid #25D366' }}
          >
            <MessageCircle size={64} color="#25D366" style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#128C7E' }}>Chat with Us on WhatsApp</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
              Send us a message directly for product inquiries, bulk orders, pricing, or delivery information. We respond fast!
            </p>
            <a
              href="https://wa.me/677203499?text=Hello%20Precy%20Shine!%20I%20am%20interested%20in%20your%20products."
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem 2.5rem',
                backgroundColor: '#25D366',
                color: 'white',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '1.1rem',
                textDecoration: 'none',
                boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
                transition: 'all 0.3s ease'
              }}
            >
              <MessageCircle size={24} />
              Chat Now on WhatsApp
            </a>
          </motion.div>

          {/* Contact Info Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ backgroundColor: 'var(--white)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}
            >
              <MapPin size={36} color="var(--primary-blue)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Our Location</h3>
              <p style={{ color: 'var(--text-muted)' }}>Bonaberi, Douala, Cameroon</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              style={{ backgroundColor: 'var(--white)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}
            >
              <Phone size={36} color="var(--primary-blue)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Phone / WhatsApp</h3>
              <p style={{ color: 'var(--text-muted)' }}>677 20 34 99</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              style={{ backgroundColor: 'var(--white)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}
            >
              <Clock size={36} color="var(--primary-blue)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Business Hours</h3>
              <p style={{ color: 'var(--text-muted)' }}>Mon – Fri: 8:00 AM – 6:00 PM<br />Sat: 9:00 AM – 2:00 PM</p>
            </motion.div>

            {/* Facebook */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              style={{ backgroundColor: 'var(--white)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}
            >
              <div style={{ width: 36, height: 36, backgroundColor: '#1877F2', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontWeight: 900, color: 'white', fontSize: '1.2rem' }}>f</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Facebook</h3>
              <a href="https://www.facebook.com/munji.precilia" target="_blank" rel="noreferrer" style={{ color: '#1877F2', fontWeight: 600 }}>munji precilia</a>
            </motion.div>

            {/* TikTok */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{ backgroundColor: 'var(--white)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' }}
            >
              <div style={{ width: 36, height: 36, backgroundColor: '#000', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontWeight: 900, color: '#69C9D0', fontSize: '0.85rem', border: '1px solid #69C9D0' }}>TT</div>
              <h3 style={{ marginBottom: '0.5rem' }}>TikTok</h3>
              <a href="https://www.tiktok.com/@Precy" target="_blank" rel="noreferrer" style={{ color: '#000', fontWeight: 600 }}>@Precy</a>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
