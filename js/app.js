// ========== FarmSphere Firebase App ==========

// ── State ──
let currentUser = null;
let cart = JSON.parse(localStorage.getItem('fs_cart') || '[]');
let currentPage = 'home';
let allProducts = [];
let allArticles = [];
let currentCategory = 'All';
let paymentStep = 1;
let pendingOrder = null;
let notifications = []; // for current user
let sellerInfo = null; // for seller dashboard
let navigationHistory = ['home']; // Stack of pages visited
let currentIndex = 0; // Current position in history
let authContext = 'default'; // 'default' shows both columns, 'seller' hides admin column
let unsubscribeNotifications = null;



// ── Toast ──
function showToast(msg, type = 'default') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', default: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || icons.default}</span> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => { 
    toast.style.opacity = '0'; 
    toast.style.transform = 'translateX(100%)'; 
    toast.style.transition = 'all 0.3s'; 
    setTimeout(() => toast.remove(), 300); 
  }, 3000);
}

// ── Fixed Admin Credentials ──
const ADMIN_FIXED_EMAIL = "admin@farmsphere.com";
const ADMIN_FIXED_PASSWORD = "farm@123"; // Change this to a strong password


function navigateTo(page) {
  // If user tries to access seller-landing without being logged in, redirect to login
  if (page === 'seller-landing' && !currentUser) {
    sessionStorage.setItem('redirectAfterLogin', 'seller-landing');
    openAuth('login');
    return;
  }

  // Protect seller pages that require authentication
  if ((page === 'seller-dashboard' || page === 'seller-add-product' || page === 'seller-add-waste') && !currentUser) {
    sessionStorage.setItem('redirectAfterLogin', page);
    openAuth('login');
    return;
  }

  // Add to history if it's a new page (not going back/forward via goBack)
  if (navigationHistory[currentIndex] !== page) {
    // If we navigated after going back, truncate forward history
    navigationHistory = navigationHistory.slice(0, currentIndex + 1);
    navigationHistory.push(page);
    currentIndex++;
  }

  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`page-${page}`);
  if (el) { el.classList.add('active'); el.classList.add('fade-in'); }
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
  window.scrollTo(0, 0);
  
  // Page‑specific rendering
  if (page === 'categories') renderProducts();
  if (page === 'learning') renderArticles();
  if (page === 'waste') renderWaste();
  if (page === 'orders') renderOrders();
  if (page === 'sell') checkSellAuth();
  if (page === 'admin') {
    const isAdmin = currentUser && currentUser.email === ADMIN_FIXED_EMAIL;
    document.getElementById('adminGate').style.display = isAdmin ? 'none' : 'block';
    document.getElementById('adminContent').style.display = isAdmin ? 'flex' : 'none';
    if (isAdmin) {
      switchAdminSection('overview');
    }
  }
  if (page === 'seller-dashboard') {
    renderSellerDashboard();
  }
}

// ── Auth UI ──
//  openAuth
function openAuth(mode = 'login') {
  authMode = mode;
  const overlay = document.getElementById('authOverlay');
  overlay.classList.add('open');

  // Get modal and admin column
  const modal = overlay.querySelector('.auth-modal');
  const adminColumn = overlay.querySelector('.admin-column');

  if (authContext === 'seller') {
    // Hide admin column and adjust modal width for single column
    if (adminColumn) adminColumn.style.display = 'none';
    modal.style.maxWidth = '440px'; // standard single column width
  } else {
    // Show both columns
    if (adminColumn) adminColumn.style.display = 'block';
    modal.style.maxWidth = '700px';
  }

  switchAuthTab(mode);
}

// Replace closeAuth
function closeAuth() {
  document.getElementById('authOverlay').classList.remove('open');
  clearAuthErrors();
  // Clear admin fields
  const adminPassword = document.getElementById('adminPassword');
  if (adminPassword) adminPassword.value = '';
  document.getElementById('adminLoginError')?.classList.remove('show');
  
  // Reset auth context and ensure admin column is visible next time
  authContext = 'default';
  const overlay = document.getElementById('authOverlay');
  const modal = overlay.querySelector('.auth-modal');
  const adminColumn = overlay.querySelector('.admin-column');
  if (adminColumn) adminColumn.style.display = 'block';
  modal.style.maxWidth = '700px';
}

function switchAuthTab(mode) {
  authMode = mode;
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === mode));
  document.getElementById('loginForm').style.display = mode === 'login' ? 'block' : 'none';
  document.getElementById('signupForm').style.display = mode === 'signup' ? 'block' : 'none';
  clearAuthErrors();
}

function clearAuthErrors() {
  document.querySelectorAll('.auth-error').forEach(e => e.classList.remove('show'));
  document.querySelectorAll('.form-error').forEach(e => e.classList.remove('show'));
  document.querySelectorAll('.form-input').forEach(i => i.classList.remove('error'));
}

function showAuthError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.add('show'); }
}

// Firebase Auth functions (called from HTML)
async function handleLogin(e) {
  e.preventDefault();
  clearAuthErrors();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email) { showFieldError('loginEmail', 'loginEmailError', 'Email required'); return; }
  if (!password) { showFieldError('loginPassword', 'loginPasswordError', 'Password required'); return; }

  try {
    const result = await window.fsAuth.login(email, password);
    currentUser = result.user;
    window.currentUser = null;
    window.currentUser = result.user; 
    closeAuth();
    updateNavUser();
    const redirect = sessionStorage.getItem('redirectAfterLogin');
    if (redirect) {
      sessionStorage.removeItem('redirectAfterLogin');
      navigateTo(redirect);
    }
    showToast(`Welcome back, ${currentUser.displayName || email.split('@')[0]}!`, 'success');
  } catch (err) {
    showAuthError('loginError', getAuthErrorMsg(err.code));
  }
}

async function handleSignup(e) {
  e.preventDefault();
  clearAuthErrors();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const confirm = document.getElementById('signupConfirm').value;

  let valid = true;
  if (!name || name.length < 2) { showFieldError('signupName', 'signupNameError', 'Name must be at least 2 characters'); valid = false; }
  if (!email || !/\S+@\S+\.\S+/.test(email)) { showFieldError('signupEmail', 'signupEmailError', 'Valid email required'); valid = false; }
  if (!password || password.length < 8) { showFieldError('signupPassword', 'signupPasswordError', 'Password must be at least 8 characters'); valid = false; }
  if (password !== confirm) { showFieldError('signupConfirm', 'signupConfirmError', "Passwords don't match"); valid = false; }
  if (!valid) return;

  try {
    const result = await window.fsAuth.signup(email, password, name);
    currentUser = result.user;
    window.currentUser = null;
    window.currentUser = result.user; 
    closeAuth();
    updateNavUser();
    const redirect = sessionStorage.getItem('redirectAfterLogin');
    if (redirect === 'seller-dashboard') {
      // They intended to go to seller dashboard, but they are new, so go to registration
      sessionStorage.removeItem('redirectAfterLogin');
      navigateTo('seller-register');
    } else if (redirect) {
      sessionStorage.removeItem('redirectAfterLogin');
      navigateTo(redirect);
    }
    showToast(`Welcome to FarmSphere, ${name}!`, 'success');
  } catch (err) {
    showAuthError('signupError', getAuthErrorMsg(err.code));
  }
}

