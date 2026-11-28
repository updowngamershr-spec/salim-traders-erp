# 🌾 Salim Traders ERP - Dual-Unit Grain Inventory & POS System

A production-ready Enterprise Resource Planning (ERP), Point of Sale (POS), and Dual-Unit Inventory Management platform built specifically for Wholesale & Retail Grain (Rice & Wheat) Commodity Traders.

![Salim Traders Logo](/public/logo.jpg)

## 🚀 Key Business Features

1. **Dual-Unit Grain Inventory Management:**
   - Tracks warehouse stock in **Sealed Bags (Bags/कट्टे)** and retail store stock in **Loose Weight (Kg)** simultaneously.
   - **One-Click "Unpack Bag"**: Converts 1 or more warehouse bags (e.g. 50Kg) instantly into counter loose stock.
   - **Moisture & Natural Shrinkage Loss Audit**: Record weight shrinkage from evaporation or dust cleaning without messing up general ledger books.

2. **Smart POS & Billing Counter:**
   - **Electronic Weighing Scale Simulator**: Real-time scale readings with quick presets (1kg, 2kg, 5kg, 10kg, 25kg, 50kg) or live scale tare/zero.
   - **Automatic Dual Pricing**: Automatically switches between Wholesale Rate (for full bags) and Retail Rate (for loose per Kg).
   - **Flexible Payment Methods**: Cash, UPI/QR, Credit/Khata, or Split Payments.
   - **Thermal Receipt & Instant WhatsApp Invoice Sharing**.

3. **Customer Credit Ledger (Khata & Dues):**
   - Customer accounts for Hotels, Caterers, and Retailers with credit limits and running balances.
   - Double-entry ledger passbook statement.
   - One-click polite WhatsApp payment reminder generator.

4. **100% Mobile Responsive:**
   - Seamless touch layout with mobile bottom sticky cart and quick checkout.

---

## 🛠️ Tech Stack & Setup

- **Backend**: Node.js & Express.js
- **Frontend**: Responsive HTML5, Tailwind CSS, FontAwesome, Plus Jakarta Sans
- **Storage**: Persistent JSON database (`data.json`)

### Local Installation

```bash
git clone https://github.com/Arsh-codes14/salim-traders-erp.git
cd salim-traders-erp
npm install
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Deploy to Render in 1 Click

1. Create a new Web Service on [Render](https://render.com).
2. Connect your GitHub repository (`salim-traders-erp`).
3. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Click **Deploy Web Service**!
