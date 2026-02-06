// ============================================
// PRODUCT DATA - Extracted from PDF Catalog
// Images extracted from PDF + folders 1-8
// ============================================

const PRODUCTS = [
  {
    id: 1,
    name: "Traditional Blue Ceramic Sink",
    category: "Normal Ceramic Sinks",
    categorySlug: "normal",
    description: "Handcrafted Moroccan ceramic sink in a classic round shape, featuring intricate geometric patterns. Perfect for adding a touch of traditional elegance to any bathroom or powder room. The sink's vibrant design complements a variety of interior styles, offering both functionality and timeless beauty.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "20 cm / 8 inch", price: 120 },
      { dimension: "25 cm / 10 inch", price: 200 },
      { dimension: "30 cm / 12 inch", price: 300 },
      { dimension: "35 cm / 14 inch", price: 400 },
      { dimension: "40 cm / 16 inch", price: 560 },
      { dimension: "45 cm / 18 inch", price: 720 },
      { dimension: "50 cm / 20 inch", price: 820 }
    ],
    // Assigned first batch of PDF images + Original folder 1
    images: [
      "images/pdf_extracted_0.jpg",
      "images/pdf_extracted_1.jpg",
      "images/pdf_extracted_2.jpg",
      "images/1/WhatsApp Image 2026-02-04 at 12.10.09 (1).jpeg",
      "images/1/WhatsApp Image 2026-02-04 at 12.10.09.jpeg",
      "images/1/WhatsApp Image 2026-02-04 at 12.10.10.jpeg",
      "images/pdf_extracted_3.jpg"
    ],
    featured: true
  },
  {
    id: 2,
    name: "Checkered Ceramic Sink",
    category: "Normal Ceramic Sinks",
    categorySlug: "normal",
    description: "Handcrafted Moroccan ceramic sink in a classic round shape, featuring intricate geometric patterns. Perfect for adding a touch of traditional elegance to any bathroom or powder room. The sink's vibrant design complements a variety of interior styles, offering both functionality and timeless beauty.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "20 cm / 8 inch", price: 120 },
      { dimension: "25 cm / 10 inch", price: 200 },
      { dimension: "30 cm / 12 inch", price: 300 },
      { dimension: "35 cm / 14 inch", price: 400 },
      { dimension: "40 cm / 16 inch", price: 560 },
      { dimension: "45 cm / 18 inch", price: 720 },
      { dimension: "50 cm / 20 inch", price: 820 }
    ],
    // Assigned second batch of PDF images + Original folder 2
    images: [
      "images/pdf_extracted_4.jpg",
      "images/pdf_extracted_5.jpg",
      "images/pdf_extracted_6.jpg",
      "images/2/WhatsApp Image 2026-02-04 at 12.10.15 (3).jpeg",
      "images/2/WhatsApp Image 2026-02-04 at 12.10.15.jpeg",
      "images/2/WhatsApp Image 2026-02-04 at 12.10.16 (1).jpeg",
      "images/2/WhatsApp Image 2026-02-04 at 12.10.16 (2).jpeg"
    ],
    featured: true
  },
  {
    id: 3,
    name: "Modern Minimalist Ceramic Sink",
    category: "Modern Ceramic Sinks",
    categorySlug: "modern",
    description: "Minimalist modern ceramic sink with a sleek round design. The understated elegance of this basin pairs perfectly with contemporary fixtures, offering a clean and sophisticated look to any bathroom space. Its simple yet refined aesthetic makes it a versatile choice for modern interiors.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "20 cm / 8 inch", price: 130 },
      { dimension: "25 cm / 10 inch", price: 240 },
      { dimension: "30 cm / 12 inch", price: 420 },
      { dimension: "35 cm / 14 inch", price: 540 },
      { dimension: "40 cm / 16 inch", price: 700 }
    ],
    // Assigned third batch + Folder 3
    images: [
      "images/pdf_extracted_7.jpg",
      "images/pdf_extracted_8.jpg",
      "images/pdf_extracted_9.jpg",
      "images/3/WhatsApp Image 2026-02-04 at 12.10.17 (2).jpeg",
      "images/3/WhatsApp Image 2026-02-04 at 12.10.17 (3).jpeg",
      "images/3/WhatsApp Image 2026-02-04 at 12.10.18 (1).jpeg"
    ],
    featured: true
  },
  {
    id: 4,
    name: "Gold Rim Ceramic Sink",
    category: "Gold Ceramic Sinks",
    categorySlug: "gold",
    description: "Elegant handcrafted ceramic sink featuring a striking pattern, accented with a luxurious gold rim. The intricate geometric design adds a refined touch, while the gold detailing enhances its opulence. This versatile basin blends traditional craftsmanship with modern aesthetics, making it a perfect centerpiece for any bathroom decor.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "20 cm / 8 inch", price: 150 },
      { dimension: "25 cm / 10 inch", price: 260 },
      { dimension: "30 cm / 12 inch", price: 480 },
      { dimension: "35 cm / 14 inch", price: 620 },
      { dimension: "40 cm / 16 inch", price: 800 },
      { dimension: "45 cm / 18 inch", price: 980 },
      { dimension: "50 cm / 20 inch", price: 1100 }
    ],
    // Assigned fourth batch + Folder 4 (Gold)
    images: [
      "images/pdf_extracted_10.jpg",
      "images/pdf_extracted_11.jpg",
      "images/pdf_extracted_12.jpg",
      "images/pdf_extracted_13.jpg",
      "images/4/WhatsApp Image 2026-02-04 at 12.10.20.jpeg",
      "images/4/WhatsApp Image 2026-02-04 at 12.10.21.jpeg",
      "images/4/WhatsApp Image 2026-02-04 at 12.10.22 (1).jpeg"
    ],
    featured: true
  },
  {
    id: 5,
    name: "Brass Rim Ceramic Sink",
    category: "Brass Ceramic Sinks",
    categorySlug: "brass",
    description: "Stunning ceramic sink adorned with a delicate brass rim, combining contemporary elegance with artisanal craftsmanship. The bold geometric pattern contrasts beautifully with the warm brass edge, making this sink a standout piece for any bathroom. Its timeless design and refined detailing offer a perfect balance of luxury and sophistication.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "20 cm / 8 inch", price: 130 },
      { dimension: "25 cm / 10 inch", price: 240 },
      { dimension: "30 cm / 12 inch", price: 400 },
      { dimension: "35 cm / 14 inch", price: 540 },
      { dimension: "40 cm / 16 inch", price: 640 },
      { dimension: "45 cm / 18 inch", price: 800 },
      { dimension: "50 cm / 20 inch", price: 1000 }
    ],
    // Assigned fifth batch + Folder 5
    images: [
      "images/pdf_extracted_14.jpg",
      "images/pdf_extracted_15.jpg",
      "images/pdf_extracted_16.jpg",
      "images/5/WhatsApp Image 2026-02-04 at 12.10.27.jpeg",
      "images/5/WhatsApp Image 2026-02-04 at 12.10.28 (1).jpeg"
    ],
    featured: true
  },
  {
    id: 6,
    name: "Artisan Brass Ceramic Sink",
    category: "Brass Ceramic Sinks",
    categorySlug: "brass",
    description: "Stunning ceramic sink adorned with a delicate brass rim, combining contemporary elegance with artisanal craftsmanship. The bold geometric pattern contrasts beautifully with the warm brass edge, making this sink a standout piece for any bathroom. Its timeless design and refined detailing offer a perfect balance of luxury and sophistication.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "20 cm / 8 inch", price: 130 },
      { dimension: "25 cm / 10 inch", price: 240 },
      { dimension: "30 cm / 12 inch", price: 400 },
      { dimension: "35 cm / 14 inch", price: 540 },
      { dimension: "40 cm / 16 inch", price: 640 },
      { dimension: "45 cm / 18 inch", price: 800 },
      { dimension: "50 cm / 20 inch", price: 1000 }
    ],
    // Assigned sixth batch + Folder 6
    images: [
      "images/pdf_extracted_17.jpg",
      "images/pdf_extracted_18.jpg",
      "images/pdf_extracted_19.jpg",
      "images/6/WhatsApp Image 2026-02-04 at 12.10.38.jpeg",
      "images/6/WhatsApp Image 2026-02-04 at 12.10.40.jpeg"
    ],
    featured: false
  },
  {
    id: 7,
    name: "Handmade Oval Ceramic Sink",
    category: "Oval Ceramic Sinks",
    categorySlug: "oval",
    description: "Handmade oval ceramic sink, skillfully crafted to offer both elegance and functionality. The smooth, curved design provides a unique shape that enhances any bathroom aesthetic. Perfectly blending traditional techniques with a modern touch, this sink adds a sophisticated, artisanal charm to your space.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "31 cm x 21 cm", price: 300 },
      { dimension: "34 cm x 24 cm", price: 500 },
      { dimension: "38 cm x 29 cm", price: 760 },
      { dimension: "43 cm x 29 cm", price: 940 }
    ],
    // Assigned seventh batch + Folder 7
    images: [
      "images/pdf_extracted_20.jpg",
      "images/pdf_extracted_21.jpg",
      "images/pdf_extracted_22.jpg",
      "images/pdf_extracted_23.jpg",
      "images/7/WhatsApp Image 2026-02-04 at 12.10.47 (2).jpeg"
    ],
    featured: true
  },
  {
    id: 8,
    name: "Premium Oval Ceramic Sink",
    category: "Oval Ceramic Sinks",
    categorySlug: "oval",
    description: "Handmade oval ceramic sink, skillfully crafted to offer both elegance and functionality. The smooth, curved design provides a unique shape that enhances any bathroom aesthetic. Perfectly blending traditional techniques with a modern touch, this sink adds a sophisticated, artisanal charm to your space.",
    tagline: "From contemporary designs to classic styles",
    sizes: [
      { dimension: "31 cm x 21 cm", price: 300 },
      { dimension: "34 cm x 24 cm", price: 500 },
      { dimension: "38 cm x 29 cm", price: 760 },
      { dimension: "43 cm x 29 cm", price: 940 }
    ],
    // Assigned last batch + Folder 8
    images: [
      "images/pdf_extracted_26.jpg",
      "images/pdf_extracted_27.jpg",
      "images/pdf_extracted_29.jpg",
      "images/8/WhatsApp Image 2026-02-04 at 12.10.50 (1).jpeg"
    ],
    featured: false
  }
];

