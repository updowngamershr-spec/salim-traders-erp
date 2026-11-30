const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function initData() {
  const initialData = {
    storeInfo: {
      name: "Salim Traders",
      tagline: "Wholesale & Retail Rice & Wheat Trading Co.",
      address: "Shop No. 14, New Grain Market, GT Road",
      phone: "+91 98765 43210",
      gstin: "07AAAAA0000A1Z5",
      owner: "Salim Bhai",
      upiId: "9876543210@paytm",
      upiName: "Salim Traders"
    },
    items: [
      {
        id: 1,
        name: "Basmati 1121 Steam Rice",
        varietyCode: "RICE-1121-STM",
        category: "rice",
        image: "/images/basmati_rice.jpg",
        packingKg: 50,
        bagsStock: 45,
        looseStockKg: 35,
        wholesaleRatePerBag: 4250,
        wholesaleRatePerKg: 85,
        retailRatePerKg: 95,
        costPricePerBag: 3900,
        minAlertBags: 10,
        lotDate: "2026-10-15",
        notes: "Premium extra-long grain, ideal for Biryani"
      },
      {
        id: 2,
        name: "1509 Basmati Raw Rice",
        varietyCode: "RICE-1509-RAW",
        category: "rice",
        image: "/images/basmati_rice.jpg",
        packingKg: 50,
        bagsStock: 28,
        looseStockKg: 20,
        wholesaleRatePerBag: 3500,
        wholesaleRatePerKg: 70,
        retailRatePerKg: 78,
        costPricePerBag: 3200,
        minAlertBags: 8,
        lotDate: "2026-11-01",
        notes: "Daily meal fragrant long grain"
      },
      {
        id: 3,
        name: "Golden Sella Parboiled Rice",
        varietyCode: "RICE-SELLA-GLD",
        category: "rice",
        image: "/images/golden_sella.jpg",
        packingKg: 50,
        bagsStock: 18,
        looseStockKg: 15,
        wholesaleRatePerBag: 3600,
        wholesaleRatePerKg: 72,
        retailRatePerKg: 80,
        costPricePerBag: 3300,
        minAlertBags: 10,
        lotDate: "2026-09-20",
        notes: "High demand in catering & grand events"
      },
      {
        id: 4,
        name: "Sona Masoori Rice (South Special)",
        varietyCode: "RICE-SONA-MAS",
        category: "rice",
        image: "/images/sona_masoori.jpg",
        packingKg: 25,
        bagsStock: 65,
        looseStockKg: 18,
        wholesaleRatePerBag: 1300,
        wholesaleRatePerKg: 52,
        retailRatePerKg: 58,
        costPricePerBag: 1180,
        minAlertBags: 15,
        lotDate: "2026-11-10",
        notes: "Light, aromatic, lightweight daily rice"
      },
      {
        id: 5,
        name: "Broken / Kanki Rice (Tukda)",
        varietyCode: "RICE-BRK-KANKI",
        category: "rice",
        image: "/images/broken_rice.jpg",
        packingKg: 50,
        bagsStock: 32,
        looseStockKg: 45,
        wholesaleRatePerBag: 1500,
        wholesaleRatePerKg: 30,
        retailRatePerKg: 35,
        costPricePerBag: 1350,
        minAlertBags: 8,
        lotDate: "2026-10-28",
        notes: "For Idli, Dosa batter & flour mills"
      },
      {
        id: 6,
        name: "MP Sharbati Premium Golden Wheat",
        varietyCode: "WHEAT-SHAR-MP",
        category: "wheat",
        image: "/images/golden_wheat.jpg",
        packingKg: 50,
        bagsStock: 50,
        looseStockKg: 40,
        wholesaleRatePerBag: 2150,
        wholesaleRatePerKg: 43,
        retailRatePerKg: 48,
        costPricePerBag: 1950,
        minAlertBags: 12,
        lotDate: "2026-11-05",
        notes: "Sehore golden pearl wheat, softest chapatis"
      },
      {
        id: 7,
        name: "Sihor Lokwan Quality Wheat",
        varietyCode: "WHEAT-LOK-SIHOR",
        category: "wheat",
        image: "/images/golden_wheat.jpg",
        packingKg: 50,
        bagsStock: 75,
        looseStockKg: 55,
        wholesaleRatePerBag: 1700,
        wholesaleRatePerKg: 34,
        retailRatePerKg: 38,
        costPricePerBag: 1520,
        minAlertBags: 15,
        lotDate: "2026-10-10",
        notes: "Top-selling wheat for household rotis"
      },
      {
        id: 8,
        name: "Desi 147 Whole Grain Wheat",
        varietyCode: "WHEAT-DESI-147",
        category: "wheat",
        image: "/images/golden_wheat.jpg",
        packingKg: 50,
        bagsStock: 40,
        looseStockKg: 25,
        wholesaleRatePerBag: 1800,
        wholesaleRatePerKg: 36,
        retailRatePerKg: 40,
        costPricePerBag: 1620,
        minAlertBags: 10,
        lotDate: "2026-11-12",
        notes: "High fiber traditional stone-ground wheat"
      },
      {
        id: 9,
        name: "Chakki Mill Standard Wheat",
        varietyCode: "WHEAT-CHAKKI-STD",
        category: "wheat",
        image: "/images/golden_wheat.jpg",
        packingKg: 50,
        bagsStock: 85,
        looseStockKg: 70,
        wholesaleRatePerBag: 1450,
        wholesaleRatePerKg: 29,
        retailRatePerKg: 33,
        costPricePerBag: 1320,
        minAlertBags: 20,
        lotDate: "2026-11-18",
        notes: "High volume supply for commercial flour mills & hotels"
      }
    ],
    customers: [
      {
        id: 1,
        name: "Rafiq Bhai (Al-Madina Hotel)",
        phone: "9876543210",
        address: "Railway Station Road",
        creditLimit: 50000,
        currentBalance: 18500,
        type: "Hotel"
      },
      {
        id: 2,
        name: "Rajesh Sharma (Sharma Caterers)",
        phone: "9823456789",
        address: "Civil Lines, Lane 3",
        creditLimit: 75000,
        currentBalance: 32000,
        type: "Caterer"
      },
      {
        id: 3,
        name: "Gupta Ji Kirana Store",
        phone: "9812345678",
        address: "Vegetable Market Chowk",
        creditLimit: 30000,
        currentBalance: 8400,
        type: "Retailer"
      },
      {
        id: 4,
        name: "Imran Khan (Regular House Account)",
        phone: "9898765432",
        address: "Ward No. 4, Main Gate",
        creditLimit: 5000,
        currentBalance: 1200,
        type: "Regular"
      },
      {
        id: 5,
        name: "Walk-in Counter Customer",
        phone: "-",
        address: "Store Counter",
        creditLimit: 0,
        currentBalance: 0,
        type: "Cash"
      }
    ],
    sales: [
      {
        id: 101,
        billNo: "ST-2026-101",
        date: "2026-11-28 11:30 AM",
        customerId: 1,
        customerName: "Rafiq Bhai (Al-Madina Hotel)",
        customerPhone: "9876543210",
        items: [
          {
            itemId: 1,
            name: "Basmati 1121 Steam Rice",
            sellType: "bag",
            qty: 2,
            unit: "Bag (50kg)",
            rate: 4250,
            total: 8500
          },
          {
            itemId: 9,
            name: "Chakki Mill Standard Wheat",
            sellType: "bag",
            qty: 4,
            unit: "Bag (50kg)",
            rate: 1450,
            total: 5800
          }
        ],
        subtotal: 14300,
        discount: 300,
        netTotal: 14000,
        paidAmount: 5000,
        paymentMode: "split",
        paymentDetails: "₹5,000 Cash + ₹9,000 Credit/Khata",
        dueAmount: 9000,
        notes: "Hotel bulk order delivery"
      },
      {
        id: 102,
        billNo: "ST-2026-102",
        date: "2026-11-28 02:15 PM",
        customerId: 5,
        customerName: "Walk-in Counter Customer",
        customerPhone: "-",
        items: [
          {
            itemId: 6,
            name: "MP Sharbati Premium Golden Wheat",
            sellType: "loose",
            qty: 15,
            unit: "Kg",
            rate: 48,
            total: 720
          },
          {
            itemId: 2,
            name: "1509 Basmati Raw Rice",
            sellType: "loose",
            qty: 5,
            unit: "Kg",
            rate: 78,
            total: 390
          }
        ],
        subtotal: 1110,
        discount: 10,
        netTotal: 1100,
        paidAmount: 1100,
        paymentMode: "upi",
        paymentDetails: "UPI / PhonePe",
        dueAmount: 0,
        notes: "Counter sale"
      }
    ],
    customerTransactions: [
      {
        id: 1,
        customerId: 1,
        date: "2026-11-28 11:30 AM",
        type: "sale",
        billNo: "ST-2026-101",
        description: "Invoice #ST-2026-101 Credit Due",
        debit: 9000,
        credit: 0,
        balanceAfter: 18500
      },
      {
        id: 2,
        customerId: 2,
        date: "2026-11-27 04:40 PM",
        type: "payment",
        billNo: "-",
        description: "Catering payment via Google Pay (GPay)",
        debit: 0,
        credit: 15000,
        balanceAfter: 32000
      }
    ],
    unpackLogs: [
      {
        id: 1,
        date: "2026-11-28 09:30 AM",
        itemId: 1,
        itemName: "Basmati 1121 Steam Rice",
        bagsUnpacked: 1,
        kgAdded: 50,
        notes: "Unpacked 1 bag for counter retail"
      },
      {
        id: 2,
        date: "2026-11-28 10:00 AM",
        itemId: 6,
        itemName: "MP Sharbati Premium Golden Wheat",
        bagsUnpacked: 1,
        kgAdded: 50,
        notes: "Unpacked 1 bag for loose weighing"
      }
    ],
    wastageLogs: [
      {
        id: 1,
        date: "2026-11-25 06:00 PM",
        itemId: 7,
        itemName: "Sihor Lokwan Quality Wheat",
        kgWasted: 3.5,
        reason: "Moisture evaporation & dust screening loss",
        notes: "Monthly inventory physical audit"
      }
    ]
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf8');
}

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    initData();
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// Ensure fresh data with English & images
initData();

// API Routes
app.get('/api/data', (req, res) => {
  res.json(readData());
});

app.post('/api/store-info', (req, res) => {
  const data = readData();
  data.storeInfo = { ...data.storeInfo, ...req.body };
  writeData(data);
  res.json({ success: true, storeInfo: data.storeInfo });
});

// Unpack Bag: "Open Bag"
app.post('/api/inventory/unpack', (req, res) => {
  const { itemId, bagsCount = 1, notes = "" } = req.body;
  const data = readData();
  const item = data.items.find(i => i.id === parseInt(itemId));

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  const bagsToUnpack = parseInt(bagsCount) || 1;
  if (item.bagsStock < bagsToUnpack) {
    return res.status(400).json({ error: `Only ${item.bagsStock} bags available in godown!` });
  }

  const kgToAdd = bagsToUnpack * item.packingKg;
  item.bagsStock -= bagsToUnpack;
  item.looseStockKg += kgToAdd;

  const logEntry = {
    id: Date.now(),
    date: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
    itemId: item.id,
    itemName: item.name,
    bagsUnpacked: bagsToUnpack,
    kgAdded: kgToAdd,
    notes: notes || "Opened bag for loose counter sales"
  };

  data.unpackLogs.unshift(logEntry);
  writeData(data);

  res.json({
    success: true,
    message: `Successfully unpacked ${bagsToUnpack} bag(s). Added ${kgToAdd} Kg to counter loose stock.`,
    item
  });
});

// Wastage / Moisture / Dust
app.post('/api/inventory/wastage', (req, res) => {
  const { itemId, kgWasted, reason, notes } = req.body;
  const data = readData();
  const item = data.items.find(i => i.id === parseInt(itemId));

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  const wastedKg = parseFloat(kgWasted) || 0;
  if (wastedKg <= 0) {
    return res.status(400).json({ error: "Please enter a valid weight in Kg" });
  }

  if (item.looseStockKg < wastedKg) {
    return res.status(400).json({ error: `Only ${item.looseStockKg} Kg available in loose stock!` });
  }

  item.looseStockKg -= wastedKg;

  const logEntry = {
    id: Date.now(),
    date: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
    itemId: item.id,
    itemName: item.name,
    kgWasted: wastedKg,
    reason: reason || "Moisture / Natural Weight Loss",
    notes: notes || ""
  };

  data.wastageLogs.unshift(logEntry);
  writeData(data);

  res.json({
    success: true,
    message: `Recorded ${wastedKg} Kg loss adjustment.`,
    item
  });
});

// Add / Edit Item
app.post('/api/inventory/item', (req, res) => {
  const data = readData();
  let { id, name, varietyCode, category, image, packingKg, bagsStock, looseStockKg, wholesaleRatePerBag, wholesaleRatePerKg, retailRatePerKg, minAlertBags, notes } = req.body;

  const defaultImg = category === 'rice' 
    ? "/images/basmati_rice.jpg"
    : "/images/golden_wheat.jpg";

  // Handle uploaded base64 image data if present
  if (image && image.startsWith('data:image/')) {
    try {
      const matches = image.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
      if (matches) {
        const ext = matches[1].replace('jpeg', 'jpg');
        const buffer = Buffer.from(matches[2], 'base64');
        const fileName = `product_${Date.now()}.${ext}`;
        const filePath = path.join(__dirname, 'public', 'images', fileName);
        fs.writeFileSync(filePath, buffer);
        image = `/images/${fileName}`;
      }
    } catch (e) {
      console.error('Failed to save uploaded image file:', e);
    }
  }

  const finalVarietyCode = varietyCode || (category === 'rice' ? `RICE-${Date.now().toString().slice(-4)}` : `WHEAT-${Date.now().toString().slice(-4)}`);

  if (id) {
    const idx = data.items.findIndex(i => i.id === parseInt(id));
    if (idx !== -1) {
      data.items[idx] = {
        ...data.items[idx],
        name,
        varietyCode: finalVarietyCode,
        category,
        image: image || data.items[idx].image || defaultImg,
        packingKg: parseInt(packingKg) || 50,
        bagsStock: parseInt(bagsStock) || 0,
        looseStockKg: parseFloat(looseStockKg) || 0,
        wholesaleRatePerBag: parseFloat(wholesaleRatePerBag) || 0,
        wholesaleRatePerKg: parseFloat(wholesaleRatePerKg) || 0,
        retailRatePerKg: parseFloat(retailRatePerKg) || 0,
        minAlertBags: parseInt(minAlertBags) || 10,
        notes: notes || ""
      };
      writeData(data);
      return res.json({ success: true, item: data.items[idx] });
    }
  }

  const newItem = {
    id: Date.now(),
    name,
    varietyCode: finalVarietyCode,
    category: category || "rice",
    image: image || defaultImg,
    packingKg: parseInt(packingKg) || 50,
    bagsStock: parseInt(bagsStock) || 0,
    looseStockKg: parseFloat(looseStockKg) || 0,
    wholesaleRatePerBag: parseFloat(wholesaleRatePerBag) || 0,
    wholesaleRatePerKg: parseFloat(wholesaleRatePerKg) || 0,
    retailRatePerKg: parseFloat(retailRatePerKg) || 0,
    minAlertBags: parseInt(minAlertBags) || 10,
    lotDate: new Date().toISOString().split('T')[0],
    notes: notes || ""
  };

  data.items.push(newItem);
  writeData(data);
  res.json({ success: true, item: newItem });
});

// POS Billing
app.post('/api/sales', (req, res) => {
  const data = readData();
  const { customerId, customerName, customerPhone, items, subtotal, discount, netTotal, paidAmount, paymentMode, notes } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Bill must contain at least one item" });
  }

  // Stock deduction & validation
  for (const item of items) {
    const stockItem = data.items.find(i => i.id === parseInt(item.itemId));
    if (!stockItem) {
      return res.status(400).json({ error: `Item ${item.name} not found` });
    }

    if (item.sellType === 'bag') {
      const bagsReq = parseInt(item.qty);
      if (stockItem.bagsStock < bagsReq) {
        return res.status(400).json({
          error: `Only ${stockItem.bagsStock} bags of ${stockItem.name} left in godown (Requested: ${bagsReq})`
        });
      }
      stockItem.bagsStock -= bagsReq;
    } else {
      const kgReq = parseFloat(item.qty);
      if (stockItem.looseStockKg < kgReq) {
        return res.status(400).json({
          error: `Only ${stockItem.looseStockKg} Kg loose stock left for ${stockItem.name}. Please click 'Unpack Bag' to open a new 50Kg bag first!`
        });
      }
      stockItem.looseStockKg = Math.round((stockItem.looseStockKg - kgReq) * 1000) / 1000;
    }
  }

  const billNo = "ST-" + (100 + data.sales.length + 1);
  const nowStr = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

  const finalNetTotal = parseFloat(netTotal) || 0;
  const finalPaid = parseFloat(paidAmount) || 0;
  const due = Math.max(0, finalNetTotal - finalPaid);

  let paymentDetails = "";
  if (paymentMode === 'cash') paymentDetails = "Cash";
  else if (paymentMode === 'upi') paymentDetails = "UPI / Online";
  else if (paymentMode === 'udhar') paymentDetails = "Credit / Khata";
  else paymentDetails = `₹${finalPaid.toLocaleString()} Cash/UPI + ₹${due.toLocaleString()} Credit`;

  const newSale = {
    id: Date.now(),
    billNo,
    date: nowStr,
    customerId: parseInt(customerId) || 5,
    customerName: customerName || "Walk-in Customer",
    customerPhone: customerPhone || "-",
    items,
    subtotal: parseFloat(subtotal) || finalNetTotal,
    discount: parseFloat(discount) || 0,
    netTotal: finalNetTotal,
    paidAmount: finalPaid,
    paymentMode,
    paymentDetails,
    dueAmount: due,
    notes: notes || ""
  };

  data.sales.unshift(newSale);

  if (due > 0 && customerId && parseInt(customerId) !== 5) {
    const customer = data.customers.find(c => c.id === parseInt(customerId));
    if (customer) {
      customer.currentBalance += due;
      data.customerTransactions.unshift({
        id: Date.now() + 1,
        customerId: customer.id,
        date: nowStr,
        type: "sale",
        billNo,
        description: `Invoice #${billNo} Credit Balance`,
        debit: due,
        credit: 0,
        balanceAfter: customer.currentBalance
      });
    }
  }

  writeData(data);
  res.json({ success: true, sale: newSale });
});

