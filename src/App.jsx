import React, { useState } from 'react';
import './styles.css';

function App() {
  const [cart, setCart] = useState(0);

  const pizzas = [
    {
      id: 1,
      name: 'Margherita',
      description: 'Klasik domates sos, mozzarella peyniri ve fesleğen',
      price: '89.90',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
      badge: 'Popüler'
    },
    {
      id: 2,
      name: 'Pepperoni',
      description: 'Domates sos, mozzarella peyniri ve bol pepperoni',
      price: '99.90',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500',
      badge: 'En Çok Satan'
    },
    {
      id: 3,
      name: 'Karışık',
      description: 'Sucuk, salam, mantar, zeytin, biber ve mozzarella',
      price: '109.90',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500',
      badge: null
    },
    {
      id: 4,
      name: 'Vejeteryan',
      description: 'Mantar, zeytin, domates, biber, mozzarella',
      price: '94.90',
      image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=500',
      badge: 'Sağlıklı'
    },
    {
      id: 5,
      name: 'BBQ Tavuk',
      description: 'BBQ sos, ızgara tavuk, soğan, mozzarella',
      price: '104.90',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
      badge: null
    },
    {
      id: 6,
      name: 'Özel Pizza',
      description: 'Dana kavurma, mantar, salam, kaşar, mozzarella',
      price: '119.90',
      image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=500',
      badge: 'Yeni'
    }
  ];

  const handleAddToCart = () => {
    setCart(cart + 1);
  };

  return (
    <div className="pizza-app">

      <nav className="navbar">
        <div className="container navbar-content">
          <div className="logo">
            🍕 Silly's Pizza
          </div>
          <ul className="nav-links">
            <li><a href="#home">Ana Sayfa</a></li>
            <li><a href="#menu">Menü</a></li>
            <li><a href="#about">Hakkımızda</a></li>
            <li><a href="#contact">İletişim</a></li>
          </ul>
          <button className="cart-button">
            <span>🛒 Sepet</span>
            <span className="cart-badge">{cart}</span>
          </button>
        </div>
      </nav>


      <section className="hero" id="home">
        <div className="container">
          <h1>🍕 Taze, Sıcak ve Lezzetli Pizzalar</h1>
          <p>30 dakikada kapınızda! En taze malzemelerle hazırlanan pizzalarımızı deneyin.</p>
          <button className="hero-button">Hemen Sipariş Ver</button>
        </div>
      </section>


      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Mutlu Müşteri</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Çeşit Pizza</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15</div>
              <div className="stat-label">Yıllık Tecrübe</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">30dk</div>
              <div className="stat-label">Teslimat Süresi</div>
            </div>
          </div>
        </div>
      </section>


      <section className="menu-section" id="menu">
        <div className="container">
          <h2 className="section-title">Popüler Pizzalarımız</h2>
          <div className="pizza-grid">
            {pizzas.map(pizza => (
              <div key={pizza.id} className="pizza-card">
                <img 
                  src={pizza.image} 
                  alt={pizza.name} 
                  className="pizza-image"
                />
                <div className="pizza-info">
                  <div className="pizza-header">
                    <h3 className="pizza-name">{pizza.name}</h3>
                    {pizza.badge && (
                      <span className="pizza-badge">{pizza.badge}</span>
                    )}
                  </div>
                  <p className="pizza-description">{pizza.description}</p>
                  <div className="pizza-footer">
                    <span className="pizza-price">{pizza.price}₺</span>
                    <button 
                      className="add-to-cart-btn"
                      onClick={handleAddToCart}
                    >
                      Sepete Ekle
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Pizza Dünyası</h3>
              <p>
                1999'dan beri İstanbul'un en lezzetli pizzalarını 
                yapıyoruz. Taze malzeme ve kaliteli hizmet garantisi.
              </p>
            </div>
            <div className="footer-section">
              <h3>Hızlı Linkler</h3>
              <ul>
                <li><a href="#menu">Menü</a></li>
                <li><a href="#about">Hakkımızda</a></li>
                <li><a href="#contact">İletişim</a></li>
                <li><a href="#careers">Kariyer</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>İletişim</h3>
              <ul>
                <li>📞 0216 001 01 01</li>
                <li>📧 info@sillyspizzadunyasi.com</li>
                <li>📍 Çukurova, Adana</li>
                <li>🕐 09:00 - 23:00</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Selenay Pizza Dünyası. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;