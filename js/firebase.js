// ========== Firebase DB & Storage Wrappers ==========
// Using Firebase v10 CDN (compat mode for simplicity)

(function () {
  // These will be set after Firebase initializes
  let _db, _auth, _storage;

  // ── Auth Wrapper ──
  window.fsAuth = {
    async login(email, password) {
      const { signInWithEmailAndPassword } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
      return signInWithEmailAndPassword(_auth, email, password);
    },
    async signup(email, password, name) {
      const { createUserWithEmailAndPassword, updateProfile } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
      const result = await createUserWithEmailAndPassword(_auth, email, password);
      await updateProfile(result.user, { displayName: name });
      return result;
    },
    async logout() {
      const { signOut } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
      return signOut(_auth);
    }
  };

  // ── DB Wrapper ──
  window.fsDB = {
    // Products
    async getProducts() {
      const { collection, getDocs, query, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'products'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },
    async addProduct(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'products'), data);
    },
    async updateProduct(id, data) {
      const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return updateDoc(doc(_db, 'products', id), data);
    },
    async deleteProduct(id) {
      const { doc, deleteDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return deleteDoc(doc(_db, 'products', id));
    },

    // Articles
    async getArticles() {
      const { collection, getDocs, query, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'articles'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },
    async addArticle(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'articles'), data);
    },
    async deleteArticle(id) {
      const { doc, deleteDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return deleteDoc(doc(_db, 'articles', id));
    },
    async updateArticle(id, data) {
      const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return updateDoc(doc(_db, 'articles', id), data);
    },

    // Orders
    async addOrder(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'orders'), data);
    },
    async getUserOrders(userId) {
      const { collection, getDocs, query, where } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'orders'), where('userId', '==', userId));
      const snap = await getDocs(q);
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      return docs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    async getAllOrders() {
      const { collection, getDocs, query, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'orders'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },
    async updateOrderStatus(id, status) {
      const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return updateDoc(doc(_db, 'orders', id), { status });
    },

    // Sell Products (user submissions)
    async addSellProduct(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'sell_products'), data);
    },
    async getSellProducts() {
      const { collection, getDocs, query, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'sell_products'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },
    async updateSellProductStatus(id, status) {
      const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return updateDoc(doc(_db, 'sell_products', id), { status });
    },

    // Waste content
    async getWasteContent() {
      const { collection, getDocs } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const snap = await getDocs(collection(_db, 'waste_content'));
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },
    async addWasteContent(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'waste_content'), data);
    },
    // NEW: Update waste content
    async updateWasteContent(id, data) {
      const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return updateDoc(doc(_db, 'waste_content', id), data);
    },
    async deleteWasteContent(id) {
      const { doc, deleteDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return deleteDoc(doc(_db, 'waste_content', id));
    },

    // Sellers collection
    
    async addSeller(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'sellers'), data);
    },

    async getSellerByUserId(userId) {
      const { collection, getDocs, query, where } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'sellers'), where('userId', '==', userId));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }))[0];
    },

    // Waste Products collection (seller listings)
    async addWasteProduct(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'wasteProducts'), data);
    },
    async getWasteProducts() {
      const { collection, getDocs, query, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'wasteProducts'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },
    async updateWasteProductStatus(id, status) {
      const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return updateDoc(doc(_db, 'wasteProducts', id), { status });
    },

    // Notifications collection
    async addNotification(data) {
      const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return addDoc(collection(_db, 'notifications'), data);
    },
    async getUserNotifications(userId) {
      const { collection, getDocs, query, where, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'notifications'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },

    async listenUserNotifications(userId, callback) {
      const { collection, query, where, onSnapshot, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'notifications'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
      return onSnapshot(q, (snapshot) => {
        const notifications = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        callback(notifications);
      });
    },
    async markNotificationRead(id) {
      const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return updateDoc(doc(_db, 'notifications', id), { read: true });
    },
    async deleteNotification(id) {
      const { doc, deleteDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      return deleteDoc(doc(_db, 'notifications', id));
    },

  
    // Helper to get a single sell product by id (for notifications)
    async getSellProductById(id) {
      const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const snap = await getDoc(doc(_db, 'sell_products', id));
      return snap.exists() ? { id: snap.id, ...snap.data() } : null;
    },

    // Get sell products by seller ID
    async getSellProductsBySeller(sellerId) {
      const { collection, getDocs, query, where, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'sell_products'), where('sellerId', '==', sellerId), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },

    // Get waste products by seller ID
    async getWasteProductsBySeller(sellerId) {
      const { collection, getDocs, query, where, orderBy } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
      const q = query(collection(_db, 'wasteProducts'), where('sellerId', '==', sellerId), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    },
  };

  // ── Storage Wrapper ──
  window.fsStorage = {
    async uploadImage(file, path) {
      const { ref, uploadBytes, getDownloadURL } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js");
      const storageRef = ref(_storage, path);
      const snapshot = await uploadBytes(storageRef, file);
      return getDownloadURL(snapshot.ref);
    }
  };


  

  // ── Initialize Firebase ──
  async function initFirebase() {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js");
    const { getAuth, onAuthStateChanged } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
    const { getFirestore } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
    const { getStorage } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js");

    // ⚠️ REPLACE with your Firebase project config
    const firebaseConfig = {
      apiKey: "AIzaSyAPMBIFxtpZ_ah5Ct0iC0XFiL42lvX-bcw",
      authDomain: "farmsphere-app.firebaseapp.com",
      projectId: "farmsphere-app",
      storageBucket: "farmsphere-app.firebasestorage.app",
      messagingSenderId: "1077493755034",
      appId: "1:1077493755034:web:dbd589600ed150f1e7c323"
    };

    const app = initializeApp(firebaseConfig);
    _auth = getAuth(app);
    _db = getFirestore(app);
    _storage = getStorage(app);

    window.ADMIN_EMAIL = "admin@farmsphere.com"; // Change to your admin email

    // Auth state listener
    onAuthStateChanged(_auth, (user) => {
      window.currentUser = user;
      if (typeof window.updateNavUser === 'function') window.updateNavUser();
      if (user && window.currentPage === 'orders') window.renderOrders();
      if (user && window.currentPage === 'sell') window.checkSellAuth();

      // Admin check
      const adminPage = document.getElementById('page-admin');
      if (adminPage && adminPage.classList.contains('active')) {
        checkAdminAccess();
      }
    });

    console.log('Firebase initialized successfully');
    window.dispatchEvent(new Event('firebase-ready'));
  }

  function checkAdminAccess() {
    const user = window.currentUser;
    const adminContent = document.getElementById('adminContent');
    const adminGate = document.getElementById('adminGate');
    if (user && user.email === window.ADMIN_EMAIL) {
      if (adminContent) adminContent.style.display = 'flex';
      if (adminGate) adminGate.style.display = 'none';
      if (typeof window.switchAdminSection === 'function') window.switchAdminSection('overview');
    } else {
      if (adminContent) adminContent.style.display = 'none';
      if (adminGate) adminGate.style.display = 'block';
    }
  }

  window.checkAdminAccess = checkAdminAccess;

  initFirebase().catch(err => {
    console.error('Firebase init failed:', err);
    // App still works with local seed data
    window.dispatchEvent(new Event('firebase-ready'));
  });
})();