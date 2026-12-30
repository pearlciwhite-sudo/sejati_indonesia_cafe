/* ==========================================================================
   SEJATI INDONESIA CAFE - JAVASCRIPT UTAMA (DENGAN EFEK SUARA GACHA MP3)
   ========================================================================== */

const WA_NUMBER = '6281234567890';
const CART_STORAGE_KEY = 'sejati_indonesia_cart_v1';

// Pemutar efek suara gacha dari file audio lokal
const gachaAudio = new Audio('./nikke-gacha-sound-full-ver.mp3');
gachaAudio.preload = 'auto';

function playGachaSound() {
  try {
    gachaAudio.currentTime = 0;
    gachaAudio.play().catch(() => {});
  } catch (e) {
    // Abaikan jika browser memblokir pemutaran otomatis
  }
}

// Data Menu Lengkap (12 item)
const MENU_DATA = [
  {
    id: 'pizza-meat-lovers',
    name: 'Pizza Tungku Meat Lovers',
    category: 'pizza',
    price: 78000,
    badge: 'Best Seller',
    favorite: true,
    desc: 'Topping melimpah sosis sapi asap, beef pepperoni, daging cincang berbumbu, dan keju mozzarella panggang tungku kayu bakar.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pizza-sambal-matah',
    name: 'Pizza Ayam Sambal Matah',
    category: 'pizza',
    price: 74000,
    badge: 'Signature',
    favorite: true,
    desc: 'Perpaduan unik ayam suwir panggang dengan sambal matah Bali segar di atas adonan tipis renyah khas Sejati.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kopi-gula-aren',
    name: 'Kopi Susu Gula Aren Sejati',
    category: 'minuman',
    price: 28000,
    badge: 'Favorit',
    favorite: true,
    desc: 'Espresso 100% kopi Sumatera berpadu susu creamy dan manis alami gula aren asli yang menyegarkan.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pizza-margherita',
    name: 'Pizza Margherita Klasik',
    category: 'pizza',
    price: 62000,
    badge: 'Klasik',
    favorite: false,
    desc: 'Saus tomat Italia segar, keju mozzarella leleh, dan daun basil harum dengan aroma smoky kayu bakar.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pizza-truffle-mushroom',
    name: 'Pizza Truffle Mushroom',
    category: 'pizza',
    price: 76000,
    badge: 'Chef Pick',
    favorite: false,
    desc: 'Jamur champignon dan shiitake tumis mentega dengan sentuhan minyak truffle dan keju parmesan.',
    image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'nasi-goreng-sejati',
    name: 'Nasi Goreng Kampung Sejati',
    category: 'nusantara',
    price: 42000,
    badge: 'Nusantara',
    favorite: false,
    desc: 'Nasi goreng rempah tradisional lengkap dengan ayam suwir, telur mata sapi, kerupuk, dan acar segar.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spaghetti-aglio-olio',
    name: 'Spaghetti Aglio Olio Udang',
    category: 'nusantara',
    price: 54000,
    badge: 'Pasta',
    favorite: false,
    desc: 'Pasta al dente ditumis dengan bawang putih panggang, cabai kering, minyak zaitun, dan udang segar.',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mie-goreng-jawa',
    name: 'Mie Goreng Jawa Spesial',
    category: 'nusantara',
    price: 39000,
    badge: 'Hangat',
    favorite: false,
    desc: 'Mie kuning kenyal dengan bumbu ebi manis gurih, sawi hijau, kol, dan potongan bakso sapi.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'matcha-latte-garden',
    name: 'Iced Matcha Latte',
    category: 'minuman',
    price: 32000,
    badge: 'Segar',
    favorite: false,
    desc: 'Bubuk matcha Jepang premium berpadu susu segar dingin yang lembut dan menenangkan.',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'lychee-tea-jatu',
    name: 'Lychee Tea Taman Jati',
    category: 'minuman',
    price: 25000,
    badge: 'Refreshing',
    favorite: false,
    desc: 'Seduhan teh melati pilihan dengan sirup dan buah leci utuh yang sangat pas untuk siang hari.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pisang-goreng-aren',
    name: 'Pisang Goreng Keju Aren',
    category: 'camilan',
    price: 28000,
    badge: 'Teman Kopi',
    favorite: false,
    desc: 'Pisang kepok renyah di luar lembut di dalam, diberi taburan keju parut dan saus gula aren hangat.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kentang-truffle-garlic',
    name: 'Kentang Goreng Truffle',
    category: 'camilan',
    price: 30000,
    badge: 'Sharing',
    favorite: false,
    desc: 'Kentang goreng keemasan yang renyah dengan taburan parmesan, peterseli, dan saus garlic mayo.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80'
  }
];

