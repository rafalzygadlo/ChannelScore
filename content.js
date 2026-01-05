
// Wyświetla mały pasek na górze strony z miastem i wiadomością
chrome.storage.local.get(["city","message"], (data) => {
  const city = data.city || "Nie ustawiono miasta";
  const message = data.message || "Brak wiadomości";

  const banner = document.createElement("div");
  banner.id = "myCityBanner";
  banner.innerHTML = `<strong>${city}</strong>: ${message}`;
  document.body.prepend(banner);

  // Style
  Object.assign(banner.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    backgroundColor: "#1abc9c",
    color: "#fff",
    padding: "6px 12px",
    fontFamily: "Segoe UI, Arial, sans-serif",
    fontSize: "14px",
    zIndex: "9999",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
  });

  // Dodaj mały przycisk zamykania
  const closeBtn = document.createElement("span");
  closeBtn.textContent = "✖";
  Object.assign(closeBtn.style, {
    marginLeft: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    float: "right",
  });
  closeBtn.onclick = () => banner.remove();
  banner.appendChild(closeBtn);
});
