# MOORISH ART - Handcrafted Moroccan Ceramic Sinks

A premium, frontend-only webstore showcasing handcrafted Moroccan ceramic sinks from Fes, Morocco. This project features a modern, responsive design with authentic product data and images.

## 📁 Project Structure

```
webstore/
├── index.html              # Home page with hero, featured products, and categories
├── shop.html               # Product listing page with category filtering
├── product.html            # Product detail page with image gallery and pricing
├── css/
│   ├── variables.css      # Design system (colors, typography, spacing)
│   ├── reset.css          # Modern CSS reset
│   ├── components.css     # Reusable UI components
│   └── pages.css          # Page-specific styles
├── js/
│   ├── products.js        # Product data from PDF catalog
│   └── navigation.js      # Navigation and mobile menu logic
├── images/                 # Product images (folders 1-8)
│   ├── 1/                 # Normal Ceramic Sinks
│   ├── 2/                 # Normal Ceramic Sinks (checkered)
│   ├── 3/                 # Modern Ceramic Sinks
│   ├── 4/                 # Gold Ceramic Sinks
│   ├── 5/                 # Brass Ceramic Sinks
│   ├── 6/                 # Brass Ceramic Sinks (artisan)
│   ├── 7/                 # Oval Ceramic Sinks
│   └── 8/                 # Oval Ceramic Sinks (premium)
└── README.md              # This file
```

## 🎨 Features

### Design

- **Premium Moroccan-inspired aesthetic** with deep blue, warm gold, and earth tone color palette
- **Responsive design** - Mobile-first approach (works on phones, tablets, and desktops)
- **Modern typography** - Playfair Display (headings) + Inter (body text)
- **Smooth animations** - Hover effects, transitions, and micro-interactions
- **Accessible** - Semantic HTML, alt text for all images, keyboard navigation

### Pages

#### 1. Home Page (`index.html`)

- Hero section with brand messaging and call-to-action
- Featured products grid (6 handpicked products)
- Category cards with representative images
- Brand story section
- Responsive navigation and footer

#### 2. Shop Page (`shop.html`)

- Category filtering sidebar (All, Normal, Modern, Gold, Brass, Oval)
- Responsive product grid
- Product cards with image, name, category badge, and price
- Click-through to product detail page
- URL parameter support (`?category=gold`)

#### 3. Product Detail Page (`product.html`)

- Breadcrumb navigation
- Interactive image gallery with thumbnails
- Product title, category badge, and description
- Comprehensive pricing table with all available sizes
- Contact CTA for ordering

## 📦 Product Data

All product information is extracted verbatim from the PDF catalog:

- **5 Categories**: Normal, Modern, Gold, Brass, Oval Ceramic Sinks
- **8 Products** mapped to 54 product images
- **Descriptions**: Handcrafted product descriptions from PDF
- **Dimensions**: All available sizes (20cm-50cm for round, 31x21cm-43x29cm for oval)
- **Pricing**: Complete pricing data ($60-$550)

## 🚀 How to Run

### Option 1: Direct File Opening

Simply open `index.html` in a web browser:

```bash
cd /Users/redadrissielbouzaidi/Downloads/ceramic/webstore
open index.html
```

### Option 2: Local Server (Recommended)

For best results, use a local HTTP server:

```bash
cd /Users/redadrissielbouzaidi/Downloads/ceramic/webstore

# Using Python 3
python3 -m http.server 8000

# Using Node.js (if installed)
npx serve

# Using PHP (if installed)
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## 🎯 Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **Vanilla JavaScript** - No frameworks or dependencies
- **Google Fonts** - Playfair Display & Inter

## 📱 Browser Compatibility

Tested and optimized for:

- Chrome/Edge (latest)
- Safari (macOS/iOS)
- Firefox (latest)

## 📄 SEO Features

- Descriptive page titles
- Meta descriptions on all pages
- Semantic HTML structure
- Alt text for all images
- Proper heading hierarchy (H1-H3)

## 📞 Contact Information

- **Business Name**: MOORISH ART
- **Phone**: [+212 650-761310](tel:+212650761310)
- **Address**: 9 HAY AROURATE AIN NAKBI FES
- **Website**: [www.moorishart.com](http://www.moorishart.com)

## 🔍 Navigation Flow

```
Home Page (index.html)
├── Explore Collection → Shop Page
├── Category Cards → Shop Page (filtered)
└── Featured Products → Product Detail Page

Shop Page (shop.html)
├── Category Filters → Filtered Product Grid
└── Product Cards → Product Detail Page

Product Detail Page (product.html)
├── Breadcrumb → Home / Shop
└── Contact CTA → Phone Call
```

## 🎨 Color Palette

- **Primary**: #2C3E87 (Deep Moroccan Blue)
- **Accent**: #D4AF37 (Warm Gold)
- **Background**: #FAF9F6 (Soft Cream)
- **Text**: #3A2920 (Rich Brown)

## 📝 Notes

- **Frontend Only**: No backend, no database, no authentication
- **Static Data**: All product data is in `js/products.js`
- **No Checkout**: Contact-based ordering via phone
- **Image Attribution**: All 54 product images from folders 1-8
- **PDF Source**: Product descriptions and pricing from `Catalog M_260128_141226.pdf`

## 📸 Image Usage

All product images are sourced from the provided folders (1-8) and mapped as follows:

- Folders 1-2: Normal Ceramic Sinks (7 images total)
- Folder 3: Modern Ceramic Sinks (6 images)
- Folder 4: Gold Ceramic Sinks (6 images)
- Folders 5-6: Brass Ceramic Sinks (18 images)
- Folders 7-8: Oval Ceramic Sinks (13 images)

---

**Built with ❤️ for MOORISH ART**