// Helper Format Rupiah
function formatRupiah(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

// Fallback SVG Otomatis ketika gambar gagal dimuat / offline
function getSvgFallback(title) {
  const safeTitle = String(title || 'Menu Sejati').replace(/[<>&"']/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#163626"/>
          <stop offset="100%" stop-color="#0C1F15"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      <circle cx="400" cy="200" r="78" fill="#26543B" stroke="#FFD166" stroke-width="3"/>
      <text x="400" y="214" text-anchor="middle" font-size="52" fill="#FFD166">🌿</text>
      <text x="400" y="330" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FFD166">${safeTitle}</text>
      <text x="400" y="366" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#B9CDBE">Sejati Indonesia Cafe</text>
    </svg>
  `.trim();
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// Pasang fallback global agar dapat dipanggil dari atribut onerror
window.handleImgFallback = function (imgEl, title) {
  imgEl.onerror = null;
  imgEl.src = getSvgFallback(title);
};

// Toast Notifikasi
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// State Keranjang (localStorage)
let cart = [];

function loadCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    cart = saved ? JSON.parse(saved) : [];
  } catch (e) {
    cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {
    // Abaikan jika storage penuh atau diblokir
  }
}

function addToCart(itemId) {
  const item = MENU_DATA.find((m) => m.id === itemId);
  if (!item) return;

  const existing = cart.find((c) => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`"${item.name}" ditambahkan ke keranjang`);
}

function updateCartQty(itemId, delta) {
  const idx = cart.findIndex((c) => c.id === itemId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById('cart-items');
  const badgeEl = document.getElementById('cart-badge');
  const totalEl = document.getElementById('cart-total');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (badgeEl) badgeEl.textContent = String(totalQty);
  if (totalEl) totalEl.textContent = formatRupiah(totalPrice);

  if (!itemsEl) return;
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">Keranjang pesanan Anda masih kosong.<br/>Silakan pilih menu favorit Anda.</div>';
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${formatRupiah(item.price)} x ${item.qty}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="updateCartQty('${item.id}', -1)" aria-label="Kurangi jumlah">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" onclick="updateCartQty('${item.id}', 1)" aria-label="Tambah jumlah">+</button>
        </div>
      </div>
    `
    )
    .join('');
}

window.addToCart = addToCart;
window.updateCartQty = updateCartQty;

// Template Kartu Menu
function createMenuCardHTML(item, buttonLabel = '+ Tambah') {
  const escapedName = item.name.replace(/'/g, "\\'");
  return `
    <article class="menu-card leaf-card reveal">
      <div class="menu-img-wrap">
        <img
          src="${item.image}"
          alt="${item.name}"
          loading="lazy"
          onerror="handleImgFallback(this, '${escapedName}')"
        />
        <span class="menu-badge">${item.badge}</span>
      </div>
      <div class="menu-body">
        <h3 class="menu-title">${item.name}</h3>
        <p class="menu-desc">${item.desc}</p>
        <div class="menu-footer">
          <span class="menu-price">${formatRupiah(item.price)}</span>
          <button type="button" class="btn btn-sm btn-primary" onclick="addToCart('${item.id}')">${buttonLabel}</button>
        </div>
      </div>
    </article>
  `;
}

// Render Menu Favorit (index.html)
function renderFavorites() {
  const grid = document.getElementById('favorites-grid');
  if (!grid) return;
  const favs = MENU_DATA.filter((m) => m.favorite).slice(0, 3);
  grid.innerHTML = favs.map((item) => createMenuCardHTML(item, '+ Pesan')).join('');
}

// Render & Filter Menu Lengkap (menu.html)
function initFullMenu() {
  const grid = document.getElementById('full-menu-grid');
  if (!grid) return;

  const searchInput = document.getElementById('menu-search');
  const filterBtns = document.querySelectorAll('#category-filters .filter-chip');
  const countInfo = document.getElementById('menu-count-info');

  let activeCategory = 'semua';

  function render() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const filtered = MENU_DATA.filter((item) => {
      const matchCat = activeCategory === 'semua' || item.category === activeCategory;
      const matchQuery =
        item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    if (countInfo) {
      countInfo.textContent = `Menampilkan ${filtered.length} dari ${MENU_DATA.length} menu`;
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="leaf-card" style="grid-column: 1 / -1; padding: 36px; text-align: center; color: #B9CDBE;">Menu yang Anda cari tidak ditemukan. Coba kata kunci lain.</div>';
      return;
    }

    grid.innerHTML = filtered.map((item) => createMenuCardHTML(item, '+ Tambah')).join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category || 'semua';
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', render);
  }

  render();
}

// Status Buka / Tutup Otomatis (11.00 - 24.00 WIB)
function updateStoreStatus() {
  const statusEl = document.getElementById('store-status');
  if (!statusEl) return;

  const hour = new Date().getHours();
  const isOpen = hour >= 11 && hour < 24;

  if (isOpen) {
    statusEl.textContent = '● Buka Sekarang • 11.00 - 24.00 WIB';
    statusEl.classList.add('is-open');
    statusEl.classList.remove('is-closed');
  } else {
    statusEl.textContent = '● Tutup • Buka pukul 11.00 WIB';
    statusEl.classList.add('is-closed');
    statusEl.classList.remove('is-open');
  }
}

// Partikel Kunang-kunang
function initFireflies() {
  const container = document.getElementById('fireflies-container');
  if (!container) return;

  const count = 18;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'firefly';
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${20 + Math.random() * 80}%`;
    dot.style.animationDuration = `${7 + Math.random() * 9}s`;
    dot.style.animationDelay = `${Math.random() * 8}s`;
    container.appendChild(dot);
  }
}

// Mesin Spin Gacha Menu (Dengan Efek Suara MP3)
function initGacha() {
  const spinBtn = document.getElementById('spin-gacha-btn');
  if (!spinBtn) return;

  const foods = MENU_DATA.filter((m) => m.category === 'pizza' || m.category === 'nusantara');
  const drinks = MENU_DATA.filter((m) => m.category === 'minuman');
  const snacks = MENU_DATA.filter((m) => m.category === 'camilan');

  const reelFood = document.getElementById('reel-food');
  const reelDrink = document.getElementById('reel-drink');
  const reelSnack = document.getElementById('reel-snack');

  const addFoodBtn = document.getElementById('add-reel-food');
  const addDrinkBtn = document.getElementById('add-reel-drink');
  const addSnackBtn = document.getElementById('add-reel-snack');
  const addAllBtn = document.getElementById('add-all-gacha-btn');

  let currentPick = { food: null, drink: null, snack: null };

  function setReelContent(el, item) {
    if (!el || !item) return;
    el.innerHTML = `<div class="reel-item-name">${item.name}</div><div class="reel-item-price">${formatRupiah(item.price)}</div>`;
  }

  function randomPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  spinBtn.addEventListener('click', () => {
    spinBtn.disabled = true;
    [reelFood, reelDrink, reelSnack].forEach((el) => el && el.classList.add('spinning'));

    // Putar efek suara gacha MP3
    playGachaSound();

    const interval = setInterval(() => {
      setReelContent(reelFood, randomPick(foods));
      setReelContent(reelDrink, randomPick(drinks));
      setReelContent(reelSnack, randomPick(snacks));
    }, 90);

    // Durasi putaran 2 detik agar selaras dengan efek suara
    setTimeout(() => {
      clearInterval(interval);
      [reelFood, reelDrink, reelSnack].forEach((el) => el && el.classList.remove('spinning'));

      currentPick = {
        food: randomPick(foods),
        drink: randomPick(drinks),
        snack: randomPick(snacks)
      };

      setReelContent(reelFood, currentPick.food);
      setReelContent(reelDrink, currentPick.drink);
      setReelContent(reelSnack, currentPick.snack);

      if (addFoodBtn) addFoodBtn.disabled = false;
      if (addDrinkBtn) addDrinkBtn.disabled = false;
      if (addSnackBtn) addSnackBtn.disabled = false;
      if (addAllBtn) addAllBtn.disabled = false;
      spinBtn.disabled = false;
    }, 2000);
  });

  if (addFoodBtn) {
    addFoodBtn.addEventListener('click', () => currentPick.food && addToCart(currentPick.food.id));
  }
  if (addDrinkBtn) {
    addDrinkBtn.addEventListener('click', () => currentPick.drink && addToCart(currentPick.drink.id));
  }
  if (addSnackBtn) {
    addSnackBtn.addEventListener('click', () => currentPick.snack && addToCart(currentPick.snack.id));
  }
  if (addAllBtn) {
    addAllBtn.addEventListener('click', () => {
      if (currentPick.food) addToCart(currentPick.food.id);
      if (currentPick.drink) addToCart(currentPick.drink.id);
      if (currentPick.snack) addToCart(currentPick.snack.id);
      showToast('Kombinasi gacha ditambahkan ke keranjang!');
    });
  }
}

// Form Reservasi Meja Interaktif
function initReservation() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const chips = document.querySelectorAll('#guest-chips .guest-chip');
  const customWrap = document.getElementById('custom-guests-wrap');
  const customInput = document.getElementById('res-custom-guests');
  const recTitle = document.getElementById('rec-table-title');
  const recDesc = document.getElementById('rec-table-desc');
  const dateInput = document.getElementById('res-date');

  // Set tanggal default ke hari ini
  if (dateInput && !dateInput.value) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  let selectedGuests = '2';

  const RECOMMENDATIONS = {
    '2': {
      title: 'Meja Intim (2 Orang)',
      desc: 'Cocok untuk pasangan atau bersantai berdua di dekat taman jati.'
    },
    '4': {
      title: 'Meja Keluarga Kecil (4 Orang)',
      desc: 'Meja kayu jati ergonomis yang pas untuk makan bersama keluarga atau teman.'
    },
    '6': {
      title: 'Meja Panjang Semi-Outdoor (6 Orang)',
      desc: 'Posisi lega di area berangin dengan ruang nyaman untuk berbagi pizza.'
    },
    '8': {
      title: 'Meja Grup Besar (8 Orang)',
      desc: 'Meja gabungan ekstra luas untuk acara kumpul, arisan, atau makan malam tim.'
    },
    '10+': {
      title: 'Area Pendopo Rombongan (10+ Orang)',
      desc: 'Area privat/semi-privat khusus rombongan agar acara lebih akrab dan nyaman.'
    }
  };

  function updateRec(key) {
    const rec = RECOMMENDATIONS[key] || RECOMMENDATIONS['2'];
    if (recTitle) recTitle.textContent = rec.title;
    if (recDesc) recDesc.textContent = rec.desc;
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedGuests = chip.dataset.guests || '2';
      if (customWrap) {
        customWrap.classList.toggle('hidden', selectedGuests !== '10+');
      }
      updateRec(selectedGuests);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('res-name').value.trim();
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const area = document.getElementById('res-area').value;
    const guestCount =
      selectedGuests === '10+'
        ? `${(customInput && customInput.value) || '10+'} Orang (Rombongan)`
        : `${selectedGuests} Orang`;
    const tableType = recTitle ? recTitle.textContent : 'Meja Standar';

    const message = [
      'Halo *Sejati Indonesia Cafe*, saya ingin melakukan reservasi meja:',
      '',
      `• *Nama:* ${name}`,
      `• *Jumlah Tamu:* ${guestCount}`,
      `• *Rekomendasi Meja:* ${tableType}`,
      `• *Tanggal:* ${date}`,
      `• *Jam:* ${time} WIB`,
      `• *Area Duduk:* ${area}`,
      '',
      'Mohon konfirmasi ketersediaan meja. Terima kasih!'
    ].join('\n');

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

// Sidebar Keranjang & Checkout WA
function initCartUI() {
  const openBtn = document.getElementById('open-cart-btn');
  const closeBtn = document.getElementById('close-cart-btn');
  const overlay = document.getElementById('cart-overlay');
  const sidebar = document.getElementById('cart-sidebar');
  const checkoutBtn = document.getElementById('checkout-wa-btn');

  function openCart() {
    if (overlay) overlay.classList.add('open');
    if (sidebar) sidebar.classList.add('open');
  }

  function closeCart() {
    if (overlay) overlay.classList.remove('open');
    if (sidebar) sidebar.classList.remove('open');
  }

  if (openBtn) openBtn.addEventListener('click', openCart);
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  if (overlay) overlay.addEventListener('click', closeCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Keranjang masih kosong!');
        return;
      }
      const nameInput = document.getElementById('checkout-name');
      const serviceInput = document.getElementById('checkout-service');
      const notesInput = document.getElementById('checkout-notes');

      const customerName = nameInput ? nameInput.value.trim() : '';
      if (!customerName) {
        showToast('Mohon isi Nama Pemesan terlebih dahulu');
        if (nameInput) nameInput.focus();
        return;
      }

      const service = serviceInput ? serviceInput.value : 'Dine-In (Makan di Tempat)';
      const notes = notesInput && notesInput.value.trim() ? notesInput.value.trim() : '-';
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

      const orderLines = cart.map(
        (item, idx) => `${idx + 1}. ${item.name} (${item.qty}x) - ${formatRupiah(item.price * item.qty)}`
      );

      const message = [
        'Halo *Sejati Indonesia Cafe*, saya ingin memesan:',
        '',
        ...orderLines,
        '',
        `*Estimasi Total:* ${formatRupiah(total)}`,
        `*Nama Pemesan:* ${customerName}`,
        `*Layanan:* ${service}`,
        `*Catatan:* ${notes}`,
        '',
        'Terima kasih!'
      ].join('\n');

      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }
}

// Menu Mobile
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('nav-links');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
}

// Animasi Scroll Reveal yang aman
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || els.length === 0) return;

  els.forEach((el) => el.classList.add('reveal-pending'));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('reveal-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  els.forEach((el) => observer.observe(el));
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  renderCart();
  renderFavorites();
  initFullMenu();
  updateStoreStatus();
  initFireflies();
  initGacha();
  initReservation();
  initCartUI();
  initMobileMenu();
  initScrollReveal();
});