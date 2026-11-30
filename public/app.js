// Salim Traders ERP - Responsive Engine with Real Grain Photos & Mobile POS
let appData = {
  storeInfo: {},
  items: [],
  customers: [],
  sales: [],
  customerTransactions: [],
  unpackLogs: [],
  wastageLogs: []
};

let currentTab = 'pos';
let currentCategory = 'all';
let cart = [];
let currentPaymentMode = 'cash';
let scaleWeight = 0.00;
let selectedCustomerIdForLedger = null;
let currentReceiptSale = null;
let currentMobilePosView = 'catalog'; // 'catalog' or 'cart'

// High Quality Local Grain Visual Fallbacks (SVGs that always load with 0 network delay)
const RICE_SVG_FALLBACK = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 250' width='400' height='250'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%231e293b'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/linearGradient%3E%3ClinearGradient id='grain' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23fef08a'/%3E%3Cstop offset='100%25' stop-color='%23eab308'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23bg)'/%3E%3Ccircle cx='200' cy='125' r='75' fill='%23334155' opacity='0.4'/%3E%3Cpath d='M150 140 C170 80, 230 80, 250 140 C230 180, 170 180, 150 140 Z' fill='url(%23grain)'/%3E%3Cpath d='M180 145 C190 95, 220 95, 230 145 C220 170, 190 170, 180 145 Z' fill='%23fef9c3'/%3E%3Ctext x='200' y='215' fill='%23fde047' font-family='sans-serif' font-size='16' font-weight='bold' text-anchor='middle'%3EPREMIUM RICE%3C/text%3E%3C/svg%3E";

const WHEAT_SVG_FALLBACK = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 250' width='400' height='250'%3E%3Cdefs%3E%3ClinearGradient id='bgw' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%231e293b'/%3E%3Cstop offset='100%25' stop-color='%230f172a'/%3E%3C/linearGradient%3E%3ClinearGradient id='wgrain' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23fbbf24'/%3E%3Cstop offset='100%25' stop-color='%23b45309'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23bgw)'/%3E%3Ccircle cx='200' cy='125' r='75' fill='%23334155' opacity='0.4'/%3E%3Cpath d='M200 40 L200 200' stroke='%23f59e0b' stroke-width='4' stroke-linecap='round'/%3E%3Cellipse cx='185' cy='90' rx='14' ry='22' transform='rotate(-30 185 90)' fill='url(%23wgrain)'/%3E%3Cellipse cx='215' cy='90' rx='14' ry='22' transform='rotate(30 215 90)' fill='url(%23wgrain)'/%3E%3Cellipse cx='185' cy='130' rx='14' ry='22' transform='rotate(-30 185 130)' fill='url(%23wgrain)'/%3E%3Cellipse cx='215' cy='130' rx='14' ry='22' transform='rotate(30 215 130)' fill='url(%23wgrain)'/%3E%3Cellipse cx='200' cy='60' rx='12' ry='20' fill='url(%23wgrain)'/%3E%3Ctext x='200' y='225' fill='%23fbbf24' font-family='sans-serif' font-size='16' font-weight='bold' text-anchor='middle'%3ESHEN GOLDEN WHEAT%3C/text%3E%3C/svg%3E";

document.addEventListener('DOMContentLoaded', () => {
  fetchData();
  startClock();
});

function startClock() {
  const update = () => {
    const now = new Date();
    const str = now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    const el = document.getElementById('liveClock');
    if (el) el.innerText = str;
  };
  update();
  setInterval(update, 1000);
}

async function fetchData() {
  try {
    const res = await fetch('/api/data');
    appData = await res.json();
    renderAll();
  } catch (err) {
    console.error('Error fetching ERP data:', err);
  }
}

function renderAll() {
  updateHeaderMetrics();
  renderItemsGrid();
  renderCustomerSelect();
  renderInventoryTable();
  renderLogs();
  renderCustomerList();
  renderSalesHistory();
  renderInwardSelect();
  renderWastageSelect();
  updateMobileStickyCart();
}

// ----------------------------------------------------
// MOBILE POS TOGGLE [PRODUCTS] vs [CART]
// ----------------------------------------------------
function switchMobilePosView(view) {
  currentMobilePosView = view;
  const catalogCol = document.getElementById('posCatalogCol');
  const cartCol = document.getElementById('posCartCol');
  const btnCat = document.getElementById('mob-btn-catalog');
  const btnCart = document.getElementById('mob-btn-cart');

  if (view === 'cart') {
    catalogCol.classList.add('hidden');
    catalogCol.classList.remove('flex');
    cartCol.classList.remove('hidden');
    cartCol.classList.add('flex');

    btnCart.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-center bg-slate-900 text-white transition shadow-sm';
    btnCat.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-center text-slate-600 hover:text-slate-900 transition flex items-center justify-center gap-1.5';
  } else {
    cartCol.classList.add('hidden');
    cartCol.classList.remove('flex');
    catalogCol.classList.remove('hidden');
    catalogCol.classList.add('flex');

    btnCat.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-center bg-slate-900 text-white transition shadow-sm';
    btnCart.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-center text-slate-600 hover:text-slate-900 transition flex items-center justify-center gap-1.5';
  }
}

// ----------------------------------------------------
// TAB NAVIGATION
// ----------------------------------------------------
function switchTab(tabId) {
  currentTab = tabId;
  const tabs = ['pos', 'inventory', 'khata', 'inward', 'history'];
  tabs.forEach(t => {
    const view = document.getElementById(`view-${t}`);
    const btn = document.getElementById(`tab-${t}`);
    if (view && btn) {
      if (t === tabId) {
        view.classList.remove('hidden');
        view.classList.add('flex');
        btn.className = 'tab-btn px-4 sm:px-5 py-2 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 bg-amber-500 text-slate-950 transition-all shadow whitespace-nowrap flex-shrink-0';
      } else {
        view.classList.add('hidden');
        view.classList.remove('flex');
        btn.className = 'tab-btn px-4 sm:px-5 py-2 rounded-2xl font-semibold text-xs sm:text-sm flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800 transition-all whitespace-nowrap flex-shrink-0';
      }
    }
  });

  const mobileBar = document.getElementById('mobileStickyCartBar');
  if (mobileBar) {
    if (tabId === 'pos' && cart.length > 0 && currentMobilePosView === 'catalog') {
      mobileBar.classList.remove('hidden');
      mobileBar.classList.add('flex');
    } else {
      mobileBar.classList.add('hidden');
      mobileBar.classList.remove('flex');
    }
  }

  if (tabId === 'khata' && !selectedCustomerIdForLedger && appData.customers.length > 0) {
    selectCustomerForLedger(appData.customers[0].id);
  }
}

// ----------------------------------------------------
// HEADER SUMMARY METRICS
// ----------------------------------------------------
function updateHeaderMetrics() {
  let todayTotal = 0;
  if (appData.sales) {
    appData.sales.forEach(s => {
      todayTotal += (s.netTotal || 0);
    });
  }
  const salesStr = `₹${todayTotal.toLocaleString('en-IN')}`;
  document.getElementById('headerTodaySales').innerText = salesStr;
  const mobSales = document.getElementById('mobileHeaderSales');
  if (mobSales) mobSales.innerText = salesStr;

  let totalUdhar = 0;
  let lowStockCount = 0;
  if (appData.customers) {
    appData.customers.forEach(c => {
      totalUdhar += (c.currentBalance || 0);
    });
  }
  const udharStr = `₹${totalUdhar.toLocaleString('en-IN')}`;
  document.getElementById('headerTotalUdhar').innerText = udharStr;
  const mobUdhar = document.getElementById('mobileHeaderUdhar');
  if (mobUdhar) mobUdhar.innerText = udharStr;

  if (appData.items) {
    appData.items.forEach(i => {
      if (i.bagsStock <= i.minAlertBags) lowStockCount++;
    });
  }
  const badge = document.getElementById('lowStockBadge');
  if (lowStockCount > 0) {
    badge.classList.remove('hidden');
    badge.innerText = `${lowStockCount} Low`;
  } else {
    badge.classList.add('hidden');
  }

  const mobProdCount = document.getElementById('mobProdCount');
  if (mobProdCount) mobProdCount.innerText = appData.items.length;
}

