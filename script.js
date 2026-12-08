const WHATSAPP_NUMBER = "212620918118";

const languageButtons = document.querySelectorAll(".lang");
function setLanguage(language) {
  document.documentElement.lang = language;
  document.body.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-fr][data-ar]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
  });
}
languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-header nav");
menuToggle.addEventListener("click", () => navigation.classList.toggle("open"));
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navigation.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const language = document.documentElement.lang;
  const message = language === "ar"
    ? `طلب جديد من الموقع\nالاسم: ${form.get("name")}\nالهاتف: ${form.get("phone") || "-"}\nالطلب: ${form.get("type")}\nالتفاصيل: ${form.get("details") || "-"}`
    : `Nouvelle commande depuis le site\nNom : ${form.get("name")}\nTéléphone : ${form.get("phone") || "-"}\nCommande : ${form.get("type")}\nDétails : ${form.get("details") || "-"}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});