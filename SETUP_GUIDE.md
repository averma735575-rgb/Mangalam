# Mangalam - Setup & Deployment Guide

## Project Setup Complete ✓

The complete Mangalam fashion e-commerce frontend has been created with:
- ✅ Full React + Vite project structure
- ✅ 40+ React components
- ✅ 13 main pages with routing
- ✅ Shopping cart & wishlist with LocalStorage
- ✅ Product filtering & sorting
- ✅ 30+ sample products
- ✅ Responsive design (mobile-first)
- ✅ Tailwind CSS styling

---

## 🎯 Next Steps to Get Running

### 1. Install Dependencies
```bash
cd "c:\Users\averm\OneDrive\Desktop\Mangalam"
npm install
```

### 2. Add Logo Asset

You provided a beautiful Mangalam logo! Save it here:
- **Path:** `public/images/logo/mangalam-logo.png`

The logo has a shopping bag + lotus design in green and gold colors.

Then update `src/config/siteConfig.js`:
```javascript
export const siteConfig = {
  // ... other config
  logo: "/images/logo/mangalam-logo.png",
  // ...
};
```

### 3. Update Business Information

Edit `src/config/siteConfig.js` and fill in your details:
```javascript
export const siteConfig = {
  name: "Mangalam",
  owner: "Your Name",
  email: "your@email.com",
  phone: "+91-XXXXXXXXXX",
  whatsapp: "+91-XXXXXXXXXX",
  address: "Your Shop Address",
  pincode: "110001",
  instagram: "https://instagram.com/your-handle",
  openingTime: "10:00 AM",
  closingTime: "9:00 PM",
};
```

### 4. Start Development Server
```bash
npm run dev
```

The app will run at: **http://localhost:5173**

---

## 📁 Project Structure

```
Mangalam/
├── public/                    # Static assets
│   └── images/
│       ├── logo/             # Put logo.png here
│       ├── banners/          # Banner images
│       └── categories/       # Category images
├── src/
│   ├── components/           # Reusable components
│   ├── pages/               # Page components
│   ├── data/                # Product & config data
│   ├── config/              # Centralized config
│   ├── context/             # State management
│   ├── routes/              # Routing setup
│   ├── styles/              # Global CSS
│   └── App.jsx              # Main app
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind setup
├── package.json             # Dependencies
└── README.md                # Full documentation
```

---

## 🚀 Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 🎨 Key Features Available

### Shopping Experience
- Browse by categories (Men, Women, Kids)
- Advanced filtering (price, size, color, fabric)
- Multiple sorting options
- Product search
- Quick view & detailed product pages
- Product images with zoom

### Shopping Cart
- Add/remove products
- Update quantities
- Apply coupon codes (SAVE10, SAVE20)
- Shipping calculation
- Persistent with LocalStorage

### Wishlist
- Add/remove products
- Save for later
- Move to cart
- Persistent with LocalStorage

### Checkout
- Delivery address form
- Payment method selection (Demo)
- Order summary
- Demo order confirmation

---

## 🎯 Customization Guide

### Add More Products
Edit `src/data/products.js`:
```javascript
{
  id: "MNG031",
  slug: "product-name",
  name: "Product Name",
  brand: "Mangalam",
  category: "men",          // men, women, kids
  subcategory: "shirts",
  originalPrice: 1499,
  sellingPrice: 999,
  sizes: ["S", "M", "L", "XL"],
  colors: ["White", "Black", "Blue"],
  fabric: "100% Cotton",
  description: "Product description",
  images: [
    "https://images.unsplash.com/...",
    "https://images.unsplash.com/..."
  ],
  stock: 20,
  isNewArrival: true,
  isBestSeller: false,
  isFeatured: true,
  washCare: "Machine wash warm..."
}
```

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: { 500: '#064E3B' },      // Green
  secondary: { 400: '#D4AF37' },    // Gold
}
```

### Update Navigation
Edit `src/config/siteConfig.js` - `categories` array

### Customize Footer
Edit `src/components/layout/Footer.jsx`

### Add New Pages
1. Create page in `src/pages/YourPage.jsx`
2. Add route in `src/routes/AppRoutes.jsx`
3. Link from navigation

---

## 🧪 Testing the Application

### Test Shopping Flow
1. Browse home page
2. Click product → view details
3. Select size/color → add to bag
4. Go to cart → update quantities
5. Apply coupon (SAVE10 or SAVE20)
6. Checkout → place demo order

### Test Features
- ✓ Filtering and sorting
- ✓ Search functionality
- ✓ Wishlist operations
- ✓ Cart persistence (refresh page)
- ✓ Responsive design (resize browser)
- ✓ Mobile menu (< 640px width)

---

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```

Creates optimized files in `dist/` folder (Ready for hosting)

### Deploy Options

**Option 1: Vercel** (Recommended for Vite)
```bash
npm i -g vercel
vercel
```

**Option 2: Netlify**
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**Option 3: GitHub Pages**
```bash
npm run build
# Push 'dist' folder to gh-pages branch
```

**Option 4: Traditional Hosting**
- Upload `dist` folder to any web host
- Point domain to hosting
- Done!

---

## 🔧 Troubleshooting

### Port 5173 Already in Use
```bash
npm run dev -- --port 3000
```

### Module Not Found Errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Fails
```bash
npm run build
# Check error messages carefully
```

### Images Not Loading
- Ensure images are in `public/images/`
- Or use full URLs from image CDNs
- Check browser console for 404 errors

---

## 📝 Important Notes

✅ **Frontend Only**
- No backend/server needed
- No database required
- No real payment processing
- Perfect for portfolio/demo

✅ **Data Persistence**
- Cart & wishlist use LocalStorage
- Data survives page refresh
- Clear browser storage to reset

✅ **Demo Features**
- Login is UI only (no password validation)
- Checkout doesn't process payments
- Orders are local only
- Contact form doesn't send emails

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

---

## ✨ Next Phase (Optional)

To make this production-ready:
1. Connect to a backend API
2. Integrate real payment gateway (Razorpay, Stripe)
3. Add user authentication
4. Set up database (MongoDB, PostgreSQL)
5. Create admin dashboard
6. Add order tracking
7. Implement review system
8. Add advanced analytics

---

## 📞 Support

If you need help:
1. Check the README.md for full documentation
2. Review component files for examples
3. Check Tailwind/React documentation
4. Test features in browser console

---

**🎉 Your Mangalam fashion store is ready!**

Happy coding! 🚀
