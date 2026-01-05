// --- Zakładki i przycisk ustawień ---
document.getElementById("openSettings").addEventListener("click", () => {
  if (chrome.runtime.openOptionsPage) chrome.runtime.openOptionsPage();
  else window.open(chrome.runtime.getURL("settings.html"));
});

// --- Zapis i odczyt ustawień ---
document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["city","message","sites"], (data) => {
    if(data.city) document.getElementById("city").value = data.city;
    if(data.message) document.getElementById("message").value = data.message;
  });

  loadMessages();
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const city = document.getElementById("city").value.trim();
  const message = document.getElementById("message").value.trim();
  chrome.storage.local.set({city,message}, () => {
    alert("Zapisano ustawienia ✅");
  });
});

// --- Śledzenie wiadomości ---
async function fetchSiteMessages(url) {
  try {
    const response = await fetch(url);
    const text = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/html");
    const headlines = Array.from(doc.querySelectorAll("h1,h2")).slice(0,3)
      .map(h => h.textContent.trim());
    return {url, headlines};
  } catch (err) {
    return {url, headlines: ["Błąd pobierania"]};
  }
}

async function loadMessages() {
  const data = await chrome.storage.local.get(["sites"]);
  const sites = data.sites || [];
  const list = document.getElementById("messagesList");
  list.innerHTML = "";

  for(const site of sites)
  {
    const res = await fetchSiteMessages(site);
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `<strong>${res.url}</strong>: ${res.headlines.join(", ")}`;
    console.log(res.headlines);
    list.appendChild(li);
  }
}
