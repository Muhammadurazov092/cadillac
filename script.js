// ===== MODELS DATA =====
const models = [
    {
        id: 1,
        name: "Escalade",
        type: "suv",
        badge: "Flagship",
        price: "So‘rov bo‘yicha",
        short: "Eng hashamatli va kuchli to‘liq o‘lchamli SUV. Oilaviy qulaylik va yuksak status.",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e282?w=600&h=400&fit=crop",
        specs: {
            "Dvigatel": "6.2L V8",
            "Quvvat": "420 ot kuchi",
            "0-100 km/s": "6.1 soniya",
            "O‘rindiqlar": "7-8",
            "Haydash": "4WD"
        },
        desc: "Cadillac Escalade — hashamatli SUV segmentining etakchisi. Keng interyer, eng yuqori darajadagi materiallar va kuchli V8 dvigatel."
    },
    {
        id: 2,
        name: "CT5",
        type: "sedan",
        badge: null,
        price: "So‘rov bo‘yicha",
        short: "Sport sedan. Dinamik haydash va premium qulaylik uyg‘unligi.",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
        specs: {
            "Dvigatel": "2.0L Turbo",
            "Quvvat": "237 ot kuchi",
            "0-100 km/s": "6.0 soniya",
            "Uzatish": "10-pog‘onali avtomat",
            "Haydash": "RWD / AWD"
        },
        desc: "CT5 — zamonaviy sport sedan. Aggressiv dizayn, mukammal boshqaruv va texnologik jihatdan boy interyer."
    },
    {
        id: 3,
        name: "CT4",
        type: "sedan",
        badge: null,
        price: "So‘rov bo‘yicha",
        short: "Ixcham sport sedan. Shahar va trassa uchun ideal.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
        specs: {
            "Dvigatel": "2.0L Turbo",
            "Quvvat": "237 ot kuchi",
            "0-100 km/s": "5.9 soniya",
            "Uzatish": "8-pog‘onali avtomat",
            "Haydash": "RWD / AWD"
        },
        desc: "CT4 — ixcham, ammo kuchli. Sport ruhidagi boshqaruv va kundalik foydalanish uchun qulaylik."
    },
    {
        id: 4,
        name: "LYRIQ",
        type: "electric",
        badge: "Elektr",
        price: "So‘rov bo‘yicha",
        short: "To‘liq elektr SUV. Nol emissiya, maksimal quvvat va hashamat.",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
        specs: {
            "Quvvat": "340-500 ot kuchi",
            "Masofa": "500+ km",
            "0-100 km/s": "3.5–5.7 soniya",
            "Zaryad": "DC Fast 190 kW",
            "Haydash": "RWD / AWD"
        },
        desc: "LYRIQ — Cadillac ning elektr kelajagi. Ultra-zamonaviy dizayn, 33 dyuymli displey va ajoyib dinamika."
    },
    {
        id: 5,
        name: "XT6",
        type: "suv",
        badge: null,
        price: "So‘rov bo‘yicha",
        short: "Uch qatorli premium krossover. Keng va qulay.",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop",
        specs: {
            "Dvigatel": "2.0L / 3.6L V6",
            "Quvvat": "237–310 ot kuchi",
            "O‘rindiqlar": "6-7",
            "Uzatish": "9-pog‘onali avtomat",
            "Haydash": "FWD / AWD"
        },
        desc: "XT6 — oilaviy hashamat. Uch qatorli o‘rindiqlar, katta bagaj va yuqori darajadagi qulaylik."
    },
    {
        id: 6,
        name: "XT5",
        type: "suv",
        badge: null,
        price: "So‘rov bo‘yicha",
        short: "O‘rta o‘lchamli premium krossover. Muvozanat va nafislik.",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop",
        specs: {
            "Dvigatel": "2.0L Turbo",
            "Quvvat": "237 ot kuchi",
            "0-100 km/s": "7.2 soniya",
            "Uzatish": "9-pog‘onali avtomat",
            "Haydash": "FWD / AWD"
        },
        desc: "XT5 — kundalik hayot uchun ideal premium krossover. Qulaylik, texnologiya va ishonchlilik."
    },
    {
        id: 7,
        name: "XT4",
        type: "suv",
        badge: null,
        price: "So‘rov bo‘yicha",
        short: "Ixcham premium krossover. Shahar uchun eng yaxshi tanlov.",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
        specs: {
            "Dvigatel": "2.0L Turbo",
            "Quvvat": "237 ot kuchi",
            "0-100 km/s": "7.0 soniya",
            "Uzatish": "9-pog‘onali avtomat",
            "Haydash": "FWD / AWD"
        },
        desc: "XT4 — ixcham o‘lchamda katta imkoniyatlar. Oson manevr, zamonaviy dizayn va premium interyer."
    }
];

