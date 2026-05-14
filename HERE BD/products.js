const PRODUCTS = {

  sneakers: [
    {
      id: "sn-001",
      name: "Samba OG White-Black",
      badge: "BESTSELLER",
      desc: "Suede leather and a rubber sole. It is comfortable for daily casual wear. But the cushioning is not very soft like running shoes. After a few wears, the leather feels softer and more comfortable.",
      price: 2000,
      category: "sneakers",
      sizes: ["39", "40", "41", "42", "43", "44", "45"],
      
      image: "images/sneakers/samba_og.jpg"
      
    },
    {
      id: "sn-002",
      name: "Air Force Triple White",
      badge: "BESTSELLER",
      desc: "Smooth leather and a durable rubber sole with Nike Air cushioning. It is very comfortable for daily wear because the sole is soft and supportive. The all-white design gives a clean and stylish look.",
      price: 3250,
      category: "sneakers",
      sizes: ["39", "40", "41", "42", "43", "44"],
      // image: "images/sneakers/air-force-1-triple-white.jpg"
      image: "images/sneakers/air_force_1_triple_white.jpg"
    },
    {
      id: "sn-003",
      name: "Air Force X Supreme Velvet",
      badge: "NEW & LIMITED",
      desc: "Supreme Velvet is made with soft velvet material and a durable rubber sole with Nike Air cushioning. It feels comfortable for daily wear, while the velvet upper gives the shoe a premium and luxury look.",
      price: 3250,
      category: "sneakers",
      sizes: ["39", "40", "41", "42", "43", "44"],
      // image: "images/sneakers/noir-velvet.jpg"
      image: "images/sneakers/air_force_1_noir_velvet.jpg"
    },
    {
      id: "sn-004",
      name: "Samba OG Merun-white",
      badge: "EXCLUSIVE",
      desc: "Suede leather and a rubber sole. It is comfortable for daily casual wear. But the cushioning is not very soft like running shoes. After a few wears, the leather feels softer and more comfortable.",
      price: 2000,
      category: "sneakers",
      sizes: ["39", "40", "41", "42", "43", "44", "45"],
      // image: "images/sneakers/eclipse-runner.jpg"
      image: "images/sneakers/samba_og_merun-white.jpg"
    },
    {
      id: "sn-005",
      name: "Jordan 1 Low Black-Panda",
      badge: "EXCLUSIVE",
      desc: "Smooth leather and a durable rubber sole for everyday comfort and support. It feels comfortable for daily wear, while the black and white colorway gives the shoe a clean stylish look.",
      price: 2000,
      category: "sneakers",
      sizes: ["39","40", "41", "42", "43", "44", "45"],
      // image: "images/sneakers/eclipse-runner.jpg"
      image: "images/sneakers/blackpanda.jpg"
    }

    // {
    //   id: "sn-006",
    //   name: "Samba OG Merun-white",
    //   badge: "EXCLUSIVE",
    //   desc: "Gradient smoke leather. Asymmetric tongue. One of a kind.",
    //   price: 26500,
    //   category: "sneakers",
    //   sizes: ["41", "42", "43", "44", "45"],
    //   // image: "images/sneakers/eclipse-runner.jpg"
    //   image: "images/sneakers/samba_og_merun-white.jpg"
    // },
    // {
    //   id: "sn-007",
    //   name: "Samba OG Merun-white",
    //   badge: "EXCLUSIVE",
    //   desc: "Gradient smoke leather. Asymmetric tongue. One of a kind.",
    //   price: 26500,
    //   category: "sneakers",
    //   sizes: ["41", "42", "43", "44", "45"],
    //   // image: "images/sneakers/eclipse-runner.jpg"
    //   image: "images/sneakers/samba_og_merun-white.jpg"
    // },
    // {
    //   id: "sn-008",
    //   name: "Samba OG Merun-white",
    //   badge: "EXCLUSIVE",
    //   desc: "Gradient smoke leather. Asymmetric tongue. One of a kind.",
    //   price: 26500,
    //   category: "sneakers",
    //   sizes: ["41", "42", "43", "44", "45"],
    //   // image: "images/sneakers/eclipse-runner.jpg"
    //   image: "images/sneakers/samba_og_merun-white.jpg"
    // },
    // {
    //   id: "sn-009",
    //   name: "Samba OG Merun-white",
    //   badge: "EXCLUSIVE",
    //   desc: "Gradient smoke leather. Asymmetric tongue. One of a kind.",
    //   price: 26500,
    //   category: "sneakers",
    //   sizes: ["41", "42", "43", "44", "45"],
    //   // image: "images/sneakers/eclipse-runner.jpg"
    //   image: "images/sneakers/samba_og_merun-white.jpg"
    // },
    // {
    //   id: "sn-010",
    //   name: "Samba OG Merun-white",
    //   badge: "EXCLUSIVE",
    //   desc: "Gradient smoke leather. Asymmetric tongue. One of a kind.",
    //   price: 26500,
    //   category: "sneakers",
    //   sizes: ["41", "42", "43", "44", "45"],
    //   // image: "images/sneakers/eclipse-runner.jpg"
    //   image: "images/sneakers/samba_og_merun-white.jpg"
    // }
  ],

  watches: [
    {
      id: "wt-001",
      name: "Tempus Noir",
      badge: "LUXURY",
      desc: "Swiss movement, blacked-out dial, sapphire crystal. Time reimagined.",
      price: 85000,
      category: "watches",
      sizes: ["One Size"],
      // image: "images/watches/tempus-noir.jpg"
      image: null
    },
    {
      id: "wt-002",
      name: "Golden Hour",
      badge: "SIGNATURE",
      desc: "18k gold-plated case, genuine alligator strap. Born for the exceptional.",
      price: 120000,
      category: "watches",
      sizes: ["One Size"],
      // image: "images/watches/golden-hour.jpg"
      image: null
    },
    {
      id: "wt-003",
      name: "Stealth Chrono",
      badge: "NEW",
      desc: "Matte black PVD coating, triple chronograph. Stealth luxury.",
      price: 65000,
      category: "watches",
      sizes: ["One Size"],
      // image: "images/watches/stealth-chrono.jpg"
      image: null
    }
  ],

  shirts: [
    {
      id: "sh-001",
      name: "Obsidian Silk Shirt",
      badge: "LUXURY",
      desc: "100% Mulberry silk, hand-finished buttons. Drapes like a second skin.",
      price: 8500,
      category: "shirts",
      sizes: ["S", "M", "L", "XL", "XXL"],
      // image: "images/shirts/obsidian-silk.jpg"
      image: null
    },
    {
      id: "sh-002",
      name: "Gold Jacquard Overshirt",
      badge: "STATEMENT",
      desc: "Woven gold-thread jacquard. The room notices when you enter.",
      price: 11000,
      category: "shirts",
      sizes: ["S", "M", "L", "XL"],
      // image: "images/shirts/gold-jacquard.jpg"
      image: null
    },
    {
      id: "sh-003",
      name: "Phantom Linen Shirt",
      badge: "ESSENTIAL",
      desc: "Premium Belgian linen, relaxed silhouette. Effortless luxury.",
      price: 6800,
      category: "shirts",
      sizes: ["S", "M", "L", "XL", "XXL"],
      // image: "images/shirts/phantom-linen.jpg"
      image: null
    }
  ],

  pants: [
    {
      id: "pt-001",
      name: "Noir Wool Trousers",
      badge: "TAILORED",
      desc: "Super 120s Italian wool. Cuts sharp enough to command a boardroom.",
      price: 12500,
      category: "pants",
      sizes: ["28", "30", "32", "34", "36"],
      // image: "images/pants/noir-wool.jpg"
      image: null
    },
    {
      id: "pt-002",
      name: "Cargo Luxe",
      badge: "STREETWEAR",
      desc: "Heavyweight ripstop with gold hardware. Street-ready sophistication.",
      price: 9800,
      category: "pants",
      sizes: ["28", "30", "32", "34", "36"],
      // image: "images/pants/cargo-luxe.jpg"
      image: null
    },
    {
      id: "pt-003",
      name: "Velvet Slim",
      badge: "EVENING",
      desc: "Midnight velvet slim cut. Reserved for those who own the night.",
      price: 13500,
      category: "pants",
      sizes: ["30", "32", "34"],
      // image: "images/pants/velvet-slim.jpg"
      image: null
    }
  ],

  glasses: [
    {
      id: "gl-001",
      name: "Noir Shield",
      badge: "ICONIC",
      desc: "Wraparound black acetate, gradient lens. Vision of power.",
      price: 7500,
      category: "glasses",
      sizes: ["One Size"],
      // image: "images/glasses/noir-shield.jpg"
      image: null
    },
    {
      id: "gl-002",
      name: "Gold Frame Aviator",
      badge: "CLASSIC",
      desc: "24k gold-filled frame, polarized cognac lens. Timeless dominance.",
      price: 9200,
      category: "glasses",
      sizes: ["One Size"],
      // image: "images/glasses/gold-aviator.jpg"
      image: null
    },
    {
      id: "gl-003",
      name: "Phantom Rectangle",
      badge: "MINIMAL",
      desc: "Ultra-thin titanium frame, anti-reflective lens. Quiet confidence.",
      price: 8800,
      category: "glasses",
      sizes: ["One Size"],
      // image: "images/glasses/phantom-rect.jpg"
      image: null
    }
  ]
};

