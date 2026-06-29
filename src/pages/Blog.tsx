import { motion } from 'framer-motion';

const Blog = () => {
  const articles = [
    {
      title: 'How to Choose Quality Liquid Soap for Your Family',
      date: 'October 12, 2023',
      excerpt: 'Not all liquid soaps are created equal. Discover what ingredients to look for to ensure you are getting a safe and effective product.',
    },
    {
      title: 'Top 5 Cleaning Tips for a Sparkling Home',
      date: 'September 28, 2023',
      excerpt: 'Struggling with tough stains? Try these 5 professional cleaning hacks using our Multi-Purpose Cleaner.',
    },
    {
      title: 'The Importance of Hand Hygiene in the Workplace',
      date: 'September 10, 2023',
      excerpt: 'Maintaining good hand hygiene can drastically reduce sick days and improve overall productivity. Here is how to encourage it.',
    },
    {
      title: 'Laundry Hacks: Keep Your Whites Bright',
      date: 'August 22, 2023',
      excerpt: 'Learn the secrets to keeping your white clothes looking brand new with the right washing techniques and detergents.',
    }
  ];

  return (
    <div className="fade-in">
      <header className="page-header">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>Blog & Insights</motion.h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
            Cleaning tips, hygiene advice, and news from Precy Shine.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
            {articles.map((article, idx) => (
              <motion.article 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ backgroundColor: 'var(--white)', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
              >
                <div style={{ height: '200px', backgroundColor: 'var(--primary-blue)', opacity: 0.8 }} />
                <div style={{ padding: '2rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent-green)', fontWeight: 600 }}>{article.date}</span>
                  <h3 style={{ fontSize: '1.4rem', marginTop: '0.5rem', marginBottom: '1rem', lineHeight: 1.4 }}>{article.title}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>{article.excerpt}</p>
                  <a href="#" className="btn btn-outline" style={{ display: 'inline-block' }}>Read More</a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
