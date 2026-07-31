document.addEventListener("DOMContentLoaded", () => {
  // --- URL Parameter Extraction ---
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  // Redirect to home if no product ID is provided
  if (!productId) {
    window.location.href = "index.html";
    return;
  }

  // Find product
  const product = products.find(p => p.id === productId);
  if (!product) {
    window.location.href = "index.html";
    return;
  }

  // --- Dynamic SEO Optimization ---
  document.title = `${product.code} - ${product.name} | Bunzen Kimya`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", `${product.code} ${product.name} teknik özellikleri, sarfiyat oranları, kullanım alanları ve zemin uygulama kılavuzu.`);
  }

  // --- DOM Elements ---
  const productBadge = document.getElementById("p-badge");
  const productCode = document.getElementById("p-code");
  const productTitle = document.getElementById("p-title");
  const productDesc = document.getElementById("p-desc");
  const productImage = document.getElementById("p-img");
  
  const specRatio = document.getElementById("spec-ratio");
  const specConsumption = document.getElementById("spec-consumption");
  const specPotlife = document.getElementById("spec-potlife");
  const specCuring = document.getElementById("spec-curing");
  
  const featuresList = document.getElementById("features-list");
  const usageList = document.getElementById("usage-list");
  const faqContainer = document.getElementById("faq-accordion");

  const calcAreaInput = document.getElementById("calc-area");
  const calcResultBox = document.getElementById("calc-result");

  const shareCopyBtn = document.getElementById("share-copy");
  const shareWaBtn = document.getElementById("share-wa");

  const contactForm = document.getElementById("detail-contact-form");
  const formSuccess = document.getElementById("form-success");
  const formProductInput = document.getElementById("form-product-name");

  // --- Populate Product Data ---
  if (productBadge) productBadge.textContent = product.categoryDisplayName;
  if (productCode) productCode.textContent = product.code;
  if (productTitle) productTitle.textContent = product.name;
  if (productDesc) productDesc.textContent = product.description;
  if (productImage) {
    productImage.src = product.image || "images/logo.png";
    productImage.alt = `${product.code} ${product.name}`;
  }

  if (specRatio) specRatio.textContent = product.technicalSpecs.mixingRatio;
  if (specConsumption) specConsumption.textContent = product.technicalSpecs.consumption;
  if (specPotlife) specPotlife.textContent = product.technicalSpecs.potLife;
  if (specCuring) specCuring.textContent = product.technicalSpecs.curingTime;

  // Set default product in contact form
  if (formProductInput) {
    formProductInput.value = `${product.code} - ${product.name}`;
  }

  // Features List
  if (featuresList) {
    featuresList.innerHTML = product.features.map(f => `
      <li class="fade-in"><i class="fas fa-check-circle text-primary"></i> ${f}</li>
    `).join("");
  }

  // Usage Areas List
  if (usageList) {
    usageList.innerHTML = product.usageAreas.map(u => `
      <li class="fade-in"><i class="fas fa-arrow-right text-accent"></i> ${u}</li>
    `).join("");
  }

  // --- Dynamic SSS (FAQ) Generator ---
  generateFAQs(product);

  function generateFAQs(prod) {
    if (!faqContainer) return;
    
    // Core industrial questions customized based on product attributes
    const faqs = [
      {
        q: `${prod.code} uygulaması öncesi zemin hazırlığı nasıl yapılmalıdır?`,
        a: `Tüm epoksi/poliüretan uygulamalarında zemin kuru, temiz, tozsuz ve çatlaksız olmalıdır. Betondaki zayıf katmanlar ve tozumalar çelik bilyeli kumlama (blast) veya freze makineleri ile temizlenmeli, pürüzlendirilmeli ve ardından süpürülmelidir. Nem oranı %4'ün altında olmalıdır.`
      },
      {
        q: `${prod.code} ürününün tüketimi (sarfiyatı) nasıl azaltılabilir?`,
        a: `${prod.code} sarfiyat oranı yüzeyin pürüzlülüğü ve emiciliğiyle doğrudan ilişkilidir. Astar uygulaması doğru yapılmamış veya gözenekli zeminlerde son kat sarfiyatı çok daha yüksek olacaktır. Tüketimi stabilize etmek için zemin mutlaka önce uygun bir astar (örneğin BZ POX 002 veya BZ POX 005) ile doyurulmalıdır.`
      },
      {
        q: `${prod.code} ürünü iki bileşenlidir, karıştırma işlemi nasıl yapılmalıdır?`,
        a: `Karıştırma oranlarına kesinlikle uyulmalıdır. Önce A bileşeni kendi kabında düşük devirli bir karıştırıcı (300-400 d/d) ile karıştırılır. Ardından B bileşeni (sertleştirici) A bileşeninin içine tamamen dökülür ve homojen bir kıvam elde edilene kadar en az 3 dakika boyunca karıştırma işlemi sürdürülür.`
      },
      {
        q: `Karışım yapıldıktan sonra ürünü ne kadar sürede uygulamalıyım?`,
        a: `Ürünün kap ömrü (pot life) teknik spesifikasyonlarda belirtilmiştir (genellikle 25-45 dakika arası). Karıştırılan kimyasal, reaksiyona girdiğinden dolayı kova içinde hızla ısınmaya başlayacaktır. Bu yüzden karışım tamamlanır tamamlanmaz hemen zemine dökülmeli ve yayılmalıdır. Kova içerisinde bekletilirse hızla donacaktır.`
      }
    ];

    // If nem toleranslı
    if (prod.id === "bz-pox-003") {
      faqs.unshift({
        q: "Nemli betona BZ POX 003 uygulanırken maksimum nem oranı ne olmalıdır?",
        a: "BZ POX 003, taze ve nem toleranslı betonlarda %6 nem oranına kadar uygulanabilir. Normal astarlarda bu sınır %4'tür. Ancak zeminde aktif su sızıntısı veya birikmiş su olmamalıdır."
      });
    }

    // If antistatik
    if (prod.id === "bz-pox-070") {
      faqs.unshift({
        q: "BZ POX 070 antistatik kaplama öncesinde bakır şerit uygulaması zorunlu mudur?",
        a: "Evet, elektrostatik yüklerin toprağa iletilebilmesi için astar katından sonra zemine bakır baralar (şeritler) örümcek ağı şeklinde döşenmeli ve bina topraklama hattına bağlanmalıdır. Ardından antistatik ara kat astarı ve son kat uygulanır."
      });
    }

    faqContainer.innerHTML = faqs.map((faq, index) => `
      <div class="faq-item">
        <button class="faq-trigger" aria-expanded="false">
          <span>${faq.q}</span>
          <i class="fas fa-chevron-down"></i>
        </button>
        <div class="faq-panel">
          <div class="faq-content">
            <p>${faq.a}</p>
          </div>
        </div>
      </div>
    `).join("");

    // Bind Accordion Clicks
    const triggers = document.querySelectorAll(".faq-trigger");
    triggers.forEach(trigger => {
      trigger.addEventListener("click", (e) => {
        const item = e.currentTarget.parentElement;
        const panel = item.querySelector(".faq-panel");
        const icon = item.querySelector("i");
        const isOpen = e.currentTarget.getAttribute("aria-expanded") === "true";

        // Close all others
        document.querySelectorAll(".faq-item").forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
            otherItem.querySelector(".faq-panel").style.maxHeight = null;
            otherItem.querySelector("i").className = "fas fa-chevron-down";
          }
        });

        // Toggle current
        if (isOpen) {
          e.currentTarget.setAttribute("aria-expanded", "false");
          panel.style.maxHeight = null;
          icon.className = "fas fa-chevron-down";
        } else {
          e.currentTarget.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
          icon.className = "fas fa-chevron-up";
        }
      });
    });
  }

  // --- Dynamic Calculator (Sarfiyat Hesaplayıcı) ---
  if (calcAreaInput) {
    calcAreaInput.addEventListener("input", calculateConsumption);
  }

  function calculateConsumption() {
    const area = parseFloat(calcAreaInput.value);
    if (isNaN(area) || area <= 0) {
      calcResultBox.innerHTML = `
        <div class="calc-placeholder">
          <p>Lütfen geçerli bir alan girin (m²).</p>
        </div>
      `;
      return;
    }

    // Parse consumption range from product (e.g. "0.30 - 0.50 kg/m²")
    const consumptionString = product.technicalSpecs.consumption;
    let avgConsumption = 0.40; // Default fallback

    const matches = consumptionString.match(/([0-9.]+)\s*-\s*([0-9.]+)/);
    if (matches && matches.length >= 3) {
      const min = parseFloat(matches[1]);
      const max = parseFloat(matches[2]);
      avgConsumption = (min + max) / 2;
    } else {
      const singleMatch = consumptionString.match(/([0-9.]+)/);
      if (singleMatch) {
        avgConsumption = parseFloat(singleMatch[1]);
      }
    }

    const totalWeight = area * avgConsumption;
    let aCompWeight = totalWeight;
    let bCompWeight = 0;
    let detailsHtml = "";

    // Parse mixing ratio (e.g. "A Bileşeni: 4 birim, B Bileşeni: 1 birim")
    const ratioString = product.technicalSpecs.mixingRatio;
    const ratioMatches = ratioString.match(/A\s*Bileşeni:\s*([0-9.]+)\s*birim,\s*B\s*Bileşeni:\s*([0-9.]+)/i);

    if (ratioMatches && ratioMatches.length >= 3) {
      const partsA = parseFloat(ratioMatches[1]);
      const partsB = parseFloat(ratioMatches[2]);
      const totalParts = partsA + partsB;
      
      aCompWeight = totalWeight * (partsA / totalParts);
      bCompWeight = totalWeight * (partsB / totalParts);

      detailsHtml = `
        <div class="calc-comp-item">
          <strong>A Bileşeni (Reçine):</strong>
          <span>${aCompWeight.toFixed(1)} kg</span>
        </div>
        <div class="calc-comp-item">
          <strong>B Bileşeni (Sertleştirici):</strong>
          <span>${bCompWeight.toFixed(1)} kg</span>
        </div>
      `;
    } else {
      detailsHtml = `
        <div class="calc-comp-item">
          <strong>Sistem Tipi:</strong>
          <span>Tek Bileşenli / Ön Karışımlı</span>
        </div>
      `;
    }

    calcResultBox.innerHTML = `
      <div class="calc-results fade-in">
        <div class="calc-total-box">
          <span class="title">Toplam İhtiyaç (Yaklaşık)</span>
          <span class="value">${totalWeight.toFixed(1)} kg</span>
        </div>
        <div class="calc-breakdown">
          ${detailsHtml}
          <div class="calc-comp-item note">
            <small>* Ortalama sarfiyat <strong>${avgConsumption.toFixed(2)} kg/m²</strong> olarak hesaplanmıştır. Zemin emiciliğine göre %10 fire payı eklemeniz önerilir.</small>
          </div>
        </div>
      </div>
    `;
  }

  // --- Share Button Logic ---
  if (shareCopyBtn) {
    shareCopyBtn.addEventListener("click", () => {
      const pageUrl = window.location.href;
      navigator.clipboard.writeText(pageUrl).then(() => {
        // Simple UI feedback
        const origText = shareCopyBtn.innerHTML;
        shareCopyBtn.innerHTML = '<i class="fas fa-check text-accent"></i> Kopyalandı!';
        shareCopyBtn.style.borderColor = "var(--accent-blue)";
        setTimeout(() => {
          shareCopyBtn.innerHTML = origText;
          shareCopyBtn.style.borderColor = "";
        }, 2000);
      }).catch(err => {
        console.error("Link kopyalanamadı: ", err);
      });
    });
  }

  if (shareWaBtn) {
    shareWaBtn.addEventListener("click", () => {
      const pageUrl = window.location.href;
      const text = encodeURIComponent(`Bunzen Kimya'nın ${product.code} - ${product.name} ürününü inceledim. Teknik özellikleri ve sarfiyat hesaplaması burada: `) + pageUrl;
      const waUrl = `https://api.whatsapp.com/send?text=${text}`;
      window.open(waUrl, "_blank");
    });
  }

  // --- Details Page Contact Form ---
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("form-name").value;
      const phone = document.getElementById("form-phone").value;
      const email = document.getElementById("form-email").value;
      const area = document.getElementById("form-area").value;
      const message = document.getElementById("form-message").value;

      // WhatsApp Message Formatting
      const waMessage = `🧪 *YENİ ÜRÜN TEKLİF TALEBİ - BUNZEN KİMYA*\n\n` +
                        `📦 *Talep Edilen Ürün:* ${product.code} - ${product.name}\n` +
                        `👤 *Yetkili / Firma:* ${name}\n` +
                        `📞 *Telefon:* ${phone}\n` +
                        `✉️ *E-Posta:* ${email}\n` +
                        `📏 *Proje Alanı:* ${area} m²\n` +
                        `📝 *Mesaj/Notlar:* ${message}`;
      
      const waUrl = `https://api.whatsapp.com/send?phone=905456268554&text=${encodeURIComponent(waMessage)}`;

      contactForm.style.display = "none";
      if (formSuccess) {
        formSuccess.innerHTML = `
          <div class="success-box fade-in" style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 30px; border-radius: var(--radius-md);">
            <i class="fas fa-check-circle success-icon" style="color: var(--accent-orange); font-size: 3.5rem; margin-bottom: 20px; display: block; text-align: center;"></i>
            <h3 style="text-align: center; color: var(--text-white); margin-bottom: 12px;">Talebiniz Hazırlandı!</h3>
            <p style="color: rgba(255,255,255,0.8); font-size: 0.95rem; line-height: 1.6; text-align: center;">Sayın <strong>${name}</strong>, <strong>${product.code}</strong> ürünü için <strong>${area} m²</strong> alanlık teklif talebiniz yetkilimiz <strong>Gül Öztürk</strong>'e WhatsApp üzerinden iletilmek üzere yönlendiriliyor...</p>
            <a href="${waUrl}" target="_blank" class="btn btn-primary btn-sm" style="margin: 15px auto 0 auto; display: block; width: max-content;">
              <i class="fab fa-whatsapp"></i> WhatsApp'tan Hemen Gönder
            </a>
            <button class="btn btn-secondary btn-sm" id="reset-detail-form" style="margin: 20px auto 0 auto; display: block;">Yeni Talep Doldur</button>
          </div>
        `;

        // Open WhatsApp link immediately in a new tab
        window.open(waUrl, "_blank");

        document.getElementById("reset-detail-form").addEventListener("click", () => {
          contactForm.reset();
          contactForm.style.display = "grid";
          formSuccess.innerHTML = "";
        });
      }
    });
  }
});