// ==========================================
// RENDER ALL PRODUCT GRIDS
// ==========================================
function renderProducts() {
  const sections = {
    sneakers: 'sneakersGrid',
    watches: 'watchesGrid',
    shirts: 'shirtsGrid',
    pants: 'pantsGrid',
    glasses: 'glassesGrid'
  };

  for (const [category, gridId] of Object.entries(sections)) {
    const grid = document.getElementById(gridId);
    if (!grid) continue;
    const items = PRODUCTS[category] || [];
    grid.innerHTML = items.map(p => createProductCard(p)).join('');
  }

  // event delegation for add-to-cart & quick view
  document.addEventListener('click', e => {
    const addBtn = e.target.closest('.add-to-cart-btn');
    const qvBtn  = e.target.closest('.quick-view-btn');
    const sizeBtn = e.target.closest('.size-btn');

    if (addBtn) {
      const id = addBtn.dataset.id;
      const product = findProduct(id);
      if (product) addToCart(product);
    }

    if (qvBtn) {
      const id = qvBtn.dataset.id;
      const product = findProduct(id);
      if (product) openModal(product);
    }

    if (sizeBtn) {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
      sizeBtn.classList.add('selected');
    }
  });
}

function findProduct(id) {
  for (const arr of Object.values(PRODUCTS)) {
    const found = arr.find(p => p.id === id);
    if (found) return found;
  }
  return null;
}

