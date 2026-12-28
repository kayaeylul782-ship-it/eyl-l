// 1) Mobilde menüyü açıp kapatma
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// 2) Sertifikalar
// Yeni sertifika eklemek için bir { ... } bloğunu kopyalayıp bilgileri değiştir.
// link kısmına PDF yolu ya da doğrulama adresi yazılır. Boşsa uyarı çıkar.
const certificates = [
  {
    name: "Cisco Linux Sertifika Kursu",
    org: "Cisco",
    year: "2026",
    description:
      "Linux komut satırı, dosya işlemleri ve temel kullanım. Tamamlandı ✅",
    link: "",
  },
 
  {
    name: "Cisco Bilgisayar Ağları Kursu",
    org: "Cisco",
    year: "2026",
    description: "Bilgisayar Ağları kapsamında kurs içersinde rozetler alındı.",
    
  },
];

const certificateList = document.getElementById("certificateList");
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");

// Kaydedilen belgeyi yeni sekmede açar
// (tarayıcılar "data:" adresini direkt açmadığı için önce dosyaya çeviriyoruz)
function openSavedFile(dataUrl) {
  const parts = dataUrl.split(",");
  const type = parts[0].slice(5).split(";")[0];
  const text = atob(parts[1]);
  const bytes = new Uint8Array(text.length);

  for (let i = 0; i < text.length; i++) {
    bytes[i] = text.charCodeAt(i);
  }

  const blob = new Blob([bytes], { type: type });
  window.open(URL.createObjectURL(blob), "_blank");
}

// Bu bölüm sadece Sertifikalarım sayfasında çalışır
if (certificateList) {
  certificates.forEach(function (certificate) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h2>🏅 ${certificate.name}</h2>
      <p><strong>${certificate.org}</strong> · ${certificate.year}</p>
      <p>${certificate.description}</p>
      <button type="button" class="btn">Belgeyi Gör</button>
      <label class="btn btn-light">
        Belge Yükle
        <input type="file" accept=".pdf,image/png,image/jpeg" hidden />
      </label>
      <p class="upload-info" aria-live="polite"></p>
    `;

    const viewButton = card.querySelector("button");
    const fileInput = card.querySelector("input");
    const info = card.querySelector(".upload-info");
    const storageKey = "belge-" + certificate.name; // her kartın kayıt adı

    if (localStorage.getItem(storageKey)) {
      info.textContent = "Belge yüklü ✅";
    }

    // Seçilen dosyayı tarayıcıya kaydetme
    fileInput.addEventListener("change", function () {
      const file = fileInput.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function () {
        try {
          localStorage.setItem(storageKey, reader.result);
          info.textContent = "Belge yüklü ✅";
        } catch (error) {
          info.textContent = "Dosya çok büyük, daha küçük bir dosya seç.";
        }
      };
      reader.readAsDataURL(file);
    });

    viewButton.addEventListener("click", function () {
      const savedFile = localStorage.getItem(storageKey);

      if (savedFile) {
        openSavedFile(savedFile);
      } else if (certificate.link) {
        window.open(certificate.link, "_blank", "noopener");
      } else {
        modal.classList.remove("hidden");
        modalClose.focus();
      }
    });

    certificateList.appendChild(card);
  });

  modalClose.addEventListener("click", function () {
    modal.classList.add("hidden");
  });

  // Kutunun dışına tıklayınca veya Esc'ye basınca kapat
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modal.classList.add("hidden");
    }
  });
}

// 3) İletişim formu kontrolü
const contactForm = document.getElementById("contactForm");

// Bu bölüm sadece İletişim sayfasında çalışır
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // sayfanın yenilenmesini engeller

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const formFeedback = document.getElementById("formFeedback");

    // bir şeyler@bir şeyler.uzantı
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName || !email || !subject || !message) {
      formFeedback.textContent = "Lütfen tüm alanları doldur.";
      formFeedback.className = "error";
    } else if (!emailRegex.test(email)) {
      formFeedback.textContent = "Lütfen geçerli bir e-posta adresi yaz.";
      formFeedback.className = "error";
    } else {
      formFeedback.textContent =
        "Teşekkürler " +
        fullName +
        ", formu eksiksiz doldurdun! 🌸 (Demo form, mesaj gönderilmiyor.)";
      formFeedback.className = "success";
      contactForm.reset();
    }
  });
}
