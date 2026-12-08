import React, { useEffect, useMemo, useState } from 'react';

const products = [
  { id: 1, name: 'The Everyday Tote', category: 'Accessories', price: 48, color: 'Sand', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85', tag: 'Bestseller' },
  { id: 2, name: 'Cloud Knit Sweater', category: 'Clothing', price: 72, color: 'Oat', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', tag: 'New' },
  { id: 3, name: 'Studio Headphones', category: 'Technology', price: 89, color: 'Moss', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85', tag: '' },
  { id: 4, name: 'Form Ceramic Set', category: 'Home', price: 38, color: 'Chalk', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85', tag: 'Small batch' },
  { id: 5, name: 'Weekend Runner', category: 'Accessories', price: 96, color: 'Clay', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', tag: 'Bestseller' },
  { id: 6, name: 'Daily Carry Pack', category: 'Accessories', price: 64, color: 'Olive', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', tag: '' },
  { id: 7, name: 'Soft Form Chair', category: 'Home', price: 128, color: 'Walnut', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85', tag: 'Designed to last' },
  { id: 8, name: 'Clear Day Frames', category: 'Accessories', price: 54, color: 'Tortoise', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85', tag: 'New' },
];

const categories = ['All pieces', 'Clothing', 'Accessories', 'Home', 'Technology'];
const money = (value) => `$${value.toFixed(2)}`;

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'search') return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg>;
  if (name === 'bag') return <svg {...common}><path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>;
  if (name === 'heart') return <svg {...common}><path d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.8 2.2Z"/></svg>;
  if (name === 'close') return <svg {...common}><path d="m6 6 12 12M18 6 6 18"/></svg>;
  if (name === 'arrow') return <svg {...common}><path d="M4 12h15M13 5l7 7-7 7"/></svg>;
  if (name === 'plus') return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
  if (name === 'minus') return <svg {...common}><path d="M5 12h14"/></svg>;
  return null;
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All pieces');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(''), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    let result = products.filter((product) => {
      const matchesCategory = activeCategory === 'All pieces' || product.category === activeCategory;
      const matchesQuery = !normalized || `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
    if (sortBy === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [activeCategory, query, sortBy]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
  }

  function changeQuantity(id, amount) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  }

  function toggleWishlist(product) {
    const saved = wishlist.includes(product.id);
    setWishlist((current) => saved ? current.filter((id) => id !== product.id) : [...current, product.id]);
    setNotice(saved ? 'Removed from your wishlist' : 'Saved to your wishlist');
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function submitContact(event) {
    event.preventDefault();
    setContactSent(true);
    event.currentTarget.reset();
  }

  return (
    <div className="store-shell">
      <div className="announcement">Thoughtful finds for everyday living <span>•</span> Complimentary shipping over $75</div>
      <header className="site-header container-fluid">
        <button className="brand-mark" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Forma home">forma<span>.</span></button>
        <nav className="main-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo('shop')}>Shop</button>
          <button onClick={() => { setActiveCategory('Home'); scrollTo('shop'); }}>Home</button>
          <button onClick={() => { setActiveCategory('Clothing'); scrollTo('shop'); }}>Clothing</button>
          <button onClick={() => scrollTo('story')}>Our approach</button>
        </nav>
        <div className="header-actions">
          <label className="header-search" aria-label="Search products">
            <Icon name="search" size={19} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" />
          </label>
          <button className="icon-action wishlist-link" onClick={() => { setActiveCategory('All pieces'); setQuery(''); setNotice(`${wishlist.length} saved item${wishlist.length === 1 ? '' : 's'}`); }} aria-label={`Wishlist, ${wishlist.length} saved`}>
            <Icon name="heart" size={20} />{wishlist.length > 0 && <span className="action-count">{wishlist.length}</span>}
          </button>
          <button className="icon-action bag-link" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`}>
            <Icon name="bag" size={20} /><span className="bag-label">Bag</span><span className="action-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero container-fluid">
          <div className="hero-copy">
            <p className="eyebrow">A little more considered</p>
            <h1>Good things<br />for <em>every day.</em></h1>
            <p className="hero-subtitle">A thoughtful edit of useful objects, considered materials, and pieces that feel good to bring home.</p>
            <button className="dark-button" onClick={() => scrollTo('shop')}>Explore the collection <Icon name="arrow" size={17} /></button>
            <div className="hero-footnote"><span className="tiny-spark">✳</span> Made for the way you live</div>
          </div>
          <div className="hero-image-wrap">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=90" alt="Thoughtfully styled wardrobe in warm neutral tones" />
            <div className="hero-image-note"><span>FORM / 01</span><span>Objects with intention</span></div>
          </div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="value-strip container-fluid" aria-label="Store values">
          <div><span>01</span> Made to be used</div><div><span>02</span> Better materials</div><div><span>03</span> Less, but lovely</div><div className="value-aside">THE EVERYDAY EDIT — VOL. 01</div>
        </section>

        <section id="shop" className="shop-section container-fluid">
          <div className="section-heading">
            <div><p className="eyebrow">The collection</p><h2>Everyday, <em>elevated.</em></h2></div>
            <div className="shop-controls">
              <label className="sort-label" htmlFor="sort-products">Sort by</label>
              <select id="sort-products" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option>
              </select>
            </div>
          </div>
          <div className="category-row" role="tablist" aria-label="Product categories">
            {categories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'category-pill selected' : 'category-pill'} onClick={() => setActiveCategory(category)}>{category}</button>)}
            <span className="product-count">{visibleProducts.length} pieces</span>
          </div>
          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product) => <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} loading="lazy" />
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <button className={wishlist.includes(product.id) ? 'favorite-button active' : 'favorite-button'} onClick={() => toggleWishlist(product)} aria-label={wishlist.includes(product.id) ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}><Icon name="heart" size={18} /></button>
                <button className="quick-add" onClick={() => addToCart(product)}>Add to bag <Icon name="plus" size={16} /></button>
              </div>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.color} · {product.category}</p></div><span>{money(product.price)}</span></div>
            </article>)}
          </div> : <div className="empty-results"><p>No pieces found for “{query}”.</p><button onClick={() => { setQuery(''); setActiveCategory('All pieces'); }}>Clear filters</button></div>}
          <div className="collection-note"><span>✳</span><p>Good design earns its place.<br /><b>We choose pieces you’ll reach for often.</b></p><button onClick={() => scrollTo('story')}>A little about us <Icon name="arrow" size={16} /></button></div>
        </section>

        <section id="story" className="story-section container-fluid">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85" alt="Warm, considered home interior" /></div>
          <div className="story-copy"><p className="eyebrow">Our point of view</p><h2>Keep what<br />makes <em>you feel.</em></h2><p>Forma is a small collection of objects chosen for how they work, how they last, and how they make an ordinary day feel a little better.</p><button className="text-link" onClick={() => scrollTo('contact')}>Get in touch <Icon name="arrow" size={16} /></button><span className="story-mark">F.</span></div>
        </section>

        <section id="contact" className="contact-section container-fluid">
          <div className="contact-intro"><p className="eyebrow">We’re here to help</p><h2>A question?<br /><em>Say hello.</em></h2><p>For product questions, order help, or a simple hello, leave us a note.</p><a href="mailto:hello@forma.example">hello@forma.example</a></div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-row"><label>Your name<input name="name" required placeholder="Name" /></label><label>Email address<input name="email" required type="email" placeholder="you@example.com" /></label></div>
            <label>What can we help with?<select name="topic"><option>Product question</option><option>Order support</option><option>Something else</option></select></label>
            <label>Your message<textarea name="message" rows="4" required placeholder="Write your message here..." /></label>
            <button className="dark-button" type="submit">Send message <Icon name="arrow" size={17} /></button>
            {contactSent && <p className="form-success" role="status">Thanks for reaching out. Your message is ready — connect a form service to receive submissions.</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer container-fluid"><a className="brand-mark footer-brand" href="#top">forma<span>.</span></a><span>Thoughtfully chosen. Made for every day.</span><span>© 2025 Forma Studio</span><a href="#shop">Back to top ↑</a></footer>

      {notice && <div className="toast-note" role="status">{notice}</div>}
      {cartOpen && <div className="cart-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <div className="drawer-header"><div><p className="eyebrow">Your selection</p><h2>Shopping bag <span>({cartCount})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><Icon name="close" /></button></div>
          {!cart.length ? <div className="empty-cart"><div className="empty-bag-icon"><Icon name="bag" size={28} /></div><h3>Your bag is taking a breather.</h3><p>Find something you’ll love using every day.</p><button className="dark-button" onClick={() => { setCartOpen(false); scrollTo('shop'); }}>Explore the collection <Icon name="arrow" size={16} /></button></div> : <>
            <div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div className="cart-item-detail"><h3>{item.name}</h3><p>{item.color}</p><div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}><Icon name="minus" size={13} /></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`}><Icon name="plus" size={13} /></button></div></div><strong>{money(item.price * item.quantity)}</strong></div>)}</div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{money(cartSubtotal)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="dark-button checkout-button" onClick={() => setNotice('Checkout demo — no payment is connected.')}>Continue to checkout <Icon name="arrow" size={16} /></button><button className="continue-shopping" onClick={() => { setCartOpen(false); scrollTo('shop'); }}>Continue shopping</button></div>
          </>}
        </aside>
      </div>}
    </div>
  );
}

export default App;
