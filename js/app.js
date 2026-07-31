document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const productsContainer = document.getElementById("products-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("product-search");
  
  const systemSelect = document.getElementById("system-select");
  const systemResult = document.getElementById("system-result");
  const contactForm = document.getElementById("contact-form");
  const formSuccessMessage = document.getElementById("form-success");

  const groupCards = document.querySelectorAll(".group-card");

  // --- Initial Render ---
  renderProducts(products);
  updateSystemSelector();

  // --- Functions ---

  // 1. Render Product Cards (ENRICHED WITH PRODUCT PACKAGING IMAGES)
  function renderProducts(productsList) {
    if (!productsContainer) return;
    productsContainer.innerHTML = "";

    if (productsList.length === 0) {
      productsContainer.innerHTML = `
        <div class="no-products">
          <p>Aradığınız kriterlere uygun ürün bulunamadı.</p>
        </div>
      `;
      return;
    }

    productsList.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card fade-in";
      card.innerHTML = `
        <div class="product-badge">${product.categoryDisplayName}</div>
        <div class="product-card-img-wrapper">
          <img src="${product.image || 'images/logo.png'}" alt="${product.name}" class="product-card-img" loading="lazy">
        </div>
        <h3 class="product-code">${product.code}</h3>
        <h4 class="product-title">${product.name}</h4>
        <p class="product-desc">${product.description.substring(0, 100)}...</p>
        <button class="btn btn-secondary btn-sm btn-detail" data-id="${product.id}">
          Detayları İncele <i class="fas fa-arrow-right"></i>
        </button>
      `;
      productsContainer.appendChild(card);
    });

    // Add click listeners to detail buttons -> REDIRECT TO urun.html
    document.querySelectorAll(".btn-detail").forEach(button => {
      button.addEventListener("click", (e) => {
        const productId = e.currentTarget.getAttribute("data-id");
        window.location.href = `urun.html?id=${productId}`;
      });
    });
  }

  // 2. Filter & Search Handler
  function handleFilterAndSearch() {
    const activeFilterBtn = document.querySelector(".filter-btn.active");
    if (!activeFilterBtn) return;
    
    const activeFilter = activeFilterBtn.getAttribute("data-filter");
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : "";

    const filtered = products.filter(product => {
      const matchesCategory = activeFilter === "all" || product.category === activeFilter;
      const matchesSearch = product.code.toLowerCase().includes(searchQuery) ||
                            product.name.toLowerCase().includes(searchQuery) ||
                            product.description.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesSearch;
    });

    renderProducts(filtered);
  }

  // Event Listeners for Filters
  filterButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      e.currentTarget.classList.add("active");
      handleFilterAndSearch();
    });
  });

  // Event Listener for Search
  if (searchInput) {
    searchInput.addEventListener("input", handleFilterAndSearch);
  }

  // 3. Product Group Card Clicks (Scroll and filter)
  groupCards.forEach(card => {
    card.addEventListener("click", (e) => {
      const category = e.currentTarget.getAttribute("data-category");
      
      // Find the corresponding filter button
      const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
      if (targetFilterBtn) {
        // Activate button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        targetFilterBtn.classList.add("active");
        
        // Reset search field
        if (searchInput) searchInput.value = "";
        
        // Render filtered products
        handleFilterAndSearch();
        
        // Scroll to products section smoothly
        const productsSection = document.getElementById("urunler");
        if (productsSection) {
          productsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });

  // 4. Interactive Zemin Sistemi Seçici (Floor System Selector)
  if (systemSelect) {
    systemSelect.addEventListener("change", updateSystemSelector);
  }

  function updateSystemSelector() {
    if (!systemSelect || !systemResult) return;

    const selectedSystemKey = systemSelect.value;
    const system = systemsData[selectedSystemKey];

    if (!system) {
      systemResult.innerHTML = "<p>Lütfen bir sektör seçin.</p>";
      return;
    }

    const stepsHtml = system.systemSteps.map(step => {
      // check if it is a real product we can link to
      const matchedProduct = products.find(p => p.code === step.product);
      const productButton = matchedProduct 
        ? `<button class="btn btn-link btn-detail-link" data-id="${matchedProduct.id}">${step.product}</button>` 
        : `<strong class="text-accent">${step.product}</strong>`;

      return `
        <div class="system-step">
          <div class="step-num">${step.step.split('.')[0]}</div>
          <div class="step-details">
            <div class="step-header">
              <span class="step-title">${step.step}</span>
              <span class="step-product">${productButton}</span>
            </div>
            <p class="step-desc">${step.desc}</p>
          </div>
        </div>
      `;
    }).join("");

    systemResult.innerHTML = `
      <div class="system-details-box fade-in">
        <h3 class="system-title">${system.title}</h3>
        <p class="system-desc-main">${system.description}</p>
        
        <div class="system-steps-container">
          ${stepsHtml}
        </div>

        <div class="system-marketing-alert">
          <i class="fas fa-info-circle"></i>
          <p>${system.marketingText}</p>
        </div>
        
        <div class="system-action">
          <a href="#iletisim" class="btn btn-primary">
            Bu Sistem İçin Teklif Alın <i class="fas fa-calculator"></i>
          </a>
        </div>
      </div>
    `;

    // Rebind details link buttons -> REDIRECT TO urun.html
    document.querySelectorAll(".btn-detail-link").forEach(button => {
      button.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        window.location.href = `urun.html?id=${id}`;
      });
    });
  }

  // 5. Contact Form Handler (Persuasive Marketing Integration)
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("form-name").value;
      const email = document.getElementById("form-email").value;
      const phone = document.getElementById("form-phone").value;
      const projectType = document.getElementById("form-project-type").value;
      const message = document.getElementById("form-message").value;

      // WhatsApp Message Formatting
      const waMessage = `📱 *YENİ TEKLİF TALEBİ - BUNZEN KİMYA*\n\n` +
                        `👤 *Yetkili / Firma:* ${name}\n` +
                        `📞 *Telefon:* ${phone}\n` +
                        `✉️ *E-Posta:* ${email}\n` +
                        `🏗️ *Proje Türü:* ${projectType}\n` +
                        `📝 *Detaylar:* ${message}`;
      
      const waUrl = `https://api.whatsapp.com/send?phone=905456268554&text=${encodeURIComponent(waMessage)}`;

      // Show success anim & trigger redirect
      contactForm.style.display = "none";
      formSuccessMessage.innerHTML = `
        <div class="success-box fade-in">
          <i class="fas fa-check-circle success-icon" style="color: var(--accent-orange);"></i>
          <h3>Talebiniz Hazırlandı!</h3>
          <p>Sayın <strong>${name}</strong>, talebiniz WhatsApp üzerinden yetkilimiz <strong>Gül Öztürk</strong>'e iletilmek üzere yönlendiriliyor...</p>
          <a href="${waUrl}" target="_blank" class="btn btn-primary btn-sm" style="margin-top: 15px;">
            <i class="fab fa-whatsapp"></i> WhatsApp'tan Hemen Gönder
          </a>
          <button class="btn btn-secondary btn-sm" id="reset-form-btn" style="margin-top: 15px; margin-left: 10px;">Yeni Bir Talep Doldur</button>
        </div>
      `;

      // Open WhatsApp link immediately in a new tab
      window.open(waUrl, "_blank");

      document.getElementById("reset-form-btn").addEventListener("click", () => {
        contactForm.reset();
        contactForm.style.display = "grid";
        formSuccessMessage.innerHTML = "";
      });
    });
  }

  // 6. Smooth Scrolling for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 7. Navbar Scroll Effect
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  });
});