// ----------------------------------------------------
// WEIGHING SCALE LOGIC
// ----------------------------------------------------
function setScaleWeight(kg) {
  scaleWeight = parseFloat(kg);
  updateScaleDisplay();
}

function resetScale() {
  scaleWeight = 0.00;
  updateScaleDisplay();
}

function updateScaleDisplay() {
  const el = document.getElementById('scaleDisplay');
  if (el) {
    el.innerHTML = `${scaleWeight.toFixed(3)} <span class="text-sm font-normal text-slate-400">Kg</span>`;
  }
}

// ----------------------------------------------------
// PRODUCT CATALOG WITH UNCLIPPED PHOTOS & ROUNDED CARDS
// ----------------------------------------------------
function filterCategory(cat) {
  currentCategory = cat;
  const cats = ['all', 'rice', 'wheat'];
  cats.forEach(c => {
    const btn = document.getElementById(`btn-cat-${c}`);
    if (btn) {
      if (c === cat) {
        btn.className = 'cat-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-amber-500 text-slate-950 transition whitespace-nowrap shadow-sm';
      } else {
        btn.className = 'cat-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition whitespace-nowrap';
      }
    }
  });
  renderItemsGrid();
}

function renderItemsGrid() {
  const container = document.getElementById('itemsGrid');
  if (!container) return;

  const searchTerm = (document.getElementById('itemSearchInput')?.value || '').toLowerCase();
  
  const filtered = appData.items.filter(item => {
    const matchesCat = (currentCategory === 'all' || item.category === currentCategory);
    const matchesSearch = item.name.toLowerCase().includes(searchTerm) || (item.notes && item.notes.toLowerCase().includes(searchTerm));
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center text-slate-400">
        <div class="w-14 h-14 mx-auto rounded-3xl bg-slate-100 flex items-center justify-center text-2xl mb-2 text-slate-300">
          <i class="fa-solid fa-wheat-awn-circle-exclamation"></i>
        </div>
        <p class="text-xs font-bold">No grain varieties found</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const isRice = item.category === 'rice';
    const isLow = item.bagsStock <= item.minAlertBags;
    const fallbackImage = isRice ? RICE_SVG_FALLBACK : WHEAT_SVG_FALLBACK;
    const imageUrl = item.image || fallbackImage;

    return `
      <div class="grain-card bg-white rounded-3xl border ${isLow ? 'border-amber-300 bg-amber-50/15' : 'border-slate-200/90'} shadow-sm flex flex-col justify-between overflow-hidden p-3.5">
        
        <div>
          <!-- Dedicated Photo Frame: Unclipped, beautifully rounded inside card -->
          <div class="relative w-full h-44 rounded-2xl overflow-hidden bg-slate-900 border border-slate-100 shadow-inner flex items-center justify-center">
            <img src="${imageUrl}" alt="${item.name}" class="w-full h-full object-cover transition duration-300 hover:scale-105" loading="lazy" onerror="this.onerror=null; this.src='${fallbackImage}'">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"></div>
            
            <!-- Category Badge Top-Left -->
            <div class="absolute top-2.5 left-2.5">
              <span class="text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full shadow backdrop-blur-md ${isRice ? 'bg-amber-500 text-slate-950' : 'bg-emerald-600 text-white'}">
                ${isRice ? '🌾 Rice' : '🌱 Wheat'} (${item.packingKg}Kg Bag)
              </span>
            </div>

            <!-- Low Stock Badge Top-Right -->
            ${isLow ? `
              <div class="absolute top-2.5 right-2.5">
                <span class="text-[10px] bg-rose-600 text-white font-extrabold px-2 py-0.5 rounded-full shadow">
                  ⚠️ Low Stock
                </span>
              </div>
            ` : ''}

            <!-- Variety Code Bottom-Left overlay on photo -->
            <div class="absolute bottom-2 left-2.5">
              <span class="text-[10px] text-amber-300 font-mono font-bold bg-black/50 px-2 py-0.5 rounded-lg backdrop-blur-sm">
                ${item.varietyCode || (isRice ? 'RICE-VAR' : 'WHEAT-VAR')}
              </span>
            </div>
          </div>

          <!-- Product Details: Cleanly positioned below image, never overlapping! -->
          <div class="mt-3">
            <h4 class="font-extrabold text-sm text-slate-900 leading-snug line-clamp-1" title="${item.name}">${item.name}</h4>
            <p class="text-[11px] text-slate-500 font-medium line-clamp-1 mt-0.5">${item.notes || 'Warehouse Batch: ' + item.lotDate}</p>
          </div>

          <!-- Dual-Unit Stock Tracker (Bags vs Loose) -->
          <div class="grid grid-cols-2 gap-2 my-2.5 p-2 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
            <div>
              <span class="text-slate-400 block text-[10px] font-semibold">Warehouse Sealed:</span>
              <strong class="text-slate-900 text-sm font-black">${item.bagsStock}</strong> <span class="text-[11px] text-slate-500 font-bold">Bags</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px] font-semibold">Counter Loose:</span>
              <strong class="text-emerald-700 text-sm font-black">${item.looseStockKg}</strong> <span class="text-[11px] text-slate-500 font-bold">Kg</span>
            </div>
          </div>

          <!-- Pricing Bar -->
          <div class="flex justify-between items-center text-xs py-1 border-t border-slate-100">
            <span class="text-slate-500 text-[11px]">Wholesale: <strong class="text-slate-900 font-bold">₹${item.wholesaleRatePerBag}</strong>/bag</span>
            <span class="text-slate-500 text-[11px]">Retail: <strong class="text-emerald-700 font-black text-sm">₹${item.retailRatePerKg}</strong>/kg</span>
          </div>
        </div>

        <!-- Touch-Friendly Dual POS Action Buttons -->
        <div class="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-slate-100">
          <button onclick="addToCart(${item.id}, 'bag')" class="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition">
            <i class="fa-solid fa-box text-xs"></i> Full Bag
          </button>
          <button onclick="addToCart(${item.id}, 'loose')" class="py-2.5 px-3 bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 font-bold rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition">
            <i class="fa-solid fa-weight-scale text-xs"></i> Loose (Kg)
          </button>
        </div>

      </div>
    `;
  }).join('');
}