function handleSellerLogin() {
  // Store intent to redirect to seller dashboard after login
  sessionStorage.setItem('redirectAfterLogin', 'seller-dashboard');
  authContext = 'seller'; // set context to seller
  openAuth('login');
}


// Admin Login Handler
async function handleAdminLogin() {
  const password = document.getElementById('adminPassword').value.trim();
  const errorEl = document.getElementById('adminLoginError');
  if (!password) {
    if (errorEl) { errorEl.textContent = 'Please enter the admin password'; errorEl.classList.add('show'); }
    return;
  }
  try {
    const result = await window.fsAuth.login(ADMIN_FIXED_EMAIL, password);
    currentUser = result.user;
    window.currentUser = result.user;  // ← this line is critical
    closeAuth();
    updateNavUser();
    showToast('Welcome back, Admin!', 'success');
    navigateTo('admin');
    // Force admin check again (in case it didn't trigger)
    setTimeout(() => {
      if (window.checkAdminAccess) window.checkAdminAccess();
    }, 100);
  } catch (err) {
    const msg = getAuthErrorMsg(err.code) || 'Invalid admin password';
    if (errorEl) { errorEl.textContent = msg; errorEl.classList.add('show'); }
  }
}

async function handleLogout() {
  await window.fsAuth.logout();
  currentUser = null;
  window.currentUser = null;
  if (unsubscribeNotifications) unsubscribeNotifications();
  unsubscribeNotifications = null;
  updateNavUser();
  showToast('Logged out successfully');
  if (currentPage === 'sell' || currentPage === 'orders') navigateTo('home');
}

function showFieldError(inputId, errorId, msg) {
  document.getElementById(inputId)?.classList.add('error');
  const el = document.getElementById(errorId);
  if (el) { el.textContent = msg; el.classList.add('show'); }
}

function getAuthErrorMsg(code) {
  const msgs = {
    'auth/email-already-in-use': 'This email is already registered. Try logging in.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/weak-password': 'Password must be at least 8 characters.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/invalid-credential': 'Invalid email or password.',
  };
  return msgs[code] || 'Something went wrong. Please try again.';
}

function updateNavUser() {
  const loginBtn = document.getElementById('navLoginBtn');
  const userArea = document.getElementById('navUserArea');
  const userName = document.getElementById('navUserName');
  const sellerBtn = document.getElementById('becomeSellerBtn'); // get the button

  if (currentUser) {
    loginBtn.style.display = 'none';
    userArea.style.display = 'flex';
    const name = currentUser.displayName || currentUser.email.split('@')[0];
    userName.textContent = name.split(' ')[0];
    loadNotifications(); // load notifications when user logs in
    if (sellerBtn) sellerBtn.style.display = 'inline-flex'; // show button
  } else {
    loginBtn.style.display = '';
    userArea.style.display = 'none';
    if (sellerBtn) sellerBtn.style.display = 'none'; // hide button
  }
  updateCartBadge();
}


function listenForNotifications() {
  if (!currentUser) return;
  if (unsubscribeNotifications) unsubscribeNotifications();
  
  window.fsDB.listenUserNotifications(currentUser.uid, (notificationsData) => {
    notifications = notificationsData;
    updateNotificationBadge();
    // If notifications sidebar is open, refresh it
    if (document.getElementById('notificationsSidebar').classList.contains('open')) {
      renderNotifications();
    }
  }).then(unsub => {
    unsubscribeNotifications = unsub;
  }).catch(err => console.error('Notification listener error:', err));
}


function handleLogoClick() {
  // If user is logged in and is admin, go to admin panel, else go to home
  if (currentUser && currentUser.email === ADMIN_FIXED_EMAIL) {
    navigateTo('admin');
  } else {
    navigateTo('home');
  }
}


function goBack() {
  if (currentIndex > 0) {
    currentIndex--;
    navigateTo(navigationHistory[currentIndex]);
  } else {
    // If no history, go to home
    navigateTo('home');
  }
}


