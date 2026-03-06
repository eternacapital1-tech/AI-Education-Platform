// ==================== DATA STORAGE (Bilingual) ====================
const appData = {
    // Navigation menu labels
    nav: {
        home: { id: 'Beranda', en: 'Home' },
        basics: { id: 'Dasar AI', en: 'AI Basics' },
        tools: { id: 'Tools AI', en: 'AI Tools' },
        ml: { id: 'Machine Learning', en: 'Machine Learning' },
        dl: { id: 'Deep Learning', en: 'Deep Learning' },
        automation: { id: 'Otomasi AI', en: 'AI Automation' },
        prompt: { id: 'Prompt Engineering', en: 'Prompt Engineering' },
        business: { id: 'AI untuk Bisnis', en: 'AI for Business' },
        future: { id: 'Masa Depan AI', en: 'Future of AI' },
        tutorials: { id: 'Tutorial', en: 'Tutorials' },
        resources: { id: 'Sumber Daya', en: 'Resources' }
    },
    hero: {
        title: { id: 'Selamat Datang di EternaCapital.id Academy', en: 'Welcome to EternaCapital.id Academy' },
        subtitle: { id: 'Platform pembelajaran Artificial Intelligence dan teknologi modern. Kuasai AI dengan materi lengkap dan tools terkini.', en: 'Artificial Intelligence learning platform. Master AI with comprehensive materials and latest tools.' },
        start: { id: 'Mulai Belajar', en: 'Start Learning' },
        explore: { id: 'Jelajahi Tools AI', en: 'Explore AI Tools' }
    },
    footer: {
        tagline: { id: 'Masa depan dimulai dengan belajar AI hari ini.', en: 'The future starts with learning AI today.' }
    },
    // Topics / Modules (12+)
    topics: [
        {
            id: 'basics',
            category: 'basics',
            tags: ['AI', 'Pemula'],
            popular: true,
            title: { id: 'Dasar-Dasar Kecerdasan Buatan', en: 'Artificial Intelligence Basics' },
            desc: { id: 'Pengenalan konsep AI, sejarah, dan aplikasi dasar.', en: 'Introduction to AI concepts, history, and basic applications.' },
            fullArticle: {
                id: [
                    'Kecerdasan Buatan (AI) adalah simulasi proses kecerdasan manusia oleh sistem komputer. Proses ini mencakup pembelajaran, penalaran, dan koreksi diri. AI telah berkembang pesat sejak konsepnya pertama kali diperkenalkan pada tahun 1950-an.',
                    'Saat ini AI digunakan di berbagai bidang seperti kesehatan, keuangan, transportasi, dan hiburan. Contoh sederhana adalah asisten virtual seperti Siri atau Google Assistant, serta rekomendasi produk di e-commerce.',
                    'AI dibagi menjadi tiga tingkat: AI sempit (narrow AI) yang dirancang untuk tugas spesifik, AI umum (general AI) yang setara manusia, dan AI super (superintelligent) yang melampaui manusia. Saat ini kita masih berada di tahap narrow AI.',
                    'Komponen utama AI meliputi machine learning, neural networks, natural language processing, dan computer vision. Masing-masing memungkinkan mesin untuk belajar dari data, memahami bahasa, dan melihat dunia seperti manusia.',
                    'Dampak AI terhadap masyarakat sangat besar. Di satu sisi, AI meningkatkan efisiensi dan membuka peluang baru. Di sisi lain, muncul tantangan etika seperti penggantian pekerjaan dan bias algoritma.'
                ],
                en: [
                    'Artificial Intelligence (AI) is the simulation of human intelligence processes by computer systems. These processes include learning, reasoning, and self-correction. AI has evolved rapidly since its concept was first introduced in the 1950s.',
                    'Today, AI is used in various fields such as healthcare, finance, transportation, and entertainment. Simple examples are virtual assistants like Siri or Google Assistant, and product recommendations in e-commerce.',
                    'AI is divided into three levels: narrow AI designed for specific tasks, general AI that equals human intelligence, and superintelligent AI that surpasses humans. Currently we are still at the narrow AI stage.',
                    'Key components of AI include machine learning, neural networks, natural language processing, and computer vision. Each enables machines to learn from data, understand language, and see the world like humans.',
                    'The impact of AI on society is enormous. On one hand, AI increases efficiency and opens new opportunities. On the other hand, ethical challenges arise such as job displacement and algorithmic bias.'
                ]
            }
        },
        {
            id: 'ml-fundamentals',
            category: 'ml',
            tags: ['Machine Learning', 'Data'],
            popular: true,
            title: { id: 'Fundamental Machine Learning', en: 'Machine Learning Fundamentals' },
            desc: { id: 'Konsep supervised, unsupervised, dan reinforcement learning.', en: 'Concepts of supervised, unsupervised, and reinforcement learning.' },
            fullArticle: {
                id: [
                    'Machine Learning (ML) adalah cabang AI yang memungkinkan komputer belajar dari data tanpa diprogram secara eksplisit. Algoritma ML membangun model berdasarkan sampel data untuk membuat prediksi atau keputusan.',
                    'Tiga paradigma utama ML: supervised learning (belajar dengan label), unsupervised learning (tanpa label), dan reinforcement learning (belajar dari reward/penalti).',
                    'Supervised learning digunakan untuk klasifikasi dan regresi. Contoh: memprediksi harga rumah berdasarkan fitur. Unsupervised learning untuk clustering dan asosiasi, seperti segmentasi pelanggan.',
                    'Reinforcement learning digunakan dalam robotika dan game, di mana agen belajar kebijakan optimal melalui interaksi dengan lingkungan.',
                    'Proses ML meliputi pengumpulan data, pembersihan, pemilihan fitur, pemilihan model, pelatihan, evaluasi, dan penyetelan hyperparameter.'
                ],
                en: [
                    'Machine Learning (ML) is a branch of AI that enables computers to learn from data without being explicitly programmed. ML algorithms build models based on sample data to make predictions or decisions.',
                    'Three main ML paradigms: supervised learning (learning with labels), unsupervised learning (without labels), and reinforcement learning (learning from rewards/penalties).',
                    'Supervised learning is used for classification and regression. Example: predicting house prices based on features. Unsupervised learning for clustering and association, such as customer segmentation.',
                    'Reinforcement learning is used in robotics and games, where an agent learns optimal policy through interaction with the environment.',
                    'The ML process includes data collection, cleaning, feature selection, model selection, training, evaluation, and hyperparameter tuning.'
                ]
            }
        },
        {
            id: 'deep-learning',
            category: 'dl',
            tags: ['Neural Networks', 'AI'],
            title: { id: 'Deep Learning & Jaringan Saraf Tiruan', en: 'Deep Learning & Neural Networks' },
            desc: { id: 'Memahami arsitektur neural network, backpropagation, dan aplikasinya.', en: 'Understanding neural network architecture, backpropagation, and applications.' },
            fullArticle: {
                id: ['Deep learning adalah subbidang ML yang menggunakan jaringan saraf tiruan dengan banyak lapisan (deep neural networks).', 'Jaringan ini terinspirasi oleh struktur otak manusia dan mampu mempelajari representasi data hierarkis.', 'Arsitektur populer: CNN untuk gambar, RNN/LSTM untuk urutan (teks/waktu), Transformer untuk NLP.', 'Pelatihan deep learning membutuhkan data besar dan komputasi tinggi, tetapi menghasilkan performa canggih.']
            }
        },
        {
            id: 'nlp',
            category: 'nlp',
            tags: ['NLP', 'Bahasa'],
            title: { id: 'Natural Language Processing', en: 'Natural Language Processing' },
            desc: { id: 'Cara mesin memahami, memproses, dan menghasilkan bahasa manusia.', en: 'How machines understand, process, and generate human language.' },
            fullArticle: {
                id: ['NLP memungkinkan komputer berinteraksi dengan bahasa alami. Aplikasi: terjemahan mesin, analisis sentimen, chatbot.', 'Teknik meliputi tokenisasi, POS tagging, named entity recognition, dan word embeddings seperti Word2Vec.', 'Model modern seperti GPT dan BERT menggunakan transformer untuk pemahaman konteks yang lebih baik.'],
                en: ['NLP enables computers to interact with natural language. Applications: machine translation, sentiment analysis, chatbots.', 'Techniques include tokenization, POS tagging, named entity recognition, and word embeddings like Word2Vec.', 'Modern models such as GPT and BERT use transformers for better context understanding.']
            }
        },
        {
            id: 'computer-vision',
            category: 'cv',
            tags: ['Computer Vision', 'Gambar'],
            title: { id: 'Computer Vision', en: 'Computer Vision' },
            desc: { id: 'Teknik agar komputer dapat "melihat" dan menginterpretasi gambar/video.', en: 'Techniques for computers to "see" and interpret images/video.' },
            fullArticle: { id: ['Computer vision memungkinkan mesin mengekstrak informasi dari visual. Contoh: deteksi objek, pengenalan wajah, segmentasi gambar.', 'CNN adalah tulang punggung computer vision. Dataset seperti ImageNet mendorong kemajuan.'] }
        },
        {
            id: 'ai-tools-overview',
            category: 'tools',
            tags: ['Tools', 'Software'],
            title: { id: 'Ikhtisar Tools AI', en: 'AI Tools Overview' },
            desc: { id: 'Pengenalan berbagai platform dan framework AI.', en: 'Introduction to various AI platforms and frameworks.' },
            fullArticle: { id: ['Tools AI mempercepat pengembangan. Mulai dari framework seperti TensorFlow, PyTorch, hingga platform siap pakai seperti Google Colab, Hugging Face.', 'Untuk pemula, ada tools tanpa kode seperti Teachable Machine, RunwayML.'] }
        },
        {
            id: 'prompt-engineering',
            category: 'prompt',
            tags: ['Prompt', 'LLM'],
            title: { id: 'Prompt Engineering', en: 'Prompt Engineering' },
            desc: { id: 'Seni merancang instruksi efektif untuk model bahasa besar.', en: 'The art of designing effective instructions for large language models.' },
            fullArticle: { id: ['Prompt engineering adalah proses menyusun input (prompt) agar model AI memberikan output yang diinginkan.', 'Teknik: zero-shot, few-shot, chain-of-thought. Penting untuk mendapatkan hasil akurat dari ChatGPT, dll.'] }
        },
        {
            id: 'ai-automation',
            category: 'automation',
            tags: ['Otomasi', 'RPA'],
            title: { id: 'Otomasi dengan AI', en: 'AI Automation' },
            desc: { id: 'Mengotomatiskan tugas bisnis dengan kecerdasan buatan.', en: 'Automating business tasks with artificial intelligence.' },
            fullArticle: { id: ['AI automation menggabungkan RPA dengan AI untuk menangani tugas kognitif. Contoh: pemrosesan faktur, layanan pelanggan otomatis.', 'Tools: UiPath, Automation Anywhere, dan integrasi AI.'] }
        },
        {
            id: 'ai-business',
            category: 'business',
            tags: ['Bisnis', 'Strategi'],
            title: { id: 'AI untuk Bisnis', en: 'AI for Business' },
            desc: { id: 'Bagaimana perusahaan memanfaatkan AI untuk keunggulan kompetitif.', en: 'How companies leverage AI for competitive advantage.' },
            fullArticle: { id: ['AI membantu bisnis dalam analisis data, personalisasi, optimasi rantai pasok, dan deteksi penipuan.', 'Adopsi AI memerlukan strategi, data berkualitas, dan tim terampil.'] }
        },
        {
            id: 'ai-ethics',
            category: 'ethics',
            tags: ['Etika', 'Risiko'],
            title: { id: 'Etika & Risiko AI', en: 'AI Ethics & Risks' },
            desc: { id: 'Memahami tantangan moral dan risiko dari AI.', en: 'Understanding moral challenges and risks of AI.' },
            fullArticle: { id: ['Isu etika AI meliputi bias, privasi, transparansi, dan akuntabilitas.', 'AI juga menimbulkan risiko keamanan dan pengangguran teknologi.'] }
        },
        {
            id: 'future-ai',
            category: 'future',
            tags: ['Masa Depan', 'Tren'],
            title: { id: 'Masa Depan Teknologi AI', en: 'Future of AI Technology' },
            desc: { id: 'Prediksi dan tren AI dalam dekade mendatang.', en: 'Predictions and trends of AI in the coming decade.' },
            fullArticle: { id: ['AI akan semakin terintegrasi dalam kehidupan, dengan kemajuan di AGI, AI yang dapat dijelaskan, dan kolaborasi manusia-AI.'] }
        },
        {
            id: 'ai-career',
            category: 'career',
            tags: ['Karir', 'Pekerjaan'],
            title: { id: 'Panduan Karir AI', en: 'AI Career Guide' },
            desc: { id: 'Langkah menjadi praktisi AI dan peluang kerja.', en: 'Steps to become an AI practitioner and job opportunities.' },
            fullArticle: { id: ['Karir AI: data scientist, machine learning engineer, AI researcher, AI ethicist.', 'Keterampilan: matematika, pemrograman, pengetahuan domain, dan terus belajar.'] }
        }
    ],
    // AI Tools Directory
    tools: [
        { name: { id: 'ChatGPT', en: 'ChatGPT' }, desc: { id: 'Model bahasa besar dari OpenAI untuk percakapan dan teks.', en: 'Large language model from OpenAI for conversation and text.' }, example: { id: 'Gunakan untuk menulis email, coding, brainstorming.', en: 'Use for writing emails, coding, brainstorming.' } },
        { name: { id: 'TensorFlow', en: 'TensorFlow' }, desc: { id: 'Framework open-source untuk machine learning dari Google.', en: 'Open-source machine learning framework from Google.' }, example: { id: 'Membangun dan melatih neural network.', en: 'Build and train neural networks.' } },
        { name: { id: 'Midjourney', en: 'Midjourney' }, desc: { id: 'Generator gambar dari teks berbasis AI.', en: 'AI-based text-to-image generator.' }, example: { id: 'Buat ilustrasi artistik dari deskripsi.', en: 'Create artistic illustrations from descriptions.' } },
        { name: { id: 'Hugging Face', en: 'Hugging Face' }, desc: { id: 'Platform untuk model NLP dan transformer.', en: 'Platform for NLP models and transformers.' }, example: { id: 'Gunakan pipeline untuk sentimen analisis.', en: 'Use pipelines for sentiment analysis.' } }
    ],
    // Tutorials (step-by-step)
    tutorials: [
        { id: 'how-ai-works', title: { id: 'Bagaimana AI Bekerja', en: 'How AI Works' }, steps: ['AI menggunakan data dan algoritma', 'Model dilatih untuk mengenali pola', 'Kemudian digunakan untuk prediksi'] },
        { id: 'use-ai-tools', title: { id: 'Cara Menggunakan Tools AI', en: 'How to Use AI Tools' }, steps: ['Pilih tool sesuai kebutuhan', 'Pelajari dokumentasi', 'Mulai dengan proyek sederhana'] }
    ],
    // FAQ
    faq: [
        { q: { id: 'Apa itu AI?', en: 'What is AI?' }, a: { id: 'AI adalah simulasi kecerdasan manusia oleh mesin.', en: 'AI is the simulation of human intelligence by machines.' } },
        { q: { id: 'Apakah AI akan menggantikan pekerjaan manusia?', en: 'Will AI replace human jobs?' }, a: { id: 'AI akan mengubah pekerjaan, bukan menghilangkan semuanya. Pekerjaan baru akan muncul.', en: 'AI will transform jobs, not eliminate all. New jobs will emerge.' } }
    ],
    // Quick facts
    facts: [
        { id: 'Istilah "Artificial Intelligence" pertama kali digunakan pada 1956.', en: 'The term "Artificial Intelligence" was first used in 1956.' },
        { id: 'AI bisa mendeteksi penyakit lebih akurat dari dokter pada beberapa kasus.', en: 'AI can detect diseases more accurately than doctors in some cases.' }
    ]
};