// ----------------------------------------------------
// POS CART OPERATIONS
// ----------------------------------------------------
function addToCart(itemId, sellType) {
  const item = appData.items.find(i => i.id === itemId);
  if (!item) return;

  const existingIndex = cart.findIndex(c => c.itemId === itemId && c.sellType === sellType);

  if (sellType === 'bag') {
    if (item.bagsStock <= 0) {
      alert(`Warehouse stock for ${item.name} is currently 0 bags.`);
      return;
    }

    if (existingIndex !== -1) {
      if (cart[existingIndex].qty + 1 > item.bagsStock) {
        alert(`Only ${item.bagsStock} bags of ${item.name} available in warehouse.`);
        return;
      }
      cart[existingIndex].qty += 1;
      cart[existingIndex].total = cart[existingIndex].qty * cart[existingIndex].rate;
    } else {
      cart.push({
        itemId: item.id,
        name: item.name,
        sellType: 'bag',
        packingKg: item.packingKg,
        qty: 1,
        unit: `Bag (${item.packingKg}kg)`,
        rate: item.wholesaleRatePerBag,
        total: item.wholesaleRatePerBag
      });
    }
  } else {
    let addQty = scaleWeight > 0 ? scaleWeight : 1;

    if (item.looseStockKg <= 0) {
      const askUnpack = confirm(`Counter loose stock for ${item.name} is empty (0 Kg). Would you like to unpack a 50Kg bag now?`);
      if (askUnpack) {
        openUnpackModal(item.id);
      }
      return;
    }

    if (existingIndex !== -1) {
      cart[existingIndex].qty = Math.round((cart[existingIndex].qty + addQty) * 1000) / 1000;
      cart[existingIndex].total = Math.round(cart[existingIndex].qty * cart[existingIndex].rate * 100) / 100;
    } else {
      cart.push({
        itemId: item.id,
        name: item.name,
        sellType: 'loose',
        packingKg: item.packingKg,
        qty: addQty,
        unit: 'Kg',
        rate: item.retailRatePerKg,
        total: Math.round(addQty * item.retailRatePerKg * 100) / 100
      });
    }
  }

  renderCart();
  updateMobileStickyCart();
}

function updateCartItemQty(index, newQty) {
  const qty = parseFloat(newQty);
  if (isNaN(qty) || qty <= 0) return;
  cart[index].qty = Math.round(qty * 1000) / 1000;
  cart[index].total = Math.round(cart[index].qty * cart[index].rate * 100) / 100;
  renderCart();
  updateMobileStickyCart();
}

function updateCartItemRate(index, newRate) {
  const rate = parseFloat(newRate);
  if (isNaN(rate) || rate < 0) return;
  cart[index].rate = rate;
  cart[index].total = Math.round(cart[index].qty * rate * 100) / 100;
  renderCart();
  updateMobileStickyCart();
}

function setScaleWeightToCart(index) {
  if (scaleWeight <= 0) {
    alert("Digital scale is at 0.000 Kg! Place grain on scale or click a preset (e.g. 250 gm, 500 gm, 1 Kg) first.");
    return;
  }
  cart[index].qty = Math.round(scaleWeight * 1000) / 1000;
  cart[index].total = Math.round(cart[index].qty * cart[index].rate * 100) / 100;
  renderCart();
  updateMobileStickyCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  renderCart();
  updateMobileStickyCart();
}

function clearCart() {
  cart = [];
  renderCart();
  updateMobileStickyCart();
}