// ── Seller Registration ──
async function handleSellerRegister(e) {
  e.preventDefault();
  console.log('handleSellerRegister called');
  
  if (!currentUser) {
    console.log('No user logged in. Opening login modal.');
    openAuth('login');
    showToast('Please login first', 'info');
    return;
  }

  const name = document.getElementById('sellerName').value.trim();
  const mobile = document.getElementById('sellerMobile').value.trim();
  const email = document.getElementById('sellerEmail').value.trim();
  const city = document.getElementById('sellerCity').value.trim();
  const productType = document.getElementById('sellerProductType').value.trim();

  if (!name || !mobile || !email || !city || !productType) {
    showToast('Please fill all fields', 'error');
    return;
  }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Registering...';

  try {
    console.log('Adding seller with userId:', currentUser.uid);
    await window.fsDB.addSeller({
      userId: currentUser.uid,
      name,
      mobile,
      email,
      city,
      productType,
      createdAt: new Date().toISOString()
    });
    showToast('Registration successful!', 'success');
    navigateTo('seller-dashboard');
  } catch (err) {
    console.error('Registration error:', err);
    showToast('Registration failed: ' + (err.message || 'Unknown error'), 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Register & Continue';
  }
}

// ── Seller Add Product ──
async function handleSellerAddProduct(e) {
  e.preventDefault();
  if (!currentUser) { openAuth('login'); return; }

  const name = document.getElementById('sellerProdName').value.trim();
  const category = document.getElementById('sellerProdCategory').value;
  const price = parseFloat(document.getElementById('sellerProdPrice').value);
  const qty = parseFloat(document.getElementById('sellerProdQty').value);
  const unit = document.getElementById('sellerProdUnit').value;
  const description = document.getElementById('sellerProdDesc').value.trim();
  const location = document.getElementById('sellerProdLocation').value.trim();

  if (!name || !category || !price || !qty) {
    showToast('Please fill required fields', 'error');
    return;
  }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Listing...';

  try {
    await window.fsDB.addSellProduct({
      name,
      category,
      price,
      qty,
      unit,
      description,
      location,
      sellerId: currentUser.uid,
      sellerEmail: currentUser.email,
      sellerName: currentUser.displayName || 'Unknown',
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
    showToast('Product listed! Awaiting approval.', 'success');
    document.getElementById('sellerProductForm').reset();
    navigateTo('seller-dashboard');
    renderSellerDashboard(); 
  } catch (err) {
    console.error(err);
    showToast('Failed to list product', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Sell My Product';
  }
}


// ── Seller Add Waste Product ──
async function handleSellerAddWaste(e) {
  e.preventDefault();
  if (!currentUser) { openAuth('login'); return; }

  const crop = document.getElementById('wasteCrop').value.trim();
  const wasteType = document.getElementById('wasteType').value.trim();
  const methods = document.getElementById('wasteMethods').value.trim();
  const productName = document.getElementById('wasteProductName').value.trim();
  const price = parseFloat(document.getElementById('wastePrice').value);
  const ecoImpact = document.getElementById('wasteEcoImpact').value.trim();

  if (!crop || !wasteType) {
    showToast('Please fill crop and waste type', 'error');
    return;
  }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Listing...';

  try {
    await window.fsDB.addWasteProduct({
      crop,
      wasteType,
      reuseMethods: methods ? methods.split('\n').map(m => m.trim()).filter(m => m) : [],
      buyProduct: productName ? { name: productName, price: price || 0 } : null,
      ecoImpact,
      sellerId: currentUser.uid,
      sellerEmail: currentUser.email,
      status: 'pending', // if you want admin approval
      createdAt: new Date().toISOString(),
    });
    showToast('Waste product listed!', 'success');
    document.getElementById('sellerWasteForm').reset();
    navigateTo('seller-dashboard');
    renderSellerDashboard(); 
  } catch (err) {
    console.error(err);
    showToast('Failed to list waste product', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Sell My Product';
  }
}


// ── Render Seller Dashboard with product history ──
async function renderSellerDashboard() {
  if (!currentUser) {
    navigateTo('home');
    return;
  }

  const container = document.getElementById('sellerProductsList');
  if (!container) return;

  container.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading your products...</p></div>';

  try {
    // Fetch both regular and waste products for this seller
    const [regularProducts, wasteProducts] = await Promise.all([
      window.fsDB.getSellProductsBySeller(currentUser.uid),
      window.fsDB.getWasteProductsBySeller(currentUser.uid)
    ]);

    if (regularProducts.length === 0 && wasteProducts.length === 0) {
      container.innerHTML = '<div class="empty-state"><p>You haven’t listed any products yet.</p></div>';
      return;
    }

    // Combine and sort by date (most recent first)
    const allProducts = [
      ...regularProducts.map(p => ({ ...p, type: 'regular' })),
      ...wasteProducts.map(p => ({ ...p, type: 'waste' }))
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    let html = `
      <table class="admin-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Type</th>
            <th>Price</th>
            <th>Status</th>
            <th>Listed On</th>
          </tr>
        </thead>
        <tbody>
    `;

    allProducts.forEach(p => {
      const date = p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-IN') : 'N/A';
      const status = p.status || 'pending';
      const statusClass = status === 'approved' ? 'badge-success' : (status === 'rejected' ? 'badge-danger' : 'badge-warning');
      const productName = p.name || (p.buyProduct?.name) || p.crop || 'Unnamed';
      const price = p.price || (p.buyProduct?.price) || 0;
      const typeLabel = p.type === 'regular' ? 'Farm Product' : 'Waste Product';

      html += `
        <tr>
          <td>${productName}</td>
          <td>${typeLabel}</td>
          <td>₹${price}</td>
          <td><span class="badge ${statusClass}">${status}</span></td>
          <td>${date}</td>
        </tr>
      `;
    });

    html += '</tbody></table>';
    container.innerHTML = html;
  } catch (err) {
    console.error('Error loading seller products:', err);
    container.innerHTML = '<p class="error">Failed to load products.</p>';
  }
}

// ── Cart ──
function addToCart(product) {
  if (!currentUser) { openAuth('login'); showToast('Please login to continue', 'error'); return; }
  const existing = cart.find(i => i.id === product.id);
  if (existing) { existing.qty += 1; }
  else { cart.push({ ...product, qty: 1 }); }
  saveCart();
  updateCartBadge();
  showToast(`${product.name} Added to cart`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCartItems();
  updateCartBadge();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); renderCartItems(); }
  updateCartBadge();
}

function saveCart() {
  localStorage.setItem('fs_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartSidebar').classList.add('open');
  renderCartItems();
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartSidebar').classList.remove('open');
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">🛒</div><h3>Your cart is empty</h3><p>Add products to get started</p></div>`;
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        ${item.image ? `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.textContent='🌿'">` : '🌿'}
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toFixed(0)}</div>
        <div class="cart-qty">
          <button onclick="updateQty('${item.id}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty('${item.id}', 1)">+</button>
        </div>
      </div>
      <button class="cart-remove" onclick="removeFromCart('${item.id}')">🗑</button>
    </div>
  `).join('');
  document.getElementById('cartTotal').textContent = `₹${total.toFixed(0)}`;
}

function proceedToCheckout() {
  if (!currentUser) { closeCart(); openAuth('login'); return; }
  if (cart.length === 0) return;
  closeCart();
  openPaymentModal();
}

// ── Payment Modal ──
function openPaymentModal() {
  paymentStep = 1;
  pendingOrder = { items: [...cart], total: cart.reduce((s, i) => s + i.price * i.qty, 0) };
  document.getElementById('paymentModal').classList.add('open');
  renderPaymentStep();
}

function closePaymentModal() {
  document.getElementById('paymentModal').classList.remove('open');
  paymentStep = 1;
}

function renderPaymentStep() {
  const body = document.getElementById('paymentBody');
  const steps = ['Address', 'Payment', 'Confirm'];
  const stepsHtml = steps.map((s, i) => `
    <div class="payment-step ${paymentStep === i+1 ? 'active' : ''} ${paymentStep > i+1 ? 'done' : ''}">
      <span class="step-num">${paymentStep > i+1 ? '✓' : i+1}</span> ${s}
    </div>
    ${i < steps.length-1 ? '<div class="step-divider"></div>' : ''}
  `).join('');

  let content = '';
  if (paymentStep === 1) {
    content = `
      <div class="payment-steps">${stepsHtml}</div>
      <h4 style="margin-bottom:16px;font-family:var(--font-serif);color:var(--primary)">Delivery Address</h4>
      <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" id="pName" placeholder="Your full name" value="${currentUser?.displayName || ''}"></div>
      <div class="form-group"><label class="form-label">Mobile Number</label><input class="form-input" id="pMobile" placeholder="10-digit mobile number" type="tel"></div>
      <div class="form-group"><label class="form-label">Full Address</label><textarea class="form-textarea" id="pAddress" placeholder="House no, Street, Village/City..."></textarea></div>
      <div class="form-group"><label class="form-label">PIN Code</label><input class="form-input" id="pPin" placeholder="6-digit PIN code"></div>
    `;
  } else if (paymentStep === 2) {
    content = `
      <div class="payment-steps">${stepsHtml}</div>
      <h4 style="margin-bottom:16px;font-family:var(--font-serif);color:var(--primary)">Payment Method</h4>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${['UPI / Google Pay / PhonePe', 'Debit / Credit Card', 'Net Banking', 'Cash on Delivery'].map((m, i) => `
          <label style="display:flex;align-items:center;gap:12px;padding:14px;border:1.5px solid var(--border);border-radius:8px;cursor:pointer;" onclick="selectPayMethod(this)">
            <input type="radio" name="payMethod" value="${m}" ${i===0?'checked':''} style="accent-color:var(--primary)">
            <span style="font-weight:500;">${['📱','💳','🏦','💵'][i]} ${m}</span>
          </label>
        `).join('')}
      </div>
      <div id="upiSection" style="margin-top:16px;">
        <div class="form-group"><label class="form-label">UPI ID</label><input class="form-input" id="upiId" placeholder="yourname@upi"></div>
        <div style="background:var(--muted);border-radius:8px;padding:16px;text-align:center;margin-top:8px;">
          <div style="font-size:2rem;margin-bottom:8px;">📲</div>
          <p style="font-size:0.85rem;color:var(--muted-fg);">QR code will be shown here in production. This is a demo payment flow.</p>
        </div>
      </div>
      <div style="margin-top:20px;background:rgba(45,106,79,0.06);border:1px solid rgba(45,106,79,0.15);border-radius:8px;padding:14px;">
        <div style="font-weight:700;color:var(--primary);margin-bottom:8px;">Order Summary</div>
        ${pendingOrder.items.map(i => `<div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:4px;"><span>${i.name} × ${i.qty}</span><span>₹${(i.price*i.qty).toFixed(0)}</span></div>`).join('')}
        <div style="display:flex;justify-content:space-between;font-weight:700;margin-top:8px;padding-top:8px;border-top:1px solid var(--border);color:var(--primary)"><span>Total</span><span>₹${pendingOrder.total.toFixed(0)}</span></div>
      </div>
    `;
  } else if (paymentStep === 3) {
    content = `
      <div class="payment-steps">${stepsHtml}</div>
      <div style="text-align:center;padding:32px 0;">
        <div style="font-size:4rem;margin-bottom:16px;">🎉</div>
        <h3 style="font-family:var(--font-serif);color:var(--primary);font-size:1.5rem;margin-bottom:8px;">Order Confirmed!</h3>
        <p style="color:var(--muted-fg);margin-bottom:4px;">Your order has been placed successfully.</p>
        <p style="color:var(--muted-fg);font-size:0.875rem;">Order ID: #FS${Date.now().toString().slice(-6)}</p>
        <div style="background:var(--muted);border-radius:8px;padding:16px;margin-top:20px;text-align:left;">
          <p style="font-weight:600;margin-bottom:8px;">Estimated Delivery: 2-5 business days</p>
          <p style="font-size:0.85rem;color:var(--muted-fg);">You will receive an SMS confirmation on your registered mobile number.</p>
        </div>
      </div>
    `;
  }

  body.innerHTML = content;

  const footer = document.getElementById('paymentFooter');
  if (paymentStep === 1) {
    footer.innerHTML = `<button class="btn btn-outline" onclick="closePaymentModal()">Cancel</button><button class="btn btn-primary" onclick="nextPaymentStep()">Continue →</button>`;
  } else if (paymentStep === 2) {
    footer.innerHTML = `<button class="btn btn-outline" onclick="prevPaymentStep()">← Back</button><button class="btn btn-primary" onclick="placeOrder()">Place Order ₹${pendingOrder.total.toFixed(0)}</button>`;
  } else {
    footer.innerHTML = `<button class="btn btn-primary btn-full" onclick="closePaymentModal();navigateTo('orders')">View My Orders</button>`;
  }
}

function selectPayMethod(el) {
  const upiSection = document.getElementById('upiSection');
  const val = el.querySelector('input').value;
  if (upiSection) upiSection.style.display = val.includes('UPI') ? 'block' : 'none';
}

function nextPaymentStep() {
  const name = document.getElementById('pName')?.value?.trim();
  const mobile = document.getElementById('pMobile')?.value?.trim();
  const address = document.getElementById('pAddress')?.value?.trim();
  if (!name || !mobile || !address) { showToast('Please fill all required fields', 'error'); return; }
  pendingOrder.address = { name, mobile, address, pin: document.getElementById('pPin')?.value };
  paymentStep = 2;
  renderPaymentStep();
}

function prevPaymentStep() { paymentStep = 1; renderPaymentStep(); }

async function placeOrder() {
  try {
    const method = document.querySelector('input[name="payMethod"]:checked')?.value || 'UPI';
    const orderData = {
      userId: currentUser.uid,
      userEmail: currentUser.email,
      items: pendingOrder.items,
      total: pendingOrder.total,
      address: pendingOrder.address,
      paymentMethod: method,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    await window.fsDB.addOrder(orderData);
    cart = [];
    saveCart();
    updateCartBadge();
    paymentStep = 3;
    renderPaymentStep();
    showToast('Order placed successfully!', 'success');
  } catch (err) {
    showToast('Failed to place order. Please try again.', 'error');
    console.error(err);
  }
}

// ── Products ──
async function loadProducts() {
  console.log('loadProducts started');
  try {
    allProducts = await window.fsDB.getProducts();
    console.log('Fetched products from Firestore:', allProducts);
    if (allProducts.length === 0) {
      console.log('No products in Firestore, seeding...');
      for (const p of window.SEED_PRODUCTS) {
        await window.fsDB.addProduct({ ...p, createdAt: new Date().toISOString() });
      }
      allProducts = await window.fsDB.getProducts();
      console.log('After seeding, products:', allProducts);
    }
  } catch (e) {
    console.error('Error loading products, using seed fallback:', e);
    allProducts = window.SEED_PRODUCTS.map((p, i) => ({ ...p, id: 'seed-' + i }));
  }
  renderFeaturedProducts();
  if (currentPage === 'categories') renderProducts();
}

function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  const featured = allProducts.slice(0, 6);
  container.innerHTML = featured.map(p => productCardHTML(p)).join('');
}

function renderProducts() {
  const container = document.getElementById('productsGrid');
  if (!container) return;
  const filtered = currentCategory === 'All' ? allProducts
    : allProducts.filter(p => p.category === currentCategory);

  const search = document.getElementById('productSearch')?.value?.toLowerCase() || '';
  const results = search ? filtered.filter(p => p.name.toLowerCase().includes(search) || p.description?.toLowerCase().includes(search)) : filtered;

  if (results.length === 0) {
    container.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🔍</div><h3>No products found</h3><p>Try a different search or category</p></div>`;
    return;
  }
  container.innerHTML = results.map(p => productCardHTML(p)).join('');
}

function productCardHTML(p) {
  const imgContent = p.image
    ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML='🌿'">`
    : getCategoryEmoji(p.category);
  return `
    <div class="product-card">
      <div class="product-img">${imgContent}</div>
      <div class="product-body">
        <span class="product-category">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.description || ''}</p>
        <div class="product-price">₹${p.price} <span>per kg</span></div>
        <div class="product-actions">
          <button class="btn btn-outline btn-sm" onclick='addToCart(${JSON.stringify({id: p.id, name: p.name, price: p.price, image: p.image, category: p.category})})'>
            🛒 Add to Cart
          </button>
          <button class="btn btn-primary btn-sm" onclick='buyNow(${JSON.stringify({id: p.id, name: p.name, price: p.price, image: p.image, category: p.category})})'>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  `;
}

function getCategoryEmoji(cat) {
  const map = { Fruits: '🍎', Vegetables: '🥦', Flowers: '🌸', Herbs: '🌿', Grains: '🌾' };
  return map[cat] || '🌱';
}

function buyNow(product) {
  if (!currentUser) { openAuth('login'); showToast('Please login to continue', 'error'); return; }
  cart = [{ ...product, qty: 1 }];
  saveCart();
  updateCartBadge();
  openPaymentModal();
}

function setCategoryFilter(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.toggle('active', t.dataset.cat === cat));
  renderProducts();
}

// ── Articles ──
async function loadArticles() {
  try {
    allArticles = await window.fsDB.getArticles();
    if (allArticles.length === 0) {
      for (const a of window.SEED_ARTICLES) {
        await window.fsDB.addArticle({ ...a, createdAt: new Date().toISOString() });
      }
      allArticles = await window.fsDB.getArticles();
    }
  } catch (e) {
    allArticles = window.SEED_ARTICLES.map((a, i) => ({ ...a, id: 'seed-' + i }));
  }
  renderLearningPreview();
  if (currentPage === 'learning') renderArticles();
}

function renderLearningPreview() {
  const container = document.getElementById('learningPreview');
  if (!container) return;
  container.innerHTML = allArticles.slice(0, 3).map(a => articleCardHTML(a)).join('');
}

function renderArticles() {
  const container = document.getElementById('articlesGrid');
  if (!container) return;
  container.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading articles...</p></div>';
  setTimeout(() => {
    container.innerHTML = allArticles.map(a => articleCardHTML(a)).join('');
  }, 300);
}

function articleCardHTML(a) {
  const imgContent = a.image
    ? `<img src="${a.image}" alt="${a.title}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML='📖'">`
    : '📖';
  return `
    <div class="article-card" onclick="openArticle('${a.id}')">
      <div class="article-img">${imgContent}</div>
      <div class="article-body">
        <span class="article-tag">${a.tag || 'Farming'}</span>
        <h3 class="article-title">${a.title}</h3>
        <p class="article-desc">${a.description}</p>
      </div>
    </div>
  `;
}

function openArticle(id) {
  const article = allArticles.find(a => a.id === id);
  if (!article) return;
  const modal = document.getElementById('articleModal');
  document.getElementById('articleModalTitle').textContent = article.title;
  document.getElementById('articleModalBody').innerHTML = `
    ${article.image ? `<img src="${article.image}" alt="${article.title}" style="width:100%;height:240px;object-fit:cover;border-radius:8px;margin-bottom:16px;" onerror="this.style.display='none'">` : ''}
    <span class="article-tag">${article.tag || 'Farming'}</span>
    <p style="margin-top:12px;line-height:1.8;color:var(--muted-fg);">${article.description}</p>
    <div style="margin-top:16px;padding:16px;background:var(--muted);border-radius:8px;">
      <p style="font-size:0.85rem;color:var(--muted-fg);font-style:italic;">Full article content would be stored in Firestore. This is a preview of the article. Connect Firebase to load complete content.</p>
    </div>
  `;
  modal.classList.add('open');
}

function closeArticleModal() {
  document.getElementById('articleModal').classList.remove('open');
}

// ── Waste (Public) ──
async function renderWaste() {
  const container = document.getElementById('wasteGrid');
  if (!container) return;
  let wasteData;
  try {
    wasteData = await window.fsDB.getWasteContent();
    if (wasteData.length === 0) {
      // Fallback to seed data
      wasteData = window.SEED_WASTE.map((w, i) => ({ id: 'seed-' + i, ...w }));
    }
  } catch (e) {
    wasteData = window.SEED_WASTE.map((w, i) => ({ id: 'seed-' + i, ...w }));
  }
  container.innerHTML = wasteData.map(w => `
    <div class="waste-card">
      <div class="waste-card-header">
        <h4>♻️ ${w.crop} – ${w.wasteType}</h4>
      </div>
      <div class="waste-card-body">
        <p><strong style="color:var(--primary)">Reuse Methods:</strong></p>
        <ul style="padding-left:16px;margin-bottom:12px;">
          ${(w.reuseMethods || []).map(m => `<li style="font-size:0.85rem;color:var(--muted-fg);margin-bottom:4px;">${m}</li>`).join('')}
        </ul>
        <p style="font-size:0.8rem;color:var(--success);font-weight:600;">🌍 ${w.ecoImpact}</p>
        <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;padding:10px;background:var(--muted);border-radius:8px;">
          <div>
            <p style="font-size:0.8rem;font-weight:600;">${w.buyProduct?.name || ''}</p>
            <p style="color:var(--secondary);font-weight:700;">₹${w.buyProduct?.price || 0}</p>
          </div>
          <button class="btn btn-secondary btn-sm" onclick='addToCart({id:"waste-${w.crop}",name:"${w.buyProduct?.name || w.crop} Product",price:${w.buyProduct?.price || 0},image:"",category:"Waste Products"})'>
            Buy
          </button>
        </div>
      </div>
    </div>
  `).join('');

  const preview = document.getElementById('wastePreview');
  if (preview) {
    preview.innerHTML = wasteData.slice(0, 3).map(w => `
      <div class="waste-card">
        <div class="waste-card-header"><h4>♻️ ${w.crop}</h4></div>
        <div class="waste-card-body">
          <p>${(w.reuseMethods || [])[0] || ''}</p>
          <p style="font-size:0.8rem;color:var(--success);">🌍 ${w.ecoImpact}</p>
        </div>
      </div>
    `).join('');
  }
}

// ── Orders ──
async function renderOrders() {
  const container = document.getElementById('ordersContainer');
  if (!container) return;
  if (!currentUser) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">🔒</div><h3>Login to view orders</h3><button class="btn btn-primary" style="margin-top:16px" onclick="openAuth('login')">Login</button></div>`;
    return;
  }
  container.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading orders...</p></div>';
  try {
    const orders = await window.fsDB.getUserOrders(currentUser.uid);
    if (orders.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">📦</div><h3>No orders yet</h3><p>Start shopping to see your orders here</p><button class="btn btn-primary" style="margin-top:16px" onclick="navigateTo('categories')">Browse Products</button></div>`;
      return;
    }
    container.innerHTML = orders.map(o => `
      <div class="order-card">
        <div class="order-header">
          <span class="order-id">Order #${o.id?.slice(-6) || 'N/A'}</span>
          <span class="badge badge-success">${o.status || 'Confirmed'}</span>
          <span class="order-date">${new Date(o.createdAt).toLocaleDateString('en-IN')}</span>
        </div>
        <div class="order-items-list">
          ${(o.items || []).map(i => `<div class="order-item-row"><span>${i.name} × ${i.qty}</span><span>₹${(i.price * i.qty).toFixed(0)}</span></div>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="order-total">Total: ₹${o.total?.toFixed(0) || 0}</span>
          <span style="font-size:0.8rem;color:var(--muted-fg);">${o.paymentMethod || ''}</span>
        </div>
      </div>
    `).join('');
  } catch (e) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><h3>Could not load orders</h3><p>Please check your connection</p></div>`;
  }
}

// ── Sell Product ──
function checkSellAuth() {
  const authWall = document.getElementById('sellAuthWall');
  const sellForm = document.getElementById('sellFormContainer');
  if (currentUser) {
    authWall.style.display = 'none';
    sellForm.style.display = 'block';
  } else {
    authWall.style.display = 'block';
    sellForm.style.display = 'none';
  }
}

function handleImageUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const preview = document.getElementById('imagePreview');
  const reader = new FileReader();
  reader.onload = (e) => { preview.src = e.target.result; preview.classList.add('show'); };
  reader.readAsDataURL(file);
}

async function handleSellSubmit(e) {
  e.preventDefault();
  console.log('handleSellSubmit started');
  if (!currentUser) { openAuth('login'); return; }

  const name = document.getElementById('sellName').value.trim();
  const category = document.getElementById('sellCategory').value;
  const price = parseFloat(document.getElementById('sellPrice').value);
  const qty = parseFloat(document.getElementById('sellQty').value);
  const unit = document.getElementById('sellUnit').value;
  const description = document.getElementById('sellDesc').value.trim();

  console.log('Form values:', { name, category, price, qty, unit, description });

  if (!name || !category || !price || !qty) {
    console.log('Validation failed');
    showToast('Please fill all required fields', 'error');
    return;
  }

  const btn = document.getElementById('sellSubmitBtn');
  btn.disabled = true;
  btn.textContent = 'Listing product...';

  try {
    console.log('Attempting to add sell product to Firestore');
    await window.fsDB.addSellProduct({
      name,
      category,
      price,
      qty,
      unit,
      description,
      image: '',
      sellerId: currentUser.uid,
      sellerEmail: currentUser.email,
      sellerName: currentUser.displayName || 'Unknown',
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
    console.log('Product added successfully');
    showToast('Product listed successfully! It will be reviewed by admin.', 'success');
    document.getElementById('sellProductForm').reset();
  } catch (err) {
    console.error('Error in handleSellSubmit:', err);
    showToast('Failed to list product. Please try again.', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'List My Product';
  }
}

// ── Admin ──
let adminCurrentSection = 'overview';

function switchAdminSection(section) {
  adminCurrentSection = section;
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById(`admin-${section}`)?.classList.add('active');
  document.querySelector(`[data-admin="${section}"]`)?.classList.add('active');

  if (section === 'overview') loadAdminOverview();
  if (section === 'products') loadAdminProducts();
  if (section === 'articles') loadAdminArticles();
  if (section === 'orders') loadAdminOrders();
  if (section === 'sell-products') loadAdminSellProducts();
  if (section === 'waste') loadAdminWaste();
  if (section === 'customers') loadAdminCustomers();
}

async function loadAdminOverview() {
  try {
    const [products, orders, articles] = await Promise.all([
      window.fsDB.getProducts(),
      window.fsDB.getAllOrders(),
      window.fsDB.getArticles(),
    ]);
    const revenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    document.getElementById('statProducts').textContent = products.length;
    document.getElementById('statOrders').textContent = orders.length;
    document.getElementById('statRevenue').textContent = `₹${revenue.toFixed(0)}`;
    document.getElementById('statArticles').textContent = articles.length;
  } catch (e) { console.error(e); }
}

async function loadAdminProducts() {
  const container = document.getElementById('adminProductsTable');
  if (!container) return;
  try {
    const products = await window.fsDB.getProducts();
    container.innerHTML = `
      <table class="admin-table">
        <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
        <tbody>
          ${products.map(p => `
            <tr>
              <td>${p.name}</td>
              <td><span class="badge badge-primary">${p.category}</span></td>
              <td>₹${p.price}/kg</td>
              <td>${p.stock || 0} kg</td>
              <td>
                <button class="btn btn-sm btn-outline" onclick="editProduct('${p.id}')">Edit</button>
                <button class="btn btn-sm btn-danger" style="margin-left:4px" onclick="deleteProduct('${p.id}')">Delete</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (e) { container.innerHTML = '<p>Error loading products</p>'; }
}

async function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  await window.fsDB.deleteProduct(id);
  allProducts = allProducts.filter(p => p.id !== id);
  loadAdminProducts();
  showToast('Product deleted', 'success');
}

// Fixed: openAddProductModal now correctly resets product modal fields, not waste modal.
function openAddProductModal() {
  // Reset form fields
  document.getElementById('apName').value = '';
  document.getElementById('apCategory').value = '';
  document.getElementById('apPrice').value = '';
  document.getElementById('apStock').value = '100';
  document.getElementById('apDesc').value = '';
  document.getElementById('apImage').value = '';
  document.getElementById('apId').value = '';
  document.getElementById('addProductModal').classList.add('open');
}

function closeAddProductModal() {
  document.getElementById('addProductModal').classList.remove('open');
  document.getElementById('addProductForm').reset();
  document.getElementById('apId').value = ''; // Clear hidden id
}

// Updated handleAddProduct to support edit
async function handleAddProduct(e) {
  e.preventDefault();
  const id = document.getElementById('apId').value;
  const data = {
    name: document.getElementById('apName').value.trim(),
    category: document.getElementById('apCategory').value,
    price: parseFloat(document.getElementById('apPrice').value),
    stock: parseInt(document.getElementById('apStock').value) || 0,
    description: document.getElementById('apDesc').value.trim(),
    image: document.getElementById('apImage').value.trim(),
  };
  try {
    if (id) {
      // Update existing product
      await window.fsDB.updateProduct(id, data);
      // Update local allProducts
      const index = allProducts.findIndex(p => p.id === id);
      if (index !== -1) allProducts[index] = { ...allProducts[index], ...data };
      showToast('Product updated!', 'success');
    } else {
      // Add new product
      data.createdAt = new Date().toISOString();
      await window.fsDB.addProduct(data);
      allProducts = await window.fsDB.getProducts(); // refresh
      showToast('Product added!', 'success');
    }
    closeAddProductModal();
    loadAdminProducts(); // refresh admin table
  } catch (e) {
    showToast('Failed to save product', 'error');
    console.error(e);
  }
}

// Edit product function (moved from inline script)
async function editProduct(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;
  document.getElementById('apName').value = product.name;
  document.getElementById('apCategory').value = product.category;
  document.getElementById('apPrice').value = product.price;
  document.getElementById('apStock').value = product.stock || 0;
  document.getElementById('apDesc').value = product.description || '';
  document.getElementById('apImage').value = product.image || '';
  document.getElementById('apId').value = id;
  document.getElementById('addProductModal').classList.add('open');
}


async function loadAdminOrders() {
  const container = document.getElementById('adminOrdersTable');
  if (!container) return;
  try {
    const orders = await window.fsDB.getAllOrders();
    container.innerHTML = `
      <table class="admin-table">
        <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${orders.map(o => `
            <tr>
              <td>#${o.id?.slice(-6)}</td>
              <td style="font-size:0.8rem">${o.userEmail || ''}</td>
              <td>${(o.items||[]).length} items</td>
              <td>₹${o.total?.toFixed(0)||0}</td>
              <td><span class="badge ${o.status==='cancelled'?'badge-danger':'badge-success'}">${o.status||'confirmed'}</span></td>
              <td>
                ${o.status !== 'cancelled' ? `<button class="btn btn-sm btn-danger" onclick="cancelOrder('${o.id}')">Cancel</button>` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (e) { container.innerHTML = '<p>Error loading orders</p>'; }
}


async function cancelOrder(id) {
  if (!confirm('Cancel this order?')) return;
  await window.fsDB.updateOrderStatus(id, 'cancelled');
  loadAdminOrders();
  showToast('Order cancelled', 'success');
}

async function loadAdminArticles() {
  const container = document.getElementById('adminArticlesTable');
  if (!container) return;
  try {
    const articles = await window.fsDB.getArticles();
    container.innerHTML = `
      <table class="admin-table">
        <thead><tr><th>Title</th><th>Tag</th><th>Actions</th></tr></thead>
        <tbody>
          ${articles.map(a => `
            <tr>
              <td>${a.title}</td>
              <td><span class="badge badge-primary">${a.tag||'Farming'}</span></td>
              <td>
                <button class="btn btn-sm btn-danger" onclick="deleteArticle('${a.id}')">Delete</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (e) { container.innerHTML = '<p>Error loading articles</p>'; }
}

async function deleteArticle(id) {
  if (!confirm('Delete this article?')) return;
  await window.fsDB.deleteArticle(id);
  allArticles = allArticles.filter(a => a.id !== id);
  loadAdminArticles();
  showToast('Article deleted', 'success');
}

async function loadAdminSellProducts() {
  const container = document.getElementById('adminSellTable');
  if (!container) return;
  try {
    const items = await window.fsDB.getSellProducts();
    container.innerHTML = `
      <table class="admin-table">
        <thead><tr><th>Product</th><th>Seller</th><th>Price</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${items.map(i => `
            <tr>
              <td>${i.name}</td>
              <td style="font-size:0.8rem">${i.sellerName||''}</td>
              <td>₹${i.price}</td>
              <td>${i.category}</td>
              <td><span class="badge ${i.status==='approved'?'badge-success':i.status==='rejected'?'badge-danger':'badge-warning'}">${i.status}</span></td>
              <td style="display:flex;gap:4px;">
                ${i.status==='pending'?`<button class="btn btn-sm btn-primary" onclick="approveSellProduct('${i.id}')">Approve</button><button class="btn btn-sm btn-danger" onclick="rejectSellProduct('${i.id}')">Reject</button>`:''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (e) { container.innerHTML = '<p>Error loading data</p>'; }
}

async function approveSellProduct(id) {
  await window.fsDB.updateSellProductStatus(id, 'approved');
  // Create notification for seller
  const product = await window.fsDB.getSellProductById(id);
  if (product && product.sellerId) {
    const productName = product.name || 'Product';
    await window.fsDB.addNotification({
      userId: product.sellerId,
      message: `Your product "${productName}" has been approved`,
      type: 'approval',
      read: false,
      createdAt: new Date().toISOString(),
    });
  }
  loadAdminSellProducts();
  showToast('Product approved!', 'success');
}

async function rejectSellProduct(id) {
  await window.fsDB.updateSellProductStatus(id, 'rejected');
  const product = await window.fsDB.getSellProductById(id);
  if (product && product.sellerId) {
    const productName = product.name || 'Product';
    await window.fsDB.addNotification({
      userId: product.sellerId,
      message: `Your product "${productName}" has been rejected`,
      type: 'rejection',
      read: false,
      createdAt: new Date().toISOString(),
    });
  }
  loadAdminSellProducts();
  showToast('Product rejected');
}

// ── Notifications ──
async function loadNotifications() {
  if (!currentUser) return;
  try {
    notifications = await window.fsDB.getUserNotifications(currentUser.uid);
    updateNotificationBadge();
  } catch (err) {
    console.error(err);
  }
}

function updateNotificationBadge() {
  const badge = document.getElementById('notificationBadge');
  if (!badge) return;
  const unread = notifications.filter(n => !n.read).length;
  if (unread > 0) {
    badge.textContent = unread;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

// Open notifications sidebar
function openNotifications() {
  const overlay = document.getElementById('notificationsOverlay');
  const sidebar = document.getElementById('notificationsSidebar');
  if (!overlay || !sidebar) {
    console.error('Notifications sidebar elements not found');
    showToast('Notifications not available', 'error');
    return;
  }
  overlay.classList.add('open');
  sidebar.classList.add('open');
  renderNotifications();
}

// Close notifications sidebar
function closeNotifications() {
  const overlay = document.getElementById('notificationsOverlay');
  const sidebar = document.getElementById('notificationsSidebar');
  if (overlay) overlay.classList.remove('open');
  if (sidebar) sidebar.classList.remove('open');
}

// Render notifications list
function renderNotifications() {
  const container = document.getElementById('notificationsList');
  if (!container) return;

  if (!notifications || notifications.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">🔔</div><h3>No notifications</h3><p>You're all caught up!</p></div>`;
    return;
  }

  let html = '';
  notifications.forEach(n => {
    const date = n.createdAt ? new Date(n.createdAt).toLocaleString() : '';
    const unreadClass = n.read ? '' : 'unread';
    html += `
      <div class="cart-item notification-item ${unreadClass}" data-id="${n.id}" onclick="markNotificationRead('${n.id}')" style="cursor:pointer; ${n.read ? 'opacity:0.7;' : ''}">
        <div style="flex:1;">
          <div style="font-weight:600;">${n.message}</div>
          <div style="font-size:0.8rem; color:var(--muted-fg);">${date}</div>
        </div>
        ${!n.read ? '<span style="color:var(--primary); font-size:0.7rem;">New</span>' : ''}
      </div>
    `;
  });

  container.innerHTML = html;
}

// Mark a single notification as read
async function markNotificationRead(id) {
  try {
    await window.fsDB.markNotificationRead(id);
    // Update local array
    const notif = notifications.find(n => n.id === id);
    if (notif) notif.read = true;
    updateNotificationBadge();
    renderNotifications(); // re-render to update style
  } catch (err) {
    console.error('Error marking notification as read:', err);
  }
}

// Mark all notifications as read
async function markAllNotificationsRead() {
  try {
    const unread = notifications.filter(n => !n.read);
    await Promise.all(unread.map(n => window.fsDB.markNotificationRead(n.id)));
    // Update local array
    notifications.forEach(n => n.read = true);
    updateNotificationBadge();
    renderNotifications();
    showToast('All notifications marked as read', 'success');
  } catch (err) {
    console.error('Error marking all as read:', err);
  }
}



// Clear all notifications for current user
async function clearAllNotifications() {
  if (!currentUser) return;
  if (!confirm('Are you sure you want to delete all notifications? This action cannot be undone.')) return;

  try {
    // Fetch all notifications (already in `notifications` array)
    if (notifications.length === 0) {
      showToast('No notifications to clear', 'info');
      return;
    }

    // Delete each notification
    await Promise.all(notifications.map(n => window.fsDB.deleteNotification(n.id)));

    // Clear local array and update UI
    notifications = [];
    updateNotificationBadge();
    renderNotifications();
    showToast('All notifications cleared', 'success');
  } catch (err) {
    console.error('Error clearing notifications:', err);
    showToast('Failed to clear notifications', 'error');
  }
}

// ── Waste Management (Admin) ──
function openAddWasteModal() {
  document.getElementById('wasteModalTitle').textContent = '+ Add Waste Idea';
  document.getElementById('wasteId').value = '';
  document.getElementById('wasteCrop').value = '';
  document.getElementById('wasteType').value = '';
  document.getElementById('wasteMethods').value = '';
  document.getElementById('wasteProductName').value = '';
  document.getElementById('wasteProductPrice').value = '';
  document.getElementById('wasteEcoImpact').value = '';
  document.getElementById('addWasteModal').classList.add('open');
}

function closeAddWasteModal() {
  document.getElementById('addWasteModal').classList.remove('open');
}

async function handleAddWaste(e) {
  e.preventDefault();
  const id = document.getElementById('wasteId').value;
  const methods = document.getElementById('wasteMethods').value.split('\n').map(m => m.trim()).filter(m => m);
  const data = {
    crop: document.getElementById('wasteCrop').value.trim(),
    wasteType: document.getElementById('wasteType').value.trim(),
    reuseMethods: methods,
    buyProduct: {
      name: document.getElementById('wasteProductName').value.trim(),
      price: parseFloat(document.getElementById('wasteProductPrice').value)
    },
    ecoImpact: document.getElementById('wasteEcoImpact').value.trim(),
  };
  try {
    if (id) {
      // Update
      await window.fsDB.updateWasteContent(id, data);
      showToast('Waste idea updated!', 'success');
    } else {
      // Add new
      await window.fsDB.addWasteContent(data);
      showToast('Waste idea added!', 'success');
    }
    closeAddWasteModal();
    loadAdminWaste(); // refresh admin table
  } catch (e) {
    showToast('Failed to save waste idea', 'error');
    console.error(e);
  }
}

async function loadAdminWaste() {
  const container = document.getElementById('adminWasteTable');
  if (!container) return;
  container.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading...</p></div>';
  try {
    let wasteData = await window.fsDB.getWasteContent();
    // If empty, use seed data as fallback (but we'll also seed if needed)
    if (wasteData.length === 0 && window.SEED_WASTE) {
      for (const w of window.SEED_WASTE) {
        await window.fsDB.addWasteContent(w);
      }
      wasteData = await window.fsDB.getWasteContent();
    }
    container.innerHTML = `
      <table class="admin-table">
        <thead><tr><th>Crop</th><th>Waste Type</th><th>Product</th><th>Price</th><th>Actions</th></tr></thead>
        <tbody>
          ${wasteData.map(w => `
            <tr>
              <td>${w.crop}</td>
              <td>${w.wasteType}</td>
              <td>${w.buyProduct?.name || ''}</td>
              <td>₹${w.buyProduct?.price || 0}</td>
              <td>
                <button class="btn btn-sm btn-outline" onclick="editWaste('${w.id}')">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteWaste('${w.id}')">Delete</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } catch (e) {
    container.innerHTML = '<p>Error loading waste data</p>';
    console.error(e);
  }
}

async function editWaste(id) {
  try {
    const wasteData = await window.fsDB.getWasteContent();
    const item = wasteData.find(w => w.id === id);
    if (!item) return;
    document.getElementById('wasteModalTitle').textContent = 'Edit Waste Idea';
    document.getElementById('wasteId').value = item.id;
    document.getElementById('wasteCrop').value = item.crop || '';
    document.getElementById('wasteType').value = item.wasteType || '';
    document.getElementById('wasteMethods').value = (item.reuseMethods || []).join('\n');
    document.getElementById('wasteProductName').value = item.buyProduct?.name || '';
    document.getElementById('wasteProductPrice').value = item.buyProduct?.price || '';
    document.getElementById('wasteEcoImpact').value = item.ecoImpact || '';
    document.getElementById('addWasteModal').classList.add('open');
  } catch (e) {
    showToast('Failed to load waste idea', 'error');
  }
}

async function deleteWaste(id) {
  if (!confirm('Delete this waste idea?')) return;
  try {
    await window.fsDB.deleteWasteContent(id);
    loadAdminWaste();
    showToast('Waste idea deleted', 'success');
  } catch (e) {
    showToast('Failed to delete', 'error');
  }
}

// ── Customer Monitoring ──
async function loadAdminCustomers() {
  const container = document.getElementById('adminCustomersTable');
  if (!container) return;
  container.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading...</p></div>';
  try {
    const [orders, sellProducts] = await Promise.all([
      window.fsDB.getAllOrders(),
      window.fsDB.getSellProducts()
    ]);
    // Build a map of email -> { orderCount, sellCount }
    const userMap = new Map();
    orders.forEach(o => {
      if (o.userEmail) {
        const entry = userMap.get(o.userEmail) || { orderCount: 0, sellCount: 0 };
        entry.orderCount++;
        userMap.set(o.userEmail, entry);
      }
    });
    sellProducts.forEach(s => {
      if (s.sellerEmail) {
        const entry = userMap.get(s.sellerEmail) || { orderCount: 0, sellCount: 0 };
        entry.sellCount++;
        userMap.set(s.sellerEmail, entry);
      }
    });
    const users = Array.from(userMap.entries()).map(([email, counts]) => ({ email, ...counts }));
    if (users.length === 0) {
      container.innerHTML = '<div class="empty-state"><p>No customer activity yet.</p></div>';
      return;
    }
    container.innerHTML = `
      <table class="admin-table">
        <thead><tr><th>Email</th><th>Orders Placed</th><th>Products Listed</th></tr></thead>
        <tbody>
          ${users.map(u => `<tr><td>${u.email}</td><td>${u.orderCount}</td><td>${u.sellCount}</td></tr>`).join('')}
        </tbody>
      </table>
    `;
  } catch (e) {
    container.innerHTML = '<p>Error loading customer data</p>';
    console.error(e);
  }
}

// ── Init ──
window.addEventListener('firebase-ready', () => {
  loadProducts();
  loadArticles();
});

// Expose globals
window.navigateTo = navigateTo;
window.updateNavUser = updateNavUser;
window.renderOrders = renderOrders;
window.loadProducts = loadProducts;
window.openAuth = openAuth;
window.closeAuth = closeAuth;
window.switchAuthTab = switchAuthTab;
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.handleLogout = handleLogout;
window.openCart = openCart;
window.closeCart = closeCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.proceedToCheckout = proceedToCheckout;
window.closePaymentModal = closePaymentModal;
window.nextPaymentStep = nextPaymentStep;
window.prevPaymentStep = prevPaymentStep;
window.placeOrder = placeOrder;
window.selectPayMethod = selectPayMethod;
window.setCategoryFilter = setCategoryFilter;
window.buyNow = buyNow;
window.openArticle = openArticle;
window.closeArticleModal = closeArticleModal;
window.checkSellAuth = checkSellAuth;
window.handleImageUpload = handleImageUpload;
window.handleSellSubmit = handleSellSubmit;
window.switchAdminSection = switchAdminSection;
window.openAddProductModal = openAddProductModal;
window.closeAddProductModal = closeAddProductModal;
window.handleAddProduct = handleAddProduct;
window.editProduct = editProduct;           // newly exposed
window.deleteProduct = deleteProduct;
window.cancelOrder = cancelOrder;
window.deleteArticle = deleteArticle;
window.approveSellProduct = approveSellProduct;
window.rejectSellProduct = rejectSellProduct;
window.loadAdminSellProducts = loadAdminSellProducts;
// New admin functions
window.openAddWasteModal = openAddWasteModal;
window.closeAddWasteModal = closeAddWasteModal;
window.handleAddWaste = handleAddWaste;
window.editWaste = editWaste;
window.deleteWaste = deleteWaste;
window.loadAdminWaste = loadAdminWaste;
window.loadAdminCustomers = loadAdminCustomers;
window.handleAdminLogin = handleAdminLogin;
window.handleLogoClick = handleLogoClick;
window.handleSellerRegister = handleSellerRegister;
window.handleSellerAddProduct = handleSellerAddProduct;
window.handleSellerAddWaste = handleSellerAddWaste;
window.openNotifications = openNotifications;
window.goBack = goBack;
window.openNotifications = openNotifications;
window.closeNotifications = closeNotifications;
window.markNotificationRead = markNotificationRead;
window.markAllNotificationsRead = markAllNotificationsRead;
window.clearAllNotifications = clearAllNotifications;