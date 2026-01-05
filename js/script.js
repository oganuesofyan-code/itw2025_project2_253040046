document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Terima kasih! Pesan Anda berhasil dikirim.");
  this.reset();
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.querySelector('input[name="nama"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const pesan = document.querySelector('textarea[name="pesan"]').value;

    const nomorWA = "6281222603193"; 
    
    const text = `Halo Lazuardi Cookies 👋
    
Nama: ${nama}
Email: ${email}

Pesan:
${pesan}`;

    const url = `https://wa.me/${6281222603193}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
});
