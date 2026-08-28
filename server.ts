import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// In-memory "database"
const dbFile = path.join(process.cwd(), 'local_db.json');

let db = {
  products: [
    { id: "1", name: "Tumbled Leather Tote Bag", price: 152300, category: "BAGS & LEATHER GOODS", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800", isNew: true },
    { id: "2", name: "Tumbled Leather Duffle", price: 253850, category: "BAGS & LEATHER GOODS", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800", isNew: true },
    { id: "3", name: "Tumbled Leather Bi-Fold Wallet", price: 28600, category: "ACCESSORIES", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800", isNew: true },
    { id: "4", name: "Tumbled Leather Passport Holder", price: 25400, category: "ACCESSORIES", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800", isNew: true },
    { id: "5", name: "Classic Cotton Tee", price: 12000, category: "TEES & POLOS", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800", isNew: false },
    { id: "6", name: "Wool Blend Sweater", price: 45000, category: "SWEATERS", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800", isNew: false },
    { id: "7", name: "Tailored Trousers", price: 32000, category: "PANTS", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800", isNew: false },
    { id: "8", name: "Canvas Sneakers", price: 22000, category: "FOOTWEAR", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800", isNew: true },
    { id: "9", name: "Heavyweight Hoodie", price: 35000, category: "SWEATSHIRTS", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800", isNew: false },
    { id: "10", name: "Oxford Button-Down", price: 24000, category: "SHIRTING", image: "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?auto=format&fit=crop&q=80&w=800", isNew: true },
    { id: "11", name: "Fleece Joggers", price: 28000, category: "SWEATPANTS", image: "https://images.unsplash.com/photo-1580906853149-f82f7601d205?auto=format&fit=crop&q=80&w=800", isNew: false },
    { id: "12", name: "Nylon Swim Shorts", price: 18000, category: "SHORTS", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800", isNew: false },
    { id: "13", name: "Quilted Jacket", price: 85000, category: "OUTERWEAR", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800", isNew: true },
    { id: "14", name: "Cotton Twill Cap", price: 15000, category: "HEADWEAR", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800", isNew: true }
  ],
  users: [] as any[],
  orders: [] as any[]
};

// Try to load DB from file
if (fs.existsSync(dbFile)) {
  try {
    const data = JSON.parse(fs.readFileSync(dbFile, 'utf8'));
    // Always use the latest seeded products from code
    db = { ...db, ...data, products: db.products };
  } catch (e) {
    console.error("Error reading DB file", e);
  }
}

function saveDb() {
  fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
}

// API Routes
app.get("/api/products", (req, res) => {
  res.json(db.products);
});

app.get("/api/products/:id", (req, res) => {
  const product = db.products.find(p => p.id === req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ error: "Product not found" });
});

app.post("/api/orders", (req, res) => {
  const { items, total, shippingAddress, email, guest } = req.body;
  const newOrder = {
    id: `ord_${Math.random().toString(36).substr(2, 9)}`,
    items,
    total,
    shippingAddress,
    email,
    guest,
    status: 'Processing',
    createdAt: new Date().toISOString()
  };
  db.orders.push(newOrder);
  saveDb();
  res.status(201).json(newOrder);
});

app.get("/api/orders/:id", (req, res) => {
  const order = db.orders.find(o => o.id === req.params.id);
  if (order) res.json(order);
  else res.status(404).json({ error: "Order not found" });
});

app.post("/api/auth/register", (req, res) => {
  const { email, password, name } = req.body;
  if (db.users.find(u => u.email === email)) {
    return res.status(400).json({ error: "User already exists" });
  }
  const newUser = { id: `usr_${Date.now()}`, email, password, name };
  db.users.push(newUser);
  saveDb();
  res.status(201).json({ id: newUser.id, email: newUser.email, name: newUser.name });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ id: user.id, email: user.email, name: user.name });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

app.get("/api/users/:id/orders", (req, res) => {
  const userOrders = db.orders.filter(o => o.email === req.query.email); // Simple lookup by email
  res.json(userOrders);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