// ==================== GLOBAL VARIABLES ====================
let currentLang = 'id'; // default Indonesian
let currentPage = 'home'; // home, article, tools, tutorials, etc.
let currentArticleId = null;
let filteredTopics = [...appData.topics];

// ==================== UTILITY FUNCTIONS ====================
function t(key) {
    if (!key) return '';
    const parts = key.split('.');
    let obj = appData;
    for (let part of parts) {
        if (obj[part] === undefined) return key;
        obj = obj[part];
    }
    if (obj && typeof obj === 'object' && obj[currentLang] !== undefined) {
        return obj[currentLang];
    }
    return obj || key;
}

// Render all text with current language
function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });
    // Update dynamic content
    renderCurrentPage();
}

// ==================== RENDERING FUNCTIONS ====================
function renderHome() {
    const area = document.getElementById('content-area');
    area.innerHTML = `
        <div class="filter-bar">
            <input type="text" id="search-input" placeholder="${t('Cari topik AI...')}" value="${document.getElementById('search-input')?.value || ''}">
            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">All</button>
                <button class="filter-btn" data-filter="basics">Dasar</button>
                <button class="filter-btn" data-filter="ml">Machine Learning</button>
                <button class="filter-btn" data-filter="dl">Deep Learning</button>
                <button class="filter-btn" data-filter="tools">Tools</button>
                <button class="filter-btn" data-filter="business">Bisnis</button>
            </div>
        </div>
        <div class="card-grid" id="topic-grid"></div>

        <!-- Quick AI Facts -->
        <section style="margin-top: 3rem;">
            <h2>${t('Fakta Cepat AI')}</h2>
            <div class="card-grid" id="facts-grid">
                ${appData.facts.map(f => `<div class="card"><p>${f[currentLang]}</p></div>`).join('')}
            </div>
        </section>

        <!-- FAQ Section -->
        <section style="margin-top: 3rem;">
            <h2>${t('FAQ Seputar AI')}</h2>
            <div id="faq-container">
                ${appData.faq.map((item, idx) => `
                    <div class="faq-item" data-index="${idx}">
                        <div class="faq-question">${item.q[currentLang]} <span>▼</span></div>
                        <div class="faq-answer">${item.a[currentLang]}</div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
    renderTopicGrid();
    attachFaqListeners();
    attachFilterListeners();
    attachSearchListener();
}

