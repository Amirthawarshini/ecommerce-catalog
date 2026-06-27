const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const page = ref("shop"); // 'shop', 'cart', 'wishlist', 'checkout', 'receipt'
    const search = ref("");
    const category = ref("All");

    // --- REALISTIC PAYMENT STATES ---
    const paymentMethod = ref("UPI"); // 'UPI', 'CARD', or 'COD'
    const paymentStatus = ref("idle"); // 'idle', 'processing', 'success', 'failed'
    
    // Form Inputs
    const upiId = ref("");
    const cardNumber = ref("");
    const cardExpiry = ref("");
    const cardCvv = ref("");
    
    // Completed Order Storage
    const placementReceipt = ref(null);

    const cart = ref([]);
    const wishlist = ref([]);
    const products = ref([
      {
        id: 501,
        name: "Grip Gel Pen Set",
        category: "Pens",
        price: 129,
        image: "https://m.media-amazon.com/images/I/71K5MrNAZIL._AC_UF1000,1000_QL80_.jpg" // Uses your first uploaded file name
      },
      {
        id: 502,
        name: "Patterned Pencil",
        category: "Pens",
        price: 140,
        image: "https://i.pinimg.com/236x/26/c3/34/26c334b63d147524056259339f6a7074.jpg" // Uses your second uploaded file name
      },
      {
        id: 503,
        name: "Sticker Books",
        category: "Books",
        price: 399,
        image: "https://www.uniseoul.in/cdn/shop/files/64_fe5c6b4a-9c21-4a46-9bb4-ff0a19c09e00.png?v=1770960487&width=2000" // Uses your third uploaded file name
      },
      {
        id: 504,
        name: "Pocket Books",
        category: "Books",
        price: 199,
        image: "https://oneoclock.in/cdn/shop/files/kawaii-struggle-bear-mini-diary-cute-pocket-notebook-with-spiral-binding-2242239.png?v=1776868210&width=1946" // Uses your fourth uploaded file name
      },
      {
        id: 505,
        name: "Teddy",
        category: "Dolls",
        price: 499,
        image: "https://m.media-amazon.com/images/I/71gnpcqZBlL._AC_UF894,1000_QL80_.jpg"
      },
      {
        id: 506,
        name: "Panda",
        category: "Dolls",
        price: 399,
        image: "https://images.meesho.com/images/products/409708391/rp9oi_512.webp?width=512"
      },
      {
        id: 507,
        name: "Eraser Set",
        category: "Stationery",
        price: 99,
        image: "https://www.tinyminymo.com/cdn/shop/files/Packaged-Milk-Kawaii-Eraser-16.jpg?v=1741538251&width=533"
      },
      {
        id: 508,
        name: "Stickers",
        category: "Stationery",
        price: 110,
        image: "https://cutethingsfromjapan.com/cdn/shop/files/IMG_1615_jpg-fotor-20260118112849.jpg?v=1768704205&width=3546"
      },
      {
        id: 509,
        name: "Pencil set",
        category: "Stationery",
        price: 149,
        image: "https://www.giftoo.in/cdn/shop/files/KawaiiTheme6-PieceStationeryGiftSet-SchoolSupplies_3.png?v=1779453593"
      }
    ]);
const filteredProducts = computed(() => {
      return products.value.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(search.value.toLowerCase());
        const matchesCategory = category.value === "All" || item.category === category.value;
        return matchesSearch && matchesCategory;
      });
    });

    const total = computed(() => {
      return cart.value.reduce((sum, item) => sum + item.price, 0);
    });

    // --- BAG CORE MANAGEMENT ---
    function addCart(item) {
      cart.value.push(item);
      alert(`✨ Added ${item.name} to your bag!`);
    }

    function removeCart(index) {
      cart.value.splice(index, 1);
    }

    // --- WISHLIST ACTION ROUTINES ---
    function addWishlist(item) {
      if (!wishlist.value.some(fav => fav.id === item.id)) {
        wishlist.value.push(item);
        alert("💖 Saved to your favorites!");
      } else {
        alert("This item is already in your favorites!");
      }
    }

    // Allow user to remove from favorites view page
    function removeWishlist(id) {
      wishlist.value = wishlist.value.filter(item => item.id !== id);
    }

    // --- SIMPLIFIED MODE-BASED CHECKOUT ---
    function processPayment() {
      if (cart.value.length === 0) {
        alert("Your shopping bag is empty!");
        return;
      }

      // Lock buttons and simulate network transaction delay
      paymentStatus.value = "processing";

      setTimeout(() => {
        // Build receipt object using the selected paymentMethod mode type
        placementReceipt.value = {
          orderId: "CCN-" + Math.floor(100000 + Math.random() * 900000),
          date: new Date().toLocaleString(),
          paymentType: paymentMethod.value,
          paidAmount: total.value
        };

        // Clear ongoing state parameters securely
        cart.value = [];
        paymentStatus.value = "success";
        page.value = "receipt";
      }, 1500); // 1.5s visual loader feedback delay
    }

    function resetStore() {
      paymentStatus.value = "idle";
      placementReceipt.value = null;
      paymentMethod.value = "UPI";
      page.value = "shop";
    }

    return {
      page,
      search,
      category,
      paymentMethod,
      paymentStatus,
      placementReceipt,
      cart,
      wishlist,
      products,
      filteredProducts,
      addCart,
      removeCart,
      addWishlist,
      removeWishlist,
      total,
      processPayment,
      resetStore
    };
  }
}).mount("#app");