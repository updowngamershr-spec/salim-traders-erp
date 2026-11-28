# 🌾 Salim Traders ERP - Rice & Wheat Commodity Management System

A modern, high-speed ERP and Point-of-Sale (POS) application tailored specifically for Grain, Rice, and Wheat wholesalers and retailers.

![Salim Traders ERP](https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80)

## 🚀 Key Features

- **Dual-Unit Inventory (Bags + Loose Kg):** Track sealed warehouse bags (25kg, 50kg) and counter retail stock in Kg simultaneously.
- **1-Click "Unpack Bag" (बोरी खोलो):** Automatically transfers sealed bags into loose counter stock.
- **Digital Weighing Scale Integration:** Live electronic scale simulator with quick presets (1kg, 2kg, 5kg, 10kg, 25kg, 50kg).
- **Automatic Dual-Rate Pricing:** Auto-applies wholesale pricing for full bags and retail pricing for loose kilograms.
- **Customer Credit Ledger (Khata):** Full passbook transaction ledger for hotels, caterers, and regular clients.
- **WhatsApp Invoices & Payment Reminders:** 1-click formatted invoice sharing and polite payment follow-ups via WhatsApp.
- **Moisture & Spillage Loss Management:** Record natural grain shrinkage and drying adjustments without messing up accounting books.
- **Mandi Purchase Inward:** Record fresh truck consignments from mandi agents and rice mills.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** Vanilla HTML5, Tailwind CSS, Plus Jakarta Sans, FontAwesome
- **Data Persistence:** JSON atomic datastore (Zero configuration required)

---

## 📦 Local Installation

```bash
# Clone the repository
git clone https://github.com/Arsh-codes14/salim-traders-erp.git
cd salim-traders-erp

# Install dependencies
npm install

# Start local server
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deploy to Render (render.com)

1. Push this repository to your GitHub account (`Arsh-codes14/salim-traders-erp`).
2. Go to [Render.com Dashboard](https://dashboard.render.com).
3. Click **New +** > **Web Service**.
4. Connect your GitHub repository `salim-traders-erp`.
5. Configure the service:
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`
6. Click **Deploy Web Service**. Render will assign a live public URL (e.g. `https://salim-traders-erp.onrender.com`).