function renderTopicGrid() {
    const grid = document.getElementById('topic-grid');
    if (!grid) return;
    grid.innerHTML = filteredTopics.map(topic => `
        <div class="card" data-id="${topic.id}">
            <div class="card-tags">
                ${topic.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <h3>${topic.title[currentLang]}</h3>
            <p>${topic.desc[currentLang]}</p>
            <button class="read-more" data-id="${topic.id}">${t('Baca selengkapnya')} →</button>
        </div>
    `).join('');

    document.querySelectorAll('.read-more').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            openArticle(id);
        });
    });
}

function openArticle(id) {
    currentPage = 'article';
    currentArticleId = id;
    renderArticle();
}

function renderArticle() {
    const topic = appData.topics.find(t => t.id === currentArticleId);
    if (!topic) return;
    const area = document.getElementById('content-area');
    area.innerHTML = `
        <div class="article-container">
            <div class="article-main">
                <h1>${topic.title[currentLang]}</h1>
                <div class="article-full">
                    ${topic.fullArticle[currentLang].map(p => `<p>${p}</p>`).join('')}
                </div>
                <!-- Recommended Topics -->
                <div style="margin-top: 3rem;">
                    <h3>${t('Topik Rekomendasi')}</h3>
                    <div class="card-grid" style="grid-template-columns: repeat(2,1fr);">
                        ${appData.topics.filter(t => t.id !== topic.id).slice(0,2).map(t => `
                            <div class="card" data-id="${t.id}" style="cursor:pointer;" onclick="openArticle('${t.id}')">
                                <h4>${t.title[currentLang]}</h4>
                                <p>${t.desc[currentLang]}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            <div class="article-sidebar">
                <h4>${t('Menu Pengetahuan')}</h4>
                <ul class="sidebar-menu">
                    ${appData.topics.slice(0,8).map(t => `
                        <li><a href="#" onclick="openArticle('${t.id}'); return false;">${t.title[currentLang]}</a></li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;
}

function renderTools() {
    const area = document.getElementById('content-area');
    area.innerHTML = `
        <h1>${t('Direktori Tools AI')}</h1>
        <div class="tools-grid">
            ${appData.tools.map(tool => `
                <div class="tool-card">
                    <h4>${tool.name[currentLang]}</h4>
                    <p>${tool.desc[currentLang]}</p>
                    <div class="tool-example"><strong>${t('Contoh')}:</strong> ${tool.example[currentLang]}</div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderTutorials() {
    const area = document.getElementById('content-area');
    area.innerHTML = `
        <h1>${t('Tutorial Teknologi AI')}</h1>
        ${appData.tutorials.map(tut => `
            <div class="card" style="margin-bottom:1.5rem;">
                <h3>${tut.title[currentLang]}</h3>
                <ol style="margin-left:1.5rem;">
                    ${tut.steps.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
        `).join('')}
    `;
}

function renderResources() {
    const area = document.getElementById('content-area');
    area.innerHTML = `
        <h1>${t('Sumber Daya AI')}</h1>
        <p>${t('Kumpulan link, buku, dan referensi untuk belajar AI lebih lanjut.')}</p>
        <ul>
            <li>Deep Learning Book - Ian Goodfellow</li>
            <li>CS231n Stanford</li>
            <li>Hugging Face Course</li>
        </ul>
    `;
}

function renderCurrentPage() {
    if (currentPage === 'home') renderHome();
    else if (currentPage === 'ai-tools') renderTools();
    else if (currentPage === 'tutorials') renderTutorials();
    else if (currentPage === 'resources') renderResources();
    else if (currentPage === 'article') renderArticle();
    else renderHome(); // fallback
}

// ==================== FILTER & SEARCH ====================
function filterTopics() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';

    filteredTopics = appData.topics.filter(topic => {
        const matchesSearch = topic.title[currentLang].toLowerCase().includes(searchTerm) ||
                              topic.desc[currentLang].toLowerCase().includes(searchTerm);
        const matchesFilter = activeFilter === 'all' || topic.category === activeFilter;
        return matchesSearch && matchesFilter;
    });
    renderTopicGrid();
}

function attachFilterListeners() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterTopics();
        });
    });
}

function attachSearchListener() {
    const input = document.getElementById('search-input');
    if (input) {
        input.addEventListener('input', filterTopics);
    }
}

function attachFaqListeners() {
    document.querySelectorAll('.faq-item').forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('expanded');
        });
    });
}

// ==================== NAVIGATION & PAGE HANDLING ====================
function setupNavigation() {
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page === 'home') currentPage = 'home';
            else if (page === 'ai-tools') currentPage = 'ai-tools';
            else if (page === 'tutorials') currentPage = 'tutorials';
            else if (page === 'resources') currentPage = 'resources';
            else {
                // It's a topic? Map to article
                const topic = appData.topics.find(t => t.id === page);
                if (topic) {
                    openArticle(topic.id);
                    return;
                }
            }
            renderCurrentPage();
            // Close mobile menu
            document.getElementById('nav-menu').classList.remove('active');
        });
    });

    // Hero buttons
    document.getElementById('start-learning')?.addEventListener('click', () => {
        currentPage = 'home';
        renderCurrentPage();
        window.scrollTo({ top: document.getElementById('content-area').offsetTop - 80, behavior: 'smooth' });
    });
    document.getElementById('explore-tools')?.addEventListener('click', () => {
        currentPage = 'ai-tools';
        renderCurrentPage();
    });
}

// ==================== SCROLL PROGRESS ====================
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progress-bar').style.width = scrolled + '%';
});

// ==================== MOBILE HAMBURGER ====================
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-menu').classList.toggle('active');
});

// ==================== LANGUAGE SWITCHER ====================
document.getElementById('language-switcher').addEventListener('change', (e) => {
    currentLang = e.target.value;
    applyLanguage();
});

// ==================== LOADING SCREEN ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
            document.getElementById('main-content').style.display = 'block';
        }, 500);
    }, 1500); // simulate loading
});

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
    // Set initial language
    applyLanguage();
    setupNavigation();
    renderHome(); // default home
    // Make openArticle global for inline onclick
    window.openArticle = openArticle;
});