
    const companies = [
        { url: "amazon.com", info: "Amazon wykorzystuje pracowników w nieetyczny sposób." },
        { url: "onet.pl", info: "Onet manipuluje opinią publiczną." },
    ];

    const currentUrl = window.location.hostname;

    companies.forEach(company => {
        if (currentUrl.endsWith(company.url)) {
            showTopBanner(company.info);
        }
    });

    function showTopBanner(text) {
        if (document.getElementById("company-warning-banner")) return;

        const banner = document.createElement("div");
        banner.id = "company-warning-banner";
        banner.style.position = "fixed";
        banner.style.top = "0";
        banner.style.left = "0";
        banner.style.width = "100%";
        banner.style.backgroundColor = "#ff3b3b";
        banner.style.color = "#fff";
        banner.style.fontWeight = "bold";
        banner.style.fontSize = "16px";
        banner.style.padding = "10px";
        banner.style.textAlign = "center";
        banner.style.zIndex = "100000";
        banner.textContent = text;

        const closeBtn = document.createElement("span");
        closeBtn.textContent = "✖";
        closeBtn.style.marginLeft = "15px";
        closeBtn.style.cursor = "pointer";
        closeBtn.onclick = () => banner.remove();
        banner.appendChild(closeBtn);

        document.body.appendChild(banner);
        document.body.style.marginTop = banner.offsetHeight + "px";
    }

