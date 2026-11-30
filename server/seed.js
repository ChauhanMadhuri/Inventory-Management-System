require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Category = require("./models/Category");
const Product = require("./models/Product");
const Supplier = require("./models/Supplier");
const Offer = require("./models/Offer");

const seedDatabase = async () => {
  try {
    console.log("Connecting to MongoDB for seeding...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    // 1. Seed Admin User
    const adminEmail = "admin@inventory.com";
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      admin = await User.create({
        name: "Admin User",
        email: adminEmail,
        password: hashedPassword,
        phone: "9876543210",
        role: "admin",
        address: "Admin HQ, City Center",
        isActive: true
      });
      console.log("Created Default Admin: admin@inventory.com / admin123");
    } else {
      console.log("Admin user already exists.");
    }

    // 2. Seed Customer User
    const customerEmail = "customer@inventory.com";
    let customer = await User.findOne({ email: customerEmail });
    if (!customer) {
      const hashedPassword = await bcrypt.hash("customer123", 10);
      customer = await User.create({
        name: "Demo Customer",
        email: customerEmail,
        password: hashedPassword,
        phone: "9876543211",
        role: "customer",
        address: "42 Shopping Street, Market Area",
        isActive: true
      });
      console.log("Created Default Customer: customer@inventory.com / customer123");
    } else {
      console.log("Customer user already exists.");
    }

    // 3. Seed Categories
    const sampleCategories = [
      {
        name: "Electronics",
        description: "Gadgets, devices, computers, and electronic accessories",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
        status: "active"
      },
      {
        name: "Fashion",
        description: "Apparel, footwear, streetwear, and style essentials",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500",
        status: "active"
      },
      {
        name: "Accessories",
        description: "Watches, bags, sunglasses, and personal lifestyle items",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        status: "active"
      },
      {
        name: "Home & Living",
        description: "Home appliances, decor, living items, and furniture",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500",
        status: "active"
      },
      {
        name: "Grocery",
        description: "Daily essentials, pantry items, and quality organic groceries",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
        status: "active"
      }
    ];

    const categoryDocs = {};
    for (const cat of sampleCategories) {
      let doc = await Category.findOne({ name: cat.name });
      if (!doc) {
        doc = await Category.create(cat);
        console.log(`Created Category: ${cat.name}`);
      }
      categoryDocs[cat.name] = doc._id;
    }

    // 4. Seed Suppliers
    const sampleSuppliers = [
      {
        name: "Tech Solutions Pvt Ltd",
        email: "tech@solutions.com",
        phone: "+91 98765 11111",
        company: "Tech Solutions Global",
        address: "Cyber City, Phase 2",
        city: "Ahmedabad",
        state: "Gujarat",
        pincode: "380015",
        status: "active"
      },
      {
        name: "Apex Fashion Traders",
        email: "contact@apexfashion.in",
        phone: "+91 98765 22222",
        company: "Apex Apparel Group",
        address: "Textile Market Road",
        city: "Surat",
        state: "Gujarat",
        pincode: "395002",
        status: "active"
      },
      {
        name: "Global Essentials Corp",
        email: "info@globalessentials.com",
        phone: "+91 98765 33333",
        company: "Global Essentials Distribution",
        address: "Ring Road Hub",
        city: "Rajkot",
        state: "Gujarat",
        pincode: "360001",
        status: "active"
      }
    ];

    for (const sup of sampleSuppliers) {
      const exists = await Supplier.findOne({ phone: sup.phone });
      if (!exists) {
        await Supplier.create(sup);
        console.log(`Created Supplier: ${sup.name}`);
      }
    }

    // 5. Seed Products
    const sampleProducts = [
      {
        name: "Wireless Noise-Canceling Headphones",
        description: "High-fidelity audio with active noise cancellation, 40-hour battery life, ergonomic memory foam earcups, and ultra-fast Bluetooth 5.3 connectivity.",
        price: 2499,
        originalPrice: 3999,
        category: categoryDocs["Electronics"],
        stock: 35,
        sku: "ELEC-WNH-001",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        status: "active",
        isFeatured: true
      },
      {
        name: "Classic Chronograph Wrist Watch",
        description: "Elegant stainless steel wrist watch with scratch-resistant sapphire crystal glass, water resistance up to 50 meters, and Japanese quartz movement.",
        price: 1999,
        originalPrice: 2999,
        category: categoryDocs["Accessories"],
        stock: 18,
        sku: "ACC-CWW-002",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
        status: "active",
        isFeatured: true
      },
      {
        name: "Pro 4K Mirrorless Digital Camera",
        description: "Professional grade 24.2 MP digital camera with 4K 60fps video recording, ultra-fast dual-pixel autofocus, and weather-sealed magnesium alloy chassis.",
        price: 12999,
        originalPrice: 15999,
        category: categoryDocs["Electronics"],
        stock: 8,
        sku: "ELEC-PMC-003",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
        status: "active",
        isFeatured: true
      },
      {
        name: "Breathable Running Sneakers",
        description: "Lightweight cushioned athletic running shoes with responsive EVA foam soles and breathable mesh upper designed for ultimate all-day comfort.",
        price: 2199,
        originalPrice: 3199,
        category: categoryDocs["Fashion"],
        stock: 4, // Low stock on purpose to test low stock alerts
        sku: "FASH-BRS-004",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        status: "active",
        isFeatured: true
      },
      {
        name: "Urban Waterproof Laptop Backpack",
        description: "Modern multi-compartment travel and work backpack with padded 15.6 inch laptop sleeve, hidden anti-theft pockets, and water-repellent ballistic nylon.",
        price: 1499,
        originalPrice: 1999,
        category: categoryDocs["Accessories"],
        stock: 22,
        sku: "ACC-UWLB-005",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        status: "active",
        isFeatured: false
      },
      {
        name: "Polarized Retro Sunglasses",
        description: "UV400 protection polarized lenses with premium lightweight polycarbonate frame and durable reinforced metal hinges for timeless everyday style.",
        price: 999,
        originalPrice: 1499,
        category: categoryDocs["Fashion"],
        stock: 2, // Low stock
        sku: "FASH-PRS-006",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
        status: "active",
        isFeatured: false
      },
      {
        name: "Smart Electric Espresso Maker",
        description: "Compact 15-bar Italian pump espresso and cappuccino coffee machine with stainless steel milk frother and automatic temperature control.",
        price: 4999,
        originalPrice: 6499,
        category: categoryDocs["Home & Living"],
        stock: 12,
        sku: "HOME-SEM-007",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800",
        status: "active",
        isFeatured: true
      },
      {
        name: "Artisan Organic Himalayan Green Tea",
        description: "Hand-picked pure loose leaf whole green tea leaves rich in natural antioxidants from high altitude Himalayan organic plantations.",
        price: 499,
        originalPrice: 699,
        category: categoryDocs["Grocery"],
        stock: 50,
        sku: "GROC-OGT-008",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800",
        status: "active",
        isFeatured: false
      }
    ];

    for (const prod of sampleProducts) {
      const exists = await Product.findOne({ sku: prod.sku });
      if (!exists) {
        await Product.create(prod);
        console.log(`Created Product: ${prod.name}`);
      }
    }

    // 6. Seed Offers
    const sampleOffers = [
      {
        title: "Electronics Mega Deal",
        description: "Get exciting discounts on selected electronic gadgets and accessories.",
        discountType: "percentage",
        discountValue: 30,
        couponCode: "ELECTRO30",
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-12-31"),
        status: "active"
      },
      {
        title: "Fashion Clearance Sale",
        description: "Enjoy 25% off on shoes, apparel, and trending accessories.",
        discountType: "percentage",
        discountValue: 25,
        couponCode: "FASHION25",
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-12-31"),
        status: "active"
      },
      {
        title: "Welcome First Order Discount",
        description: "Flat ₹200 discount for your first shopping cart checkout.",
        discountType: "fixed",
        discountValue: 200,
        couponCode: "WELCOME200",
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-12-31"),
        status: "active"
      }
    ];

    for (const off of sampleOffers) {
      const exists = await Offer.findOne({ couponCode: off.couponCode });
      if (!exists) {
        await Offer.create(off);
        console.log(`Created Offer: ${off.title} (${off.couponCode})`);
      }
    }

    console.log("==========================================");
    console.log("Database Seeding Completed Successfully!");
    console.log("Default Admin: admin@inventory.com / admin123");
    console.log("Default Customer: customer@inventory.com / customer123");
    console.log("==========================================");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedDatabase();