// ===== DOM =====
const modelsGrid = document.getElementById('modelsGrid');
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const modelModal = document.getElementById('modelModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const testDriveForm = document.getElementById('testDriveForm');
const toast = document.getElementById('toast');

// ===== RENDER MODELS =====
function renderModels(list) {
    modelsGrid.innerHTML = list.map(m => `
        <div class="model-card" data-type="${m.type}" onclick="openModal(${m.id})">
            <div class="model-img">
                <img src="${m.image}" alt="Cadillac ${m.name}" loading="lazy">
                ${m.badge ? `<span class="model-badge">${m.badge}</span>` : ''}
            </div>
            <div class="model-info">
                <h3>${m.name}</h3>
                <p>${m.short}</p>
                <div class="model-meta">
                    <span class="model-price">${m.price}</span>
                    <span class="model-type">${m.type === 'electric' ? 'Elektr' : m.type.toUpperCase()}</span>
                </div>
                <div class="model-actions">
                    <button class="btn btn-outline" onclick="event.stopPropagation(); openModal(${m.id})">Batafsil</button>
                    <a href="#testdrive" class="btn btn-gold" onclick="event.stopPropagation()">Test-drive</a>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        if (filter === 'all') {
            renderModels(models);
        } else {
            renderModels(models.filter(m => m.type === filter));
        }
    });
});

// ===== MODAL =====
function openModal(id) {
    const m = models.find(model => model.id === id);
    if (!m) return;

    const specsHtml = Object.entries(m.specs).map(([key, val]) => `
        <div><span>${key}</span><span>${val}</span></div>
    `).join('');

    modalBody.innerHTML = `
        <div class="modal-img">
            <img src="${m.image}" alt="${m.name}">
        </div>
        <div class="modal-info">
            <span class="model-type">${m.type === 'electric' ? 'Elektr' : m.type.toUpperCase()}</span>
            <h2>Cadillac ${m.name}</h2>
            <span class="model-price">${m.price}</span>
            <p>${m.desc}</p>
            <div class="modal-specs">${specsHtml}</div>
            <a href="#testdrive" class="btn btn-gold full" onclick="closeModal()">Test-drive yozilish</a>
        </div>
    `;
    modelModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modelModal.classList.remove('open');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modelModal.addEventListener('click', (e) => {
    if (e.target === modelModal) closeModal();
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const height = section.offsetHeight;
        const top = section.offsetTop - 100;
        const id = section.getAttribute('id');
        if (scrollY > top && scrollY <= top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== MOBILE MENU =====
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// ===== SEARCH =====
searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    searchInput.focus();
});

closeSearch.addEventListener('click', () => {
    searchOverlay.classList.remove('open');
    searchInput.value = '';
});

searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
        searchOverlay.classList.remove('open');
    }
});

searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    if (!q) {
        renderModels(models);
        return;
    }
    const filtered = models.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.short.toLowerCase().includes(q) ||
        m.type.toLowerCase().includes(q)
    );
    renderModels(filtered);
    searchOverlay.classList.remove('open');
    document.getElementById('modellar').scrollIntoView({ behavior: 'smooth' });
});

// ===== TEST DRIVE FORM =====
testDriveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Buyurtmangiz qabul qilindi! Tez orada bog‘lanamiz.');
    testDriveForm.reset();
});

// ===== TOAST =====
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== INIT =====
renderModels(models);
