const servicesList = document.getElementById('services-list');
const faqList = document.getElementById('faq-list');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const jsonPreview = document.getElementById('json-preview');

// --- Add Row Logic ---
function addService() {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.innerHTML = `
        <input type="text" placeholder="Service Name" class="svc-name" style="flex: 2">
        <input type="text" placeholder="Price" class="svc-price" style="flex: 1">
        <button type="button" class="remove-btn" onclick="this.parentElement.remove()">✕</button>
    `;
    servicesList.appendChild(div);
}

function addFAQ() {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.style.flexDirection = 'column';
    div.innerHTML = `
        <input type="text" placeholder="Question" class="faq-q">
        <input type="text" placeholder="Answer" class="faq-a">
        <button type="button" class="remove-btn" onclick="this.parentElement.remove()">✕</button>
    `;
    faqList.appendChild(div);
}

// --- Generate JSON Logic ---
function generateJSON() {
    const data = {
        business_name: document.getElementById('biz-name').value,
        about: document.getElementById('biz-about').value,
        services: [],
        faq: []
    };

    // Collect Services
    document.querySelectorAll('.list-item').forEach(item => {
        const name = item.querySelector('.svc-name')?.value;
        const price = item.querySelector('.svc-price')?.value;
        if (name) {
            data.services.push({ name, price, description: "Professional service provided by our team." });
        }

        const q = item.querySelector('.faq-q')?.value;
        const a = item.querySelector('.faq-a')?.value;
        if (q && a) {
            data.faq.push({ question: q, answer: a });
        }
    });

    const json = JSON.stringify(data, null, 4);
    jsonPreview.textContent = json;
    downloadBtn.disabled = false;
}

// --- Download Logic ---
function downloadJSON() {
    const blob = new Blob([jsonPreview.textContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'knowledge.json';
    a.click();
}

generateBtn.addEventListener('click', generateJSON);
downloadBtn.addEventListener('click', downloadJSON);

// Initialize with a few rows
window.addEventListener('load', () => {
    addService();
    addFAQ();
});