function renderCart() {
  const emptyEl = document.getElementById('cartEmptyState');
  const listEl = document.getElementById('cartItemsList');

  if (cart.length === 0) {
    emptyEl.classList.remove('hidden');
    listEl.innerHTML = '';
  } else {
    emptyEl.classList.add('hidden');
    listEl.innerHTML = cart.map((item, idx) => {
      const stockItem = appData.items.find(i => i.id === item.itemId);
      let availableStock = 0;
      let balanceAfterSale = 0;
      let unitLabel = item.sellType === 'bag' ? 'Bags' : 'Kg';

      if (stockItem) {
        if (item.sellType === 'bag') {
          availableStock = stockItem.bagsStock;
          balanceAfterSale = availableStock - item.qty;
        } else {
          availableStock = stockItem.looseStockKg;
          balanceAfterSale = Math.round((availableStock - item.qty) * 1000) / 1000;
        }
      }

      const isExceeded = balanceAfterSale < 0;

      return `
      <div class="bg-slate-50 p-2.5 rounded-2xl border ${isExceeded ? 'border-rose-300 bg-rose-50/20' : 'border-slate-200'} text-xs flex flex-col space-y-1.5 shadow-sm">
        <div class="flex justify-between items-start">
          <div>
            <div class="font-extrabold text-slate-900">${item.name}</div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${item.sellType === 'bag' ? 'bg-slate-900 text-white' : 'bg-amber-100 text-amber-900'}">
              ${item.sellType === 'bag' ? '📦 Sealed Bag' : '⚖️ Loose Weight'}
            </span>
          </div>
          <button onclick="removeCartItem(${idx})" class="text-rose-500 hover:text-rose-700 p-1">
            <i class="fa-solid fa-trash-can text-xs"></i>
          </button>
        </div>

        <div class="grid grid-cols-12 gap-1.5 items-center">
          <div class="col-span-5 flex items-center gap-1">
            <input type="number" step="${item.sellType === 'bag' ? '1' : '0.05'}" min="${item.sellType === 'bag' ? '1' : '0.05'}" value="${item.qty}" onchange="updateCartItemQty(${idx}, this.value)" class="w-16 px-1.5 py-1 border border-slate-300 rounded-xl font-bold text-center text-xs">
            <span class="text-[11px] text-slate-500 font-semibold">${item.sellType === 'bag' ? 'Bag' : 'Kg'}</span>
            ${item.sellType === 'loose' ? `
              <button onclick="setScaleWeightToCart(${idx})" title="Take weight from electronic scale" class="p-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-xl text-xs font-bold">
                <i class="fa-solid fa-scale-balanced"></i>
              </button>
            ` : ''}
          </div>

          <div class="col-span-4 flex items-center justify-end gap-1">
            <span class="text-[11px] text-slate-400 font-bold">@₹</span>
            <input type="number" value="${item.rate}" onchange="updateCartItemRate(${idx}, this.value)" class="w-16 px-1.5 py-1 border border-slate-300 rounded-xl text-right font-extrabold text-xs">
          </div>

          <div class="col-span-3 text-right font-black text-slate-900 text-sm">
            ₹${item.total.toLocaleString()}
          </div>
        </div>

        <!-- Quick Fractional Pills for Loose Items -->
        ${item.sellType === 'loose' ? `
          <div class="flex items-center gap-1 flex-wrap pt-0.5">
            <span class="text-[10px] text-slate-400 font-bold">Quick:</span>
            <button onclick="updateCartItemQty(${idx}, 0.25)" class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${item.qty === 0.25 ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'}">250g</button>
            <button onclick="updateCartItemQty(${idx}, 0.5)" class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${item.qty === 0.5 ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'}">500g</button>
            <button onclick="updateCartItemQty(${idx}, 1.0)" class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${item.qty === 1.0 ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'}">1 Kg</button>
            <button onclick="updateCartItemQty(${idx}, 2.0)" class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${item.qty === 2.0 ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'}">2 Kg</button>
            <button onclick="updateCartItemQty(${idx}, 5.0)" class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${item.qty === 5.0 ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'}">5 Kg</button>
          </div>
        ` : ''}

        <!-- Balance Quantity After Sale (Live on same page) -->
        <div class="flex items-center justify-between text-[10px] bg-white px-2 py-1 rounded-xl border border-slate-200 mt-1 shadow-inner">
          <span class="text-slate-500 font-medium">Available: <strong class="text-slate-800 font-bold">${availableStock} ${unitLabel}</strong></span>
          <span class="${balanceAfterSale >= 0 ? 'text-emerald-700 font-black' : 'text-rose-600 font-black'}">
            Balance After Sale: <strong>${balanceAfterSale} ${unitLabel} left</strong> ${isExceeded ? '⚠️' : ''}
          </span>
        </div>
      </div>
      `;
    }).join('');
  }

  calculateBillTotal();
}

function updateMobileStickyCart() {
  const bar = document.getElementById('mobileStickyCartBar');
  const countEl = document.getElementById('stickyCartItemCount');
  const totalEl = document.getElementById('stickyCartTotal');
  const mobCartCount = document.getElementById('mobCartCount');

  const totalItems = cart.reduce((sum, item) => sum + 1, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const discountInput = parseFloat(document.getElementById('billDiscount')?.value) || 0;
  const net = Math.max(0, subtotal - discountInput);

  if (mobCartCount) mobCartCount.innerText = totalItems;

  if (countEl) countEl.innerText = totalItems;
  if (totalEl) totalEl.innerText = `₹${net.toLocaleString('en-IN')}`;

  if (bar) {
    if (totalItems > 0 && currentTab === 'pos' && currentMobilePosView === 'catalog') {
      bar.classList.remove('hidden');
      bar.classList.add('flex');
    } else {
      bar.classList.add('hidden');
      bar.classList.remove('flex');
    }
  }
}

function calculateBillTotal() {
  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const discountInput = parseFloat(document.getElementById('billDiscount').value) || 0;
  const net = Math.max(0, subtotal - discountInput);

  document.getElementById('billSubtotal').innerText = `₹${subtotal.toLocaleString('en-IN')}`;
  document.getElementById('billNetTotal').innerText = `₹${net.toLocaleString('en-IN')}`;

  const paidInput = document.getElementById('billPaidAmount');
  if (currentPaymentMode === 'cash' || currentPaymentMode === 'upi') {
    paidInput.value = net;
  } else if (currentPaymentMode === 'udhar') {
    paidInput.value = 0;
  }

  calculateBillDue();
  updateMobileStickyCart();
}

function calculateBillDue() {
  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const discountInput = parseFloat(document.getElementById('billDiscount').value) || 0;
  const net = Math.max(0, subtotal - discountInput);
  const paid = parseFloat(document.getElementById('billPaidAmount').value) || 0;

  const due = Math.max(0, net - paid);
  const dueBox = document.getElementById('dueAmountBox');
  const dueTotal = document.getElementById('billDueTotal');

  if (due > 0) {
    dueBox.classList.remove('hidden');
    dueBox.classList.add('flex');
    dueTotal.innerText = `₹${due.toLocaleString('en-IN')}`;
  } else {
    dueBox.classList.add('hidden');
    dueBox.classList.remove('flex');
  }

  // Update Customer Account Post-Sale Balance in real time
  const select = document.getElementById('cartCustomerSelect');
  const custId = select ? parseInt(select.value) : null;
  const customer = custId ? appData.customers.find(c => c.id === custId) : null;
  const postSaleEl = document.getElementById('custPostSaleDueText');

  if (customer && customer.id !== 5) {
    const currentBalance = customer.currentBalance || 0;
    const postSaleBalance = currentBalance + due;
    if (postSaleEl) {
      postSaleEl.innerText = `₹${postSaleBalance.toLocaleString('en-IN')}`;
    }
  }
}

function setPaymentMode(mode) {
  currentPaymentMode = mode;
  const modes = ['cash', 'upi', 'udhar', 'split'];
  modes.forEach(m => {
    const btn = document.getElementById(`btn-pay-${m}`);
    if (btn) {
      if (m === mode) {
        btn.className = 'pay-mode-btn py-1.5 rounded-xl font-bold border border-emerald-600 bg-emerald-600 text-white text-center shadow-sm transition';
      } else {
        btn.className = 'pay-mode-btn py-1.5 rounded-xl font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-center transition';
      }
    }
  });

  const paidBox = document.getElementById('paidAmountBox');
  const paidLabel = document.getElementById('paidAmountLabel');
  const paidInput = document.getElementById('billPaidAmount');

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const discountInput = parseFloat(document.getElementById('billDiscount').value) || 0;
  const net = Math.max(0, subtotal - discountInput);

  if (mode === 'cash') {
    paidBox.classList.remove('hidden');
    paidLabel.innerText = "Cash Amount Paid:";
    paidInput.value = net;
  } else if (mode === 'upi') {
    paidBox.classList.remove('hidden');
    paidLabel.innerText = "UPI / Online Paid:";
    paidInput.value = net;
  } else if (mode === 'udhar') {
    paidBox.classList.add('hidden');
    paidInput.value = 0;
  } else if (mode === 'split') {
    paidBox.classList.remove('hidden');
    paidLabel.innerText = "Cash/UPI Received:";
    paidInput.value = Math.floor(net / 2);
  }

  calculateBillDue();
}

function renderCustomerSelect() {
  const select = document.getElementById('cartCustomerSelect');
  if (!select) return;

  select.innerHTML = appData.customers.map(c => `
    <option value="${c.id}">${c.name} ${c.currentBalance > 0 ? `(Credit: ₹${c.currentBalance.toLocaleString()})` : ''}</option>
  `).join('');

  onCustomerChange();
}

function onCustomerChange() {
  const select = document.getElementById('cartCustomerSelect');
  const custId = parseInt(select.value);
  const customer = appData.customers.find(c => c.id === custId);
  const bar = document.getElementById('customerInfoBar');

  if (customer && customer.id !== 5) {
    bar.classList.remove('hidden');
    bar.classList.add('flex');
    document.getElementById('custPhoneText').innerText = customer.phone;
    if (document.getElementById('custLimitText')) {
      document.getElementById('custLimitText').innerText = `₹${(customer.creditLimit || 0).toLocaleString('en-IN')}`;
    }
    document.getElementById('custDueText').innerText = `₹${(customer.currentBalance || 0).toLocaleString('en-IN')}`;
  } else {
    bar.classList.add('hidden');
    bar.classList.remove('flex');
  }

  calculateBillDue();
}

async function submitBill() {
  if (cart.length === 0) {
    alert("Please add at least one rice or wheat item to the invoice!");
    return;
  }

  const custSelect = document.getElementById('cartCustomerSelect');
  const customerId = parseInt(custSelect.value);
  const customer = appData.customers.find(c => c.id === customerId);

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const discount = parseFloat(document.getElementById('billDiscount').value) || 0;
  const netTotal = Math.max(0, subtotal - discount);
  const paidAmount = parseFloat(document.getElementById('billPaidAmount').value) || 0;
  const notes = document.getElementById('billNotes').value;

  const due = Math.max(0, netTotal - paidAmount);

  if (due > 0 && customerId === 5) {
    alert("Walk-in customers cannot take credit purchases. Please select or add a named customer account!");
    return;
  }

  const payload = {
    customerId,
    customerName: customer ? customer.name : "Walk-in Customer",
    customerPhone: customer ? customer.phone : "-",
    items: cart,
    subtotal,
    discount,
    netTotal,
    paidAmount,
    paymentMode: currentPaymentMode,
    notes
  };

  try {
    const res = await fetch('/api/sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
      alert("Error saving invoice: " + (data.error || "Unknown"));
      return;
    }

    currentReceiptSale = data.sale;
    cart = [];
    document.getElementById('billDiscount').value = '0';
    document.getElementById('billNotes').value = '';
    renderCart();
    updateMobileStickyCart();
    await fetchData();

    // Switch back to catalog view on mobile after bill completion
    if (window.innerWidth < 1024) {
      switchMobilePosView('catalog');
    }

    showReceiptModal(currentReceiptSale);

  } catch (err) {
    alert("Server error: " + err.message);
  }
}

// ----------------------------------------------------
// SALES RECEIPT & WHATSAPP
// ----------------------------------------------------
function showReceiptModal(sale) {
  const container = document.getElementById('printReceiptArea');
  const isUdhar = sale.dueAmount > 0;
  const storeInfo = appData.storeInfo || {};
  const upiId = storeInfo.upiId || "9876543210@paytm";
  const upiName = storeInfo.upiName || storeInfo.name || "Salim Traders";
  
  // Calculate collection amount (if remaining due, show due, else net total)
  const amountToCollect = sale.dueAmount > 0 ? sale.dueAmount : sale.netTotal;
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiName)}&am=${amountToCollect}&cu=INR&tn=${encodeURIComponent('Bill ' + sale.billNo)}`;
  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=2&data=${encodeURIComponent(upiUri)}`;

  container.innerHTML = `
    <div class="text-center border-b border-dashed border-slate-400 pb-2.5 mb-2.5">
      <img src="/logo.jpg" alt="Salim Logo" class="w-12 h-12 mx-auto rounded-full object-contain mb-1 shadow-sm">
      <div class="font-black text-sm tracking-wide text-slate-900">${storeInfo.name || 'SALIM TRADERS'}</div>
      <div class="text-[10px] font-semibold text-slate-600">${storeInfo.address || 'Grain Market, GT Road'} • Ph: ${storeInfo.phone || '+91 98765 43210'}</div>
      <div class="text-[10px] text-slate-500">GSTIN: ${storeInfo.gstin || '07AAAAA0000A1Z5'}</div>
    </div>

    <div class="flex justify-between text-[11px] border-b border-dashed border-slate-300 pb-1 mb-1 font-semibold">
      <span>Bill #: <strong>${sale.billNo}</strong></span>
      <span>${sale.date}</span>
    </div>

    <div class="text-[11px] border-b border-dashed border-slate-300 pb-1.5 mb-2">
      Customer: <strong>${sale.customerName}</strong> (${sale.customerPhone})
    </div>

    <table class="w-full text-left text-[11px] border-b border-dashed border-slate-400 pb-1 mb-2">
      <thead>
        <tr class="border-b border-slate-300 font-bold">
          <th>Item Variety</th>
          <th class="text-center">Qty</th>
          <th class="text-right">Rate</th>
          <th class="text-right">Total</th>
        </tr>
      </thead>
      <tbody>
        ${sale.items.map(it => {
          const qtyText = it.sellType === 'bag' 
            ? `${it.qty} Bag` 
            : (it.qty < 1 ? `${Math.round(it.qty * 1000)} gm` : `${it.qty} Kg`);
          return `
          <tr>
            <td class="py-1 font-medium">${it.name}</td>
            <td class="text-center font-bold">${qtyText}</td>
            <td class="text-right">₹${it.rate}</td>
            <td class="text-right font-black">₹${it.total.toLocaleString()}</td>
          </tr>
          `;
        }).join('')}
      </tbody>
    </table>

    <div class="space-y-1 text-[11px]">
      <div class="flex justify-between">
        <span>Subtotal:</span>
        <span class="font-semibold">₹${sale.subtotal.toLocaleString()}</span>
      </div>
      ${sale.discount > 0 ? `
        <div class="flex justify-between text-slate-600">
          <span>Discount:</span>
          <span>-₹${sale.discount.toLocaleString()}</span>
        </div>
      ` : ''}
      <div class="flex justify-between font-black text-sm border-t border-slate-300 pt-1.5 text-slate-900">
        <span>Net Total:</span>
        <span>₹${sale.netTotal.toLocaleString()}</span>
      </div>
      <div class="flex justify-between text-emerald-800 font-bold">
        <span>Paid (${sale.paymentDetails}):</span>
        <span>₹${sale.paidAmount.toLocaleString()}</span>
      </div>
      ${isUdhar ? `
        <div class="flex justify-between text-rose-700 font-black border-t border-dashed border-rose-300 pt-1.5">
          <span>Credit Due:</span>
          <span>₹${sale.dueAmount.toLocaleString()}</span>
        </div>
      ` : ''}
    </div>

    <!-- Dynamic UPI Scan & Pay QR Section -->
    <div class="my-3 py-2.5 px-2 border-y-2 border-dashed border-slate-400 text-center bg-white rounded-2xl shadow-inner">
      <div class="text-[10px] font-black uppercase text-slate-800 tracking-wider flex items-center justify-center gap-1.5 mb-1.5">
        <i class="fa-solid fa-qrcode text-amber-600 text-sm"></i>
        <span>Scan & Pay via any UPI App</span>
      </div>
      
      <div class="p-2 bg-white border border-slate-300 rounded-xl inline-block shadow-sm">
        <img src="${qrImgUrl}" alt="UPI Payment Scanner" class="w-32 h-32 mx-auto object-contain">
      </div>

      <div class="mt-1 text-xs font-black text-slate-900">
        Pay Exact: <span class="text-emerald-700 text-sm">₹${amountToCollect.toLocaleString('en-IN')}</span>
      </div>
      <div class="text-[10px] text-slate-600 font-mono mt-0.5">
        UPI ID: <strong class="text-slate-900">${upiId}</strong>
      </div>
      <div class="flex items-center justify-center gap-2 mt-1.5 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
        <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM</span>
      </div>
    </div>

    <div class="text-center border-t border-dashed border-slate-400 pt-2 text-[10px] text-slate-500">
      Thank You! Visit Again • Return within 24 Hours
    </div>
  `;

  openModal('receiptModal');
}

function shareWhatsAppReceipt() {
  if (!currentReceiptSale) return;
  const s = currentReceiptSale;
  const storeInfo = appData.storeInfo || {};
  const upiId = storeInfo.upiId || "9876543210@paytm";
  const upiName = storeInfo.upiName || storeInfo.name || "Salim Traders";
  const amountToCollect = s.dueAmount > 0 ? s.dueAmount : s.netTotal;
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiName)}&am=${amountToCollect}&cu=INR&tn=${encodeURIComponent('Bill ' + s.billNo)}`;

  let msg = `*🌾 SALIM TRADERS - SALES INVOICE 🌾*\n`;
  msg += `Invoice #: ${s.billNo}\n`;
  msg += `Date: ${s.date}\n`;
  msg += `Customer: ${s.customerName}\n`;
  msg += `--------------------------------\n`;
  s.items.forEach(it => {
    const qtyText = it.sellType === 'bag' 
      ? `${it.qty} Bag` 
      : (it.qty < 1 ? `${Math.round(it.qty * 1000)} gm` : `${it.qty} Kg`);
    msg += `• ${it.name} - ${qtyText} @ ₹${it.rate} = ₹${it.total.toLocaleString()}\n`;
  });
  msg += `--------------------------------\n`;
  msg += `*Net Total:* ₹${s.netTotal.toLocaleString()}\n`;
  msg += `*Amount Paid:* ₹${s.paidAmount.toLocaleString()} (${s.paymentDetails})\n`;
  if (s.dueAmount > 0) {
    msg += `*Remaining Credit Due:* ₹${s.dueAmount.toLocaleString()} ⚠️\n`;
  }
  msg += `--------------------------------\n`;
  msg += `📲 *SCAN & PAY ONLINE VIA UPI:*\n`;
  msg += `Pay ₹${amountToCollect.toLocaleString('en-IN')} using GPay / PhonePe / Paytm / BHIM:\n`;
  msg += `UPI ID: *${upiId}* (${upiName})\n`;
  msg += `Quick Pay Link: ${upiUri}\n`;
  msg += `--------------------------------\n`;
  msg += `_Thank you for your business! Salim Traders, Main Mandi, Phone: ${storeInfo.phone || '+91 98765 43210'}_`;

  const encoded = encodeURIComponent(msg);
  const phone = s.customerPhone && s.customerPhone.length >= 10 ? '91' + s.customerPhone.replace(/[^0-9]/g, '').slice(-10) : '';
  const url = phone ? `https://wa.me/${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  window.open(url, '_blank');
}

// ----------------------------------------------------
// INVENTORY DUAL-UNIT LOGIC
// ----------------------------------------------------
function renderInventoryTable() {
  const tbody = document.getElementById('inventoryTableBody');
  if (!tbody) return;

  tbody.innerHTML = appData.items.map(item => {
    const isRice = item.category === 'rice';
    const totalKg = (item.bagsStock * item.packingKg) + item.looseStockKg;
    const isLow = item.bagsStock <= item.minAlertBags;
    const fallbackImage = isRice ? RICE_SVG_FALLBACK : WHEAT_SVG_FALLBACK;
    const imageUrl = item.image || fallbackImage;

    return `
      <tr class="hover:bg-slate-50/80 transition-colors">
        <td class="py-3 px-4">
          <div class="flex items-center gap-3">
            <img src="${imageUrl}" alt="${item.name}" class="w-10 h-10 rounded-xl object-cover shadow-sm border border-slate-200" onerror="this.onerror=null; this.src='${fallbackImage}'">
            <div>
              <div class="font-extrabold text-slate-900">${item.name}</div>
              <div class="text-[10px] text-slate-400 font-medium">${item.notes || 'Batch: ' + item.lotDate}</div>
            </div>
          </div>
        </td>
        <td class="py-3 px-3">
          <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${isRice ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'}">
            ${isRice ? 'Rice' : 'Wheat'}
          </span>
        </td>
        <td class="py-3 px-3 font-bold">${item.packingKg} Kg</td>
        <td class="py-3 px-4 bg-emerald-50/40">
          <span class="text-sm font-black ${isLow ? 'text-rose-600' : 'text-slate-900'}">${item.bagsStock}</span>
          <span class="text-[10px] text-slate-500 font-semibold">Bags</span>
          ${isLow ? '<span class="ml-1 text-[9px] bg-rose-200 text-rose-800 px-1 py-0.5 rounded-full font-black">Low</span>' : ''}
        </td>
        <td class="py-3 px-4 bg-amber-50/40">
          <span class="text-sm font-black text-emerald-800">${item.looseStockKg}</span>
          <span class="text-[10px] text-slate-500 font-semibold">Kg</span>
        </td>
        <td class="py-3 px-3 font-extrabold text-slate-800">${totalKg.toLocaleString('en-IN')} Kg</td>
        <td class="py-3 px-3 font-bold">₹${item.wholesaleRatePerBag}</td>
        <td class="py-3 px-3 font-extrabold text-emerald-700">₹${item.retailRatePerKg}</td>
        <td class="py-3 px-4 text-center">
          <button onclick="openUnpackModal(${item.id})" class="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-xl text-xs shadow-sm transition">
            <i class="fa-solid fa-box-open mr-1"></i> Unpack
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function openUnpackModal(itemId) {
  const item = appData.items.find(i => i.id === itemId);
  if (!item) return;

  document.getElementById('unpackItemName').innerText = item.name;
  document.getElementById('unpackItemDetails').innerText = `Bag Packing: ${item.packingKg} Kg | Warehouse: ${item.bagsStock} Bags | Loose: ${item.looseStockKg} Kg`;
  
  const bagsInput = document.getElementById('unpackBagsInput');
  bagsInput.value = 1;
  bagsInput.dataset.itemId = item.id;
  bagsInput.dataset.packingKg = item.packingKg;

  const updateCalc = () => {
    const val = parseInt(bagsInput.value) || 1;
    document.getElementById('unpackCalcKg').innerText = `${val * item.packingKg} Kg`;
  };

  bagsInput.oninput = updateCalc;
  updateCalc();

  openModal('unpackModal');
}

async function submitUnpack() {
  const bagsInput = document.getElementById('unpackBagsInput');
  const itemId = parseInt(bagsInput.dataset.itemId);
  const bagsCount = parseInt(bagsInput.value) || 1;
  const notes = document.getElementById('unpackNotesInput').value;

  try {
    const res = await fetch('/api/inventory/unpack', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, bagsCount, notes })
    });
    const data = await res.json();
    if (!res.ok) {
      alert("Error: " + (data.error || "Cannot unpack"));
      return;
    }

    closeModal('unpackModal');
    alert(data.message);
    await fetchData();
  } catch (err) {
    alert("Server error: " + err.message);
  }
}

// ----------------------------------------------------
// RECORD WASTAGE / MOISTURE
// ----------------------------------------------------
function renderWastageSelect() {
  const select = document.getElementById('wastageItemSelect');
  if (!select) return;
  select.innerHTML = appData.items.map(i => `
    <option value="${i.id}">${i.name} (Loose stock: ${i.looseStockKg} Kg)</option>
  `).join('');
}

async function submitWastage() {
  const itemId = parseInt(document.getElementById('wastageItemSelect').value);
  const kgWasted = parseFloat(document.getElementById('wastageKgInput').value) || 0;
  const reason = document.getElementById('wastageReasonSelect').value;

  if (kgWasted <= 0) {
    alert("Please enter the weight lost in Kg");
    return;
  }

  try {
    const res = await fetch('/api/inventory/wastage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, kgWasted, reason })
    });
    const data = await res.json();
    if (!res.ok) {
      alert("Error: " + (data.error || "Failed"));
      return;
    }

    closeModal('wastageModal');
    document.getElementById('wastageKgInput').value = '';
    alert(data.message);
    await fetchData();
  } catch (err) {
    alert("Error: " + err.message);
  }
}

