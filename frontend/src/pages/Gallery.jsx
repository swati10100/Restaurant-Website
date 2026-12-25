import { useState, useEffect } from "react";
import "./Gallery.css";

const GALLERY_ITEMS = [
  {
    id: 1,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5zF8MT5dm1Xj-rA01jjcPKyqJ8KBpzcVBovZnHvqNEJV8eNnz-lpG3ZQ6GJhesefO7Xl1x8MIBsa3yc2lvYWcrvtfbrSQdbVTNN-4nBbwDXzG9pu1ggEanMR0UPC46S1dp2Xzwgh7XrIN8=s1200",
    title: "Signature Plating",
    category: "Culinary",
    orientation: "portrait",
  },
  {
    id: 2,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6_BRXXo3iipkj12M6VyXgk9ShmnjIAQZM_UbJWqjgeaq1R9AmmBFgyPzFYacNxbgr3OvdS1uTsLibJr4iTp98FKp1Ar1dm05lih3QYxI7Aww0c3swp7_42FPjl5l1zBGL3K-FyWqOXcOyN=s1200",
    title: "Evening Ambiance",
    category: "Interior",
    orientation: "landscape",
  },
  {
    id: 3,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4lXDCFXl3WEKpnglkab52DZx1vzLDBKYgs-vp7BZq-egXAQc7zt_eCKMvBwJOcUpRSAoNQmAk73CmPhjTp64474kCTO_2nkXONqWX18PiF0BnwJ2dsKJfTQezYJxConbrZU48CZJuKQOo1=s1200",
    title: "The Dining Room",
    category: "Interior",
    orientation: "landscape",
  },
  {
    id: 4,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5vn3Sr9gh-tWEEGcXuji2N7qWW7K7z_AYsYyZdkr5CN1o5_l_Z2DRfhAK3zSyZZvGtCtY5faY6_gsm9y96R2j_Djg26qUAoRMUK_GXbTk6kGvdQEW1ZknWjrbAgg1_i5jr4p3TgNEJnEY=s1200",
    title: "Chef's Table Detail",
    category: "Culinary",
    orientation: "portrait",
  },
  {
    id: 5,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4OS-019d--nMOScZGo6AJ5HmDtJ2m_Fijle6TcB4GQinZw8xeexxCrBrhQyK375tF4rAmtu52CtE3rOGV39PsZvqeYfZ0pNz8-rS70i36lahPnvNowyRGaZ4PZMgPLivRp1OfDBjXAH3x5=s1200",
    title: "Artisanal Course",
    category: "Culinary",
    orientation: "square",
  },
  {
    id: 6,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5kkbgjiG1WNf99pq-JLiTz-kLuv569xgiJYZcZeFGWLPjZOQNsf2273iCsB3ORv5xZsLlzs-UjhzVQqDkdKbWGxVCDgX4iCAAp-5CYxTkZ_Xxpm_3LHW_IinJZ3Xy6ttvjWFAt4qHbzJkC=s1200",
    title: "Candlelit Table",
    category: "Atmosphere",
    orientation: "square",
  },
  {
    id: 7,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7M5C3mGCVjUYph8wonI9AJ1CjcXJyBuf4mc_LkOu_kL49rnVNgSiQc-9c5C9_uN9LlXoB1HQJ9cOx7-McbX9U85kbG8zoPaT1no4fU6hhvObEA8rns1hmhYpRYxAj_8IKJ9YecTth3geJa=s1200",
    title: "Curated Pour",
    category: "Atmosphere",
    orientation: "square",
  },
  {
    id: 8,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6SIRMRr5JMktaAAwMfbY-E1M-j6KbjYlOzcbw_obRuI_8YhDKrNvX6Hilmyj-xkXFzIyfiG-Q9qgsJ2K5YyEliHhdWxYjKH4JY4SfXTOHm5Ks9UugIXv-n9qX9c-z-vNnJ_DUDSb33tAtf=s1200",
    title: "Atelier Moments",
    category: "Interior",
    orientation: "portrait",
  },
  {
    id: 9,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4irjI_571Tmqe2lKaFRun0QGwgNHDw8Wv_b6m2PIw60VqoctnwODixMP_i_b56AXqruh6m3v_J3bseEb0YJ110Jm-2cEmCVrEHJlLos7hxhTVShvKFBkHrFvOMfMgHtDqk7WtqXO94Lx6O=s1200",
    title: "Golden Hour Glow",
    category: "Atmosphere",
    orientation: "portrait",
  },
  {
    id: 10,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6mkcN1pWgYCtvUk9rtZdFDgIBiLvamg2DC4Adn7-rb1FcIDyIKxY7MOanKM2Ye-HlTEWnpejDn8qFG6beULGYKGeSW4QuSnAKUBPp4wnkkw4ZEQJ6PB_J1pIL4vIzMx9RblFWOjLYM1AMi=s1200",
    title: "Seasonal Craft",
    category: "Culinary",
    orientation: "portrait",
  },
  {
    id: 11,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb49Pq_TgYM-K6knJ6e3CfrzGeDFYBJ7jQyuR_jwtUC1UXtQ4cshacehfEPlQmABqwqzDchNUTqt9tKZZzm0IdHqf-zGWPXZHBLvrvf5m2BGerimC4ZlvvojqXiBxP9sjXdpvs35IwiCmTEm=s1200",
    title: "Intimate Corner",
    category: "Interior",
    orientation: "portrait",
  },
  {
    id: 12,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6e-mP2n4NvcMTSU7g1Hjuxj0fB33zWr1DFLwcdhCML9x89h5Jb3g94B9Zl2sHylVe6l1seVkdZcXKbJ9XZBtg6uEHySWF0uYkPNu022dhlG4JLuUWtEjwf7lEQ9-eYSR6iNuBKKsptGmlW=s1200",
    title: "Late Evening Service",
    category: "Atmosphere",
    orientation: "square",
  },
  {
    id: 13,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6MO6NFqoR70GchojTVxx6xAghZoL20xNDSGEassQFmtAGDDa_Pp9WEFP7pQBPWk7XSYbYmk6FtRvBhvOBEkHyg40MnkQtZZNSmr8-8GwJTIz23ixL5JSOSWWnSHN8RkI9mgEiG-ie3ANw=s1200",
    title: "Warm Hospitality",
    category: "Interior",
    orientation: "landscape",
  },
  {
    id: 14,
    src: "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7A7UhzxeUychkHr3MH-eIV5jws2vDr94oFCt7ERStrYyG5BYkZiSO7hKBWXfWBMxebtoHnnzRLem03ImAG_l4QFUNK7Kk7GbTTJY1fsHTt1p6URM_qA1XrqLm-Avnasytp99z6kljTylLG=s1200",
    title: "The Main Salon",
    category: "Interior",
    orientation: "landscape",
  },
];