// Categories with their metadata (Using high-quality PDF images)
const CATEGORIES = [
  {
    id: 1,
    name: "Normal Ceramic Sinks",
    slug: "normal",
    description: "Traditional Moroccan ceramic sinks with intricate geometric patterns",
    image: "images/pdf_extracted_0.jpg" 
  },
  {
    id: 2,
    name: "Modern Ceramic Sinks",
    slug: "modern",
    description: "Minimalist contemporary designs for modern bathrooms",
    image: "images/pdf_extracted_7.jpg"
  },
  {
    id: 3,
    name: "Gold Ceramic Sinks",
    slug: "gold",
    description: "Luxurious sinks with elegant gold rim detailing",
    image: "images/pdf_extracted_10.jpg"
  },
  {
    id: 4,
    name: "Brass Ceramic Sinks",
    slug: "brass",
    description: "Artisanal sinks with warm brass rim accents",
    image: "images/pdf_extracted_14.jpg"
  },
  {
    id: 5,
    name: "Oval Ceramic Sinks",
    slug: "oval",
    description: "Handmade oval-shaped ceramic sinks",
    image: "images/pdf_extracted_20.jpg"
  }
];

// Company information
const COMPANY_INFO = {
  name: "ATLAS CERAMICS",
  tagline: "Transform Your Home with our exquisite range of handcrafted furniture",
  website: "www.atlasceramics.com",
  phone: "+212 600-000000",
  address: "Fes, Morocco"
};