function renderLogs() {
  const unpackList = document.getElementById('unpackLogsList');
  if (unpackList) {
    if (appData.unpackLogs.length === 0) {
      unpackList.innerHTML = '<p class="text-slate-400">No unpacking records</p>';
    } else {
      unpackList.innerHTML = appData.unpackLogs.map(l => `
        <div class="bg-amber-50/50 p-2 rounded-2xl border border-amber-100 flex justify-between items-center text-xs">
          <div>
            <div class="font-bold text-slate-800">${l.itemName}</div>
            <div class="text-slate-500 text-[10px]">${l.date} • ${l.notes || ''}</div>
          </div>
          <div class="text-right">
            <span class="font-extrabold text-amber-900">${l.bagsUnpacked} Bag Unpacked</span>
            <div class="text-emerald-700 text-[10px] font-bold">+${l.kgAdded} Kg Loose</div>
          </div>
        </div>
      `).join('');
    }
  }

  const wastageList = document.getElementById('wastageLogsList');
  if (wastageList) {
    if (appData.wastageLogs.length === 0) {
      wastageList.innerHTML = '<p class="text-slate-400">No wastage records</p>';
    } else {
      wastageList.innerHTML = appData.wastageLogs.map(l => `
        <div class="bg-slate-50 p-2 rounded-2xl border border-slate-200 flex justify-between items-center text-xs">
          <div>
            <div class="font-bold text-slate-800">${l.itemName}</div>
            <div class="text-slate-500 text-[10px]">${l.date} • ${l.reason}</div>
          </div>
          <div class="text-right">
            <span class="font-black text-rose-600">-${l.kgWasted} Kg</span>
          </div>
        </div>
      `).join('');
    }
  }
}

