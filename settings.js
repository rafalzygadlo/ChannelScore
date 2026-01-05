// --- Boczny panel ---
const menuItems = document.querySelectorAll('.menu-item');
const tabs = document.querySelectorAll('.tab-content');
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    tabs.forEach(t => t.style.display = 'none');
    document.getElementById(item.dataset.tab).style.display = 'block';
  });
});

// --- Załaduj dane ---
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(["city","message","sites"], (data) => {
    if(data.city) document.getElementById("city").value = data.city;
    if(data.message) document.getElementById("message").value = data.message;
    if(data.sites) document.getElementById("sites").value = data.sites.join("\n");
  });
});

// --- Zapis danych ---
document.getElementById("saveBtn").addEventListener('click', () => {
  const city = document.getElementById("city").value.trim();
  const message = document.getElementById("message").value.trim();
  const sites = document.getElementById("sites").value.split("\n").map(s => s.trim()).filter(s => s);
  chrome.storage.local.set({city,message,sites}, () => alert("Zapisano ustawienia ✅"));
});