// Receive Customer Payment
app.post('/api/customers/payment', (req, res) => {
  const { customerId, amount, paymentMode = 'cash', notes = "" } = req.body;
  const data = readData();
  const customer = data.customers.find(c => c.id === parseInt(customerId));

  if (!customer) {
    return res.status(404).json({ error: "Customer not found" });
  }

  const amt = parseFloat(amount);
  if (!amt || amt <= 0) {
    return res.status(400).json({ error: "Please enter a valid amount" });
  }

  customer.currentBalance = Math.max(0, customer.currentBalance - amt);
  const nowStr = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

  data.customerTransactions.unshift({
    id: Date.now(),
    customerId: customer.id,
    date: nowStr,
    type: "payment",
    billNo: "-",
    description: `Payment Received (${paymentMode.toUpperCase()}) - ${notes || 'Ledger Settlement'}`,
    debit: 0,
    credit: amt,
    balanceAfter: customer.currentBalance
  });

  writeData(data);
  res.json({
    success: true,
    message: `Payment of ₹${amt.toLocaleString()} recorded. Updated Due Balance: ₹${customer.currentBalance.toLocaleString()}`,
    customer
  });
});

// Add Customer
app.post('/api/customers', (req, res) => {
  const data = readData();
  const { name, phone, address, creditLimit, type } = req.body;

  const newCust = {
    id: Date.now(),
    name,
    phone: phone || "-",
    address: address || "-",
    creditLimit: parseFloat(creditLimit) || 25000,
    currentBalance: 0,
    type: type || "Regular"
  };

  data.customers.push(newCust);
  writeData(data);
  res.json({ success: true, customer: newCust });
});

// Inward Consignment (Mandi / Mill Purchase)
app.post('/api/inventory/inward', (req, res) => {
  const { itemId, bagsInward, supplierName, vehicleNo, ratePerBag, notes } = req.body;
  const data = readData();
  const item = data.items.find(i => i.id === parseInt(itemId));

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  const bags = parseInt(bagsInward) || 0;
  if (bags <= 0) {
    return res.status(400).json({ error: "Please enter valid number of bags" });
  }

  item.bagsStock += bags;
  item.lotDate = new Date().toISOString().split('T')[0];
  if (ratePerBag) {
    item.costPricePerBag = parseFloat(ratePerBag);
  }

  writeData(data);
  res.json({
    success: true,
    message: `Successfully received ${bags} bags into godown inventory.`,
    item
  });
});

app.listen(PORT, () => {
  console.log(`Salim Traders ERP Server running at: http://localhost:${PORT}`);
});
