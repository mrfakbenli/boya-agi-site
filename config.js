// Tek ayar: kendi iletişim e-posta adresini yaz (örn. "ad@gmail.com").
// Set your contact e-mail below (e.g. "name@gmail.com").
window.CONTACT_EMAIL = "haymanalidan@gmail.com";
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".contact").forEach(function (e) {
    e.innerHTML = '<a href="mailto:' + window.CONTACT_EMAIL + '">' + window.CONTACT_EMAIL + "</a>";
  });
});
