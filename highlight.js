const wordsDefault = ["wojna","katastrofa","pilne","musisz","alarm","dramat","kryzys"];

chrome.storage.sync.get({ words: wordsDefault }, function(data) {
    const manipWords = data.words;
	console.log("Załadowane słowa:", manipWords);
	
	if (!data.words || data.words.length === 0) 
	{
        words = wordsDefault;
        chrome.storage.sync.set({ words: wordsDefault });
    }
	
	
    // ======== Style tooltip ========
    const style = document.createElement("style");
    style.textContent = `
    .manip-highlight {
        background-color: yellow;
        cursor: help;
        border-radius: 3px;
        position: relative;
        z-index: 10000;
    }
    .manip-highlight:hover::after {
        content: "Słowo emocjonalnie nacechowane / manipulacyjne";
        position: fixed;
        background: #ff3b3b;
        color: #fff;
        font-weight: bold;
        font-size: 14px;
        padding: 6px 10px;
        border-radius: 6px;
        white-space: nowrap;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 100000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.5);
    }`;
    document.head.appendChild(style);

    // ======== Funkcja podświetlająca tekst w węźle ========
    function highlightTextNode(node) {
        const parent = node.parentNode;
        if (!parent) return;
        let text = node.nodeValue;
        let replaced = false;

        manipWords.forEach(word => {
            const regex = new RegExp(`\\b(${word})\\b`, "gi");
            if (regex.test(text)) {
                replaced = true;
                const frag = document.createDocumentFragment();
                let lastIndex = 0;

                text.replace(regex, (match, p1, offset) => {
                    if (offset > lastIndex) frag.appendChild(document.createTextNode(text.slice(lastIndex, offset)));

                    const span = document.createElement("span");
                    span.className = "manip-highlight";
                    span.textContent = match;
                    frag.appendChild(span);

                    lastIndex = offset + match.length;
                });

                if (lastIndex < text.length) frag.appendChild(document.createTextNode(text.slice(lastIndex)));
                if (parent) parent.replaceChild(frag, node);
            }
        });
    }

    // ======== Funkcja przeszukująca kontener ========
    function processContainer(container) {
        if (!container) return;
        const walker = document.createTreeWalker(
            container,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function(node) {
                    if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                    if (["SCRIPT","STYLE","TEXTAREA","INPUT"].includes(node.parentNode.tagName)) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            },
            false
        );

        function processBatch() {
            let node;
            let count = 0;
            while ((node = walker.nextNode()) && count < 50) {
                highlightTextNode(node);
                count++;
            }
            if (walker.nextNode()) {
                requestIdleCallback(processBatch); // kontynuuj w tle
            }
        }

        requestIdleCallback(processBatch);
    }

    // ======== Kontenery do obserwowania ========
    const targets = [
        document.body
    ].filter(Boolean);

    // ======== MutationObserver dla dynamicznych zmian ========
    targets.forEach(target => {
        processContainer(target); // początkowe podświetlenie
        const observer = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => processContainer(node));
            });
        });
        observer.observe(target, { childList: true, subtree: true });
    });
});