function createProductCard(p) {
  const imgHtml = p.image
    ? `<img class="product-card-img" src="${p.image}" alt="${p.name}" loading="lazy"/>`
    : `<div class="product-img-placeholder">
        <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="1"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        <span>ছবি বসান<br/>${p.id}</span>
       </div>`;

  return `
    <div class="product-card" data-id="${p.id}">
      ${imgHtml}
      <div class="product-card-overlay">
        <button class="quick-view-btn" data-id="${p.id}">QUICK VIEW</button>
      </div>
      <div class="product-card-body">
        <div class="product-badge">${p.badge}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-price-row">
          <span class="product-price">৳${p.price.toLocaleString('en-BD')}</span>
          <button class="add-to-cart-btn" data-id="${p.id}">ADD TO BAG</button>
        </div>
      </div>
    </div>`;
}

function openModal(p) {
  const modal = document.getElementById('productModal');
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');

  const imgHtml = p.image
    ? `<img class="modal-product-img" src="${p.image}" alt="${p.name}"/>`
    : `<div class="placeholder-box" style="width:100%;text-align:center;">
        <svg width="60" height="60" fill="none" stroke="#c9a227" stroke-width="1" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="1"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        <p style="margin-top:12px;font-size:11px;letter-spacing:2px;color:rgba(201,162,39,0.4)">ছবি এখানে বসান<br/>${p.id}</p>
       </div>`;

  const sizesHtml = p.sizes.map((s, i) =>
    `<button class="size-btn ${i === 0 ? 'selected' : ''}" data-size="${s}">${s}</button>`
  ).join('');

  content.innerHTML = `
    <div class="modal-img-side">${imgHtml}</div>
    <div class="modal-info-side">
      <div class="modal-badge">${p.category.toUpperCase()} · ${p.badge}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-price">৳${p.price.toLocaleString('en-BD')}</div>
      <div class="modal-desc">${p.desc}</div>
      <div class="modal-size-label">SELECT SIZE</div>
      <div class="modal-sizes">${sizesHtml}</div>
      <button class="btn-gold modal-add-btn full-width" onclick="addToCart(findProduct('${p.id}')); closeModal();">ADD TO BAG</button>
    </div>`;

  overlay.classList.add('active');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}