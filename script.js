document.addEventListener("DOMContentLoaded", () => {
  // Tahun footer otomatis mengikuti tahun saat website dibuka.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Tutup menu navigasi mobile setelah salah satu tautan dipilih.
  document.querySelectorAll("#navContent .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navContent");
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Efek muncul saat bagian website masuk ke layar.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".section-kicker, .section-title, .skill-card, .project-card, .contact-form, .about-copy")
    .forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });

  // Form demo: validasi browser lalu siapkan email menggunakan aplikasi email.
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const subject = encodeURIComponent("Pesan dari website portofolio");
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
    document.getElementById("formNotice").textContent =
      "Aplikasi email akan dibuka untuk mengirim pesan. Pastikan alamat email pemilik website sudah diatur.";
    // Ganti alamat email di bawah ini dengan email aktif pemilik portofolio.
    window.location.href = `mailto:haikalatqiya16@gmail.com?subject=${subject}&body=${body}`;
  });
});