// ----------------------------------------------------
// CUSTOMER KHATA / CREDIT LEDGER
// ----------------------------------------------------
function renderCustomerList() {
  const container = document.getElementById('customerCardsContainer');
  if (!container) return;

  const search = (document.getElementById('customerSearchInput')?.value || '').toLowerCase();
  const list = appData.customers.filter(c => c.id !== 5 && (c.name.toLowerCase().includes(search) || c.phone.includes(search)));

  if (list.length === 0) {
    container.innerHTML = '<div class="text-center py-6 text-slate-400 text-xs">No matching customer accounts found</div>';
    return;
  }

  container.innerHTML = list.map(c => {
    const isSelected = selectedCustomerIdForLedger === c.id;
    return `
      <div onclick="selectCustomerForLedger(${c.id})" class="p-3 rounded-2xl border ${isSelected ? 'border-amber-500 bg-amber-50/70 shadow-sm ring-2 ring-amber-400/30' : 'border-slate-200 bg-white hover:bg-slate-50'} cursor-pointer transition-all flex justify-between items-center">
        <div>
          <div class="font-extrabold text-xs text-slate-900">${c.name}</div>
          <div class="text-[10px] text-slate-500 font-medium"><i class="fa-solid fa-phone mr-1"></i>${c.phone} • ${c.address}</div>
        </div>
        <div class="text-right">
          <span class="text-[10px] text-slate-400 font-medium block">Credit Balance:</span>
          <span class="font-black text-xs ${c.currentBalance > 0 ? 'text-rose-600' : 'text-emerald-600'}">₹${c.currentBalance.toLocaleString('en-IN')}</span>
        </div>
      </div>
    `;
  }).join('');
}