const CATEGORIES = ["All", "Culinary", "Interior", "Atmosphere"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSelectedIndex(null);
  };

  return (
    <main className="romano-gallery-page">
      <section className="gallery-hero">
        <p className="gallery-eyebrow">ROMANO &bull; ATELIER & TABLE</p>
        <h1 className="gallery-title">The Gallery</h1>
        <p className="gallery-subtitle">
          A curated visual journey through our dining room, seasonal creations,
          and evening atmosphere.
        </p>

        <div className="gallery-filters" role="tablist" aria-label="Gallery categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`gallery-filter-btn ${
                activeCategory === cat ? "active" : ""
              }`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="gallery-grid-section">
        <div className="gallery-masonry">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-card ${item.orientation}`}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="gallery-card-overlay">
                <span className="gallery-card-category">{item.category}</span>
                <span className="gallery-card-title">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
          >
            &times;
          </button>

          <button
            className="lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
              );
            }}
            aria-label="Previous image"
          >
            &#8249;
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedItem.src}
              alt={selectedItem.title}
              referrerPolicy="no-referrer"
            />
            <div className="lightbox-caption">
              <span className="lightbox-category">{selectedItem.category}</span>
              <h3 className="lightbox-title">{selectedItem.title}</h3>
              <span className="lightbox-counter">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>

          <button
            className="lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
            }}
            aria-label="Next image"
          >
            &#8250;
          </button>
        </div>
      )}
    </main>
  );
}