function selectCustomerForLedger(custId) {
  selectedCustomerIdForLedger = custId;
  renderCustomerList();

  const customer = appData.customers.find(c => c.id === custId);
  if (!customer) return;

  document.getElementById('customerStatementEmpty').classList.add('hidden');
  const area = document.getElementById('customerStatementArea');
  area.classList.remove('hidden');
  area.classList.add('flex');

  document.getElementById('statementCustName').innerText = customer.name;
  document.getElementById('statementCustMeta').innerText = `Phone: ${customer.phone} • Address: ${customer.address} • Credit Limit: ₹${customer.creditLimit.toLocaleString()}`;
  document.getElementById('statementCustBalance').innerText = `₹${customer.currentBalance.toLocaleString('en-IN')}`;

  const tbody = document.getElementById('statementTableBody');
  const txns = appData.customerTransactions.filter(t => t.customerId === custId);

  if (txns.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="p-4 text-center text-slate-400">No past transactions found</td></tr>';
  } else {
    tbody.innerHTML = txns.map(t => `
      <tr class="hover:bg-slate-50">
        <td class="p-2 text-slate-500 text-[11px]">${t.date}</td>
        <td class="p-2 font-semibold text-slate-800">${t.description}</td>
        <td class="p-2 text-right font-bold text-rose-600">${t.debit > 0 ? `+₹${t.debit.toLocaleString()}` : '-'}</td>
        <td class="p-2 text-right font-bold text-emerald-600">${t.credit > 0 ? `-₹${t.credit.toLocaleString()}` : '-'}</td>
        <td class="p-2 text-right font-black text-slate-900">₹${t.balanceAfter.toLocaleString()}</td>
      </tr>
    `).join('');
  }
}

function openPaymentModalForSelected() {
  if (!selectedCustomerIdForLedger) return;
  const customer = appData.customers.find(c => c.id === selectedCustomerIdForLedger);
  if (!customer) return;

  document.getElementById('payModalCustName').innerText = customer.name;
  document.getElementById('payModalCustBalance').innerText = `Current Due Balance: ₹${customer.currentBalance.toLocaleString('en-IN')}`;
  document.getElementById('payModalAmount').value = customer.currentBalance > 0 ? customer.currentBalance : '';

  openModal('paymentModal');
}

async function submitCustomerPayment() {
  if (!selectedCustomerIdForLedger) return;
  const amount = parseFloat(document.getElementById('payModalAmount').value);
  const paymentMode = document.getElementById('payModalMode').value;
  const notes = document.getElementById('payModalNotes').value;

  if (!amount || amount <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  try {
    const res = await fetch('/api/customers/payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: selectedCustomerIdForLedger,
        amount,
        paymentMode,
        notes
      })
    });

    const data = await res.json();
    if (!res.ok) {
      alert("Error: " + (data.error || "Payment recording failed"));
      return;
    }

    closeModal('paymentModal');
    alert(data.message);
    await fetchData();
    selectCustomerForLedger(selectedCustomerIdForLedger);

  } catch (err) {
    alert("Server error: " + err.message);
  }
}

function sendWhatsAppReminder() {
  if (!selectedCustomerIdForLedger) return;
  const customer = appData.customers.find(c => c.id === selectedCustomerIdForLedger);
  if (!customer) return;

  if (customer.currentBalance <= 0) {
    alert(`${customer.name} has no outstanding balance!`);
    return;
  }

  let msg = `Dear *${customer.name}*,\n\n`;
  msg += `🌾 Greetings from *Salim Traders (Grain Market)*.\n`;
  msg += `This is a gentle reminder that your current ledger outstanding balance is *₹${customer.currentBalance.toLocaleString('en-IN')}*.\n\n`;
  msg += `Kindly arrange payment clearance via UPI/Bank transfer or at our store at your earliest convenience.\n`;
  msg += `For any inquiries, contact: +91 98765 43210\n\n`;
  msg += `_Thank you for your business! - Salim Bhai_`;

  const encoded = encodeURIComponent(msg);
  const phone = customer.phone && customer.phone.length >= 10 ? '91' + customer.phone.replace(/[^0-9]/g, '').slice(-10) : '';
  const url = phone ? `https://wa.me/${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  window.open(url, '_blank');
}

async function submitNewCustomer() {
  const name = document.getElementById('custNameInput').value;
  const phone = document.getElementById('custPhoneInput').value;
  const address = document.getElementById('custAddressInput').value;
  const creditLimit = document.getElementById('custCreditLimitInput').value;
  const type = document.getElementById('custTypeInput').value;

  if (!name.trim()) {
    alert("Please enter customer name");
    return;
  }

  try {
    const res = await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, address, creditLimit, type })
    });
    const data = await res.json();
    if (!res.ok) {
      alert("Error adding customer");
      return;
    }

    closeModal('addCustomerModal');
    alert(`Customer account for '${name}' opened successfully!`);
    await fetchData();
    selectCustomerForLedger(data.customer.id);
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// ----------------------------------------------------
// ADD NEW PRODUCT / VARIETY (WITH IMAGE UPLOAD)
// ----------------------------------------------------
function handleImageFileSelect(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (file.size > 15 * 1024 * 1024) {
    alert("Image size exceeds 15MB limit. Please select a smaller photo.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64Data = e.target.result;
    const previewEl = document.getElementById('newItemImagePreview');
    const dataInput = document.getElementById('newItemImageData');
    if (previewEl) previewEl.src = base64Data;
    if (dataInput) dataInput.value = base64Data;
  };
  reader.readAsDataURL(file);
}

function setPresetImage(path) {
  const previewEl = document.getElementById('newItemImagePreview');
  const dataInput = document.getElementById('newItemImageData');
  if (previewEl) previewEl.src = path;
  if (dataInput) dataInput.value = path;
}

function onNewItemCategoryChange() {
  const category = document.getElementById('newItemCategory').value;
  const dataInput = document.getElementById('newItemImageData');
  const previewEl = document.getElementById('newItemImagePreview');
  
  // If still on default image, switch to the category's natural default
  if (!dataInput.value.startsWith('data:image/')) {
    const defaultPath = category === 'rice' 
      ? '/images/basmati_rice.jpg'
      : (category === 'wheat' ? '/images/golden_wheat.jpg' : '/images/sona_masoori.jpg');
    dataInput.value = defaultPath;
    if (previewEl) previewEl.src = defaultPath;
  }
}

async function submitNewItem() {
  const name = document.getElementById('newItemName').value;
  const category = document.getElementById('newItemCategory').value;
  const packingKg = document.getElementById('newItemPacking').value;
  const bagsStock = document.getElementById('newItemBags').value;
  const looseStockKg = document.getElementById('newItemLoose').value;
  const wholesaleRatePerBag = document.getElementById('newItemWholesaleBag').value;
  const retailRatePerKg = document.getElementById('newItemRetailKg').value;
  const image = document.getElementById('newItemImageData')?.value || '/images/basmati_rice.jpg';
  const notes = document.getElementById('newItemNotes')?.value || '';

  if (!name.trim()) {
    alert("Please enter variety / product name");
    return;
  }

  try {
    const res = await fetch('/api/inventory/item', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        category,
        image,
        packingKg,
        bagsStock,
        looseStockKg,
        wholesaleRatePerBag,
        retailRatePerKg,
        notes
      })
    });
    const data = await res.json();
    if (!res.ok) {
      alert("Error adding item: " + (data.error || "Failed"));
      return;
    }

    closeModal('addItemModal');
    // Reset modal fields
    document.getElementById('newItemName').value = '';
    document.getElementById('newItemNotes').value = '';
    document.getElementById('newItemImageData').value = '/images/basmati_rice.jpg';
    document.getElementById('newItemImagePreview').src = '/images/basmati_rice.jpg';

    alert(`Product '${name}' with image added successfully!`);
    await fetchData();
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// ----------------------------------------------------
// MANDI INWARD
// ----------------------------------------------------
function renderInwardSelect() {
  const select = document.getElementById('inwardItemSelect');
  if (!select) return;
  select.innerHTML = appData.items.map(i => `
    <option value="${i.id}">${i.name} (Current warehouse: ${i.bagsStock} Bags)</option>
  `).join('');
}

async function submitInward() {
  const itemId = parseInt(document.getElementById('inwardItemSelect').value);
  const bagsInward = parseInt(document.getElementById('inwardBagsCount').value);
  const supplierName = document.getElementById('inwardSupplier').value;
  const vehicleNo = document.getElementById('inwardVehicle').value;
  const ratePerBag = document.getElementById('inwardRate').value;
  const notes = document.getElementById('inwardNotes').value;

  if (!bagsInward || bagsInward <= 0) {
    alert("Please enter number of bags");
    return;
  }

  try {
    const res = await fetch('/api/inventory/inward', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        itemId,
        bagsInward,
        supplierName,
        vehicleNo,
        ratePerBag,
        notes
      })
    });
    const data = await res.json();
    if (!res.ok) {
      alert("Error receiving consignment");
      return;
    }

    document.getElementById('inwardBagsCount').value = '';
    document.getElementById('inwardSupplier').value = '';
    document.getElementById('inwardVehicle').value = '';
    document.getElementById('inwardRate').value = '';
    document.getElementById('inwardNotes').value = '';

    alert(data.message);
    await fetchData();
    switchTab('inventory');
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// ----------------------------------------------------
// SALES INVOICES HISTORY
// ----------------------------------------------------
function renderSalesHistory() {
  const tbody = document.getElementById('salesHistoryTableBody');
  if (!tbody) return;

  if (!appData.sales || appData.sales.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" class="p-8 text-center text-slate-400">No sales transactions logged yet</td></tr>';
    return;
  }

  tbody.innerHTML = appData.sales.map(s => `
    <tr class="hover:bg-slate-50 transition-colors">
      <td class="p-3 font-black text-slate-900">${s.billNo}</td>
      <td class="p-3 text-[11px] text-slate-500 font-medium">${s.date}</td>
      <td class="p-3 font-bold text-slate-800">${s.customerName}</td>
      <td class="p-3 text-[11px] text-slate-600">
        ${s.items.map(it => `${it.name} (${it.qty} ${it.sellType === 'bag' ? 'Bag' : 'Kg'})`).join(', ')}
      </td>
      <td class="p-3 text-right font-black text-slate-900">₹${s.netTotal.toLocaleString()}</td>
      <td class="p-3 text-right font-bold text-emerald-700">₹${s.paidAmount.toLocaleString()}</td>
      <td class="p-3 text-right font-bold text-rose-600">${s.dueAmount > 0 ? `₹${s.dueAmount.toLocaleString()}` : '-'}</td>
      <td class="p-3 text-center">
        <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${s.paymentMode === 'cash' ? 'bg-emerald-100 text-emerald-800' : s.paymentMode === 'upi' ? 'bg-sky-100 text-sky-800' : s.paymentMode === 'udhar' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}">
          ${s.paymentDetails}
        </span>
      </td>
      <td class="p-3 text-center">
        <button onclick="reprintBill(${s.id})" class="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition">
          <i class="fa-solid fa-receipt mr-1"></i> Slip
        </button>
      </td>
    </tr>
  `).join('');
}

function reprintBill(saleId) {
  const sale = appData.sales.find(s => s.id === saleId);
  if (sale) {
    currentReceiptSale = sale;
    showReceiptModal(sale);
  }
}

// ----------------------------------------------------
// MODAL CONTROLLERS
// ----------------------------------------------------
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('hidden');
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('hidden');
}

// ----------------------------------------------------
// STORE INFO & UPI QR SETTINGS
// ----------------------------------------------------
function openStoreSettingsModal() {
  const info = appData.storeInfo || {};
  document.getElementById('settingStoreName').value = info.name || 'Salim Traders';
  document.getElementById('settingOwnerName').value = info.owner || 'Salim Bhai';
  document.getElementById('settingPhone').value = info.phone || '+91 98765 43210';
  document.getElementById('settingGstin').value = info.gstin || '07AAAAA0000A1Z5';
  document.getElementById('settingAddress').value = info.address || 'Shop No. 14, New Grain Market, GT Road';
  document.getElementById('settingUpiId').value = info.upiId || '9876543210@paytm';
  document.getElementById('settingUpiName').value = info.upiName || 'Salim Traders';
  
  updateLiveUpiPreview();
  openModal('storeSettingsModal');
}

function updateLiveUpiPreview() {
  const upiId = document.getElementById('settingUpiId')?.value.trim() || '9876543210@paytm';
  const upiName = document.getElementById('settingUpiName')?.value.trim() || 'Salim Traders';
  const previewImg = document.getElementById('previewUpiQrImage');
  const previewText = document.getElementById('previewUpiIdText');
  
  const testUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiName)}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=2&data=${encodeURIComponent(testUri)}`;
  
  if (previewImg) previewImg.src = qrUrl;
  if (previewText) previewText.innerText = upiId;
}

async function saveStoreSettings(e) {
  if (e) e.preventDefault();
  
  const payload = {
    name: document.getElementById('settingStoreName').value.trim(),
    owner: document.getElementById('settingOwnerName').value.trim(),
    phone: document.getElementById('settingPhone').value.trim(),
    gstin: document.getElementById('settingGstin').value.trim(),
    address: document.getElementById('settingAddress').value.trim(),
    upiId: document.getElementById('settingUpiId').value.trim(),
    upiName: document.getElementById('settingUpiName').value.trim()
  };

  if (!payload.upiId) {
    alert("Please enter a valid UPI ID (e.g. 9876543210@paytm or salimtraders@okaxis)");
    return;
  }

  try {
    const res = await fetch('/api/store-info', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (res.ok) {
      alert("✅ Store & UPI QR settings saved successfully!");
      closeModal('storeSettingsModal');
      await fetchData();
    } else {
      alert("Failed to save settings.");
    }
  } catch (err) {
    alert("Error saving settings: " + err.message);
  }
}
