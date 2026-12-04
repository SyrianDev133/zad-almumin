const allChapters = chaptersData.chapters;
let currentSurahId = null;
let currentTypeFilter = 'all';
let currentFontSize = parseInt(localStorage.getItem('quranFontSize')) || 23;
let selectedAyahData = null;

const juzData = [
    { juz: 1, name: "الجزء الأول", surahs: [{ id: 1, start: 1, end: 7 }, { id: 2, start: 1, end: 141 }] },
    { juz: 2, name: "الجزء الثاني", surahs: [{ id: 2, start: 142, end: 252 }] },
    { juz: 3, name: "الجزء الثالث", surahs: [{ id: 2, start: 253, end: 286 }, { id: 3, start: 1, end: 92 }] },
    { juz: 4, name: "الجزء الرابع", surahs: [{ id: 3, start: 93, end: 200 }, { id: 4, start: 1, end: 23 }] },
    { juz: 5, name: "الجزء الخامس", surahs: [{ id: 4, start: 24, end: 147 }] },
    { juz: 6, name: "الجزء السادس", surahs: [{ id: 4, start: 148, end: 176 }, { id: 5, start: 1, end: 81 }] },
    { juz: 7, name: "الجزء السابع", surahs: [{ id: 5, start: 82, end: 120 }, { id: 6, start: 1, end: 110 }] },
    { juz: 8, name: "الجزء الثامن", surahs: [{ id: 6, start: 111, end: 165 }, { id: 7, start: 1, end: 87 }] },
    { juz: 9, name: "الجزء التاسع", surahs: [{ id: 7, start: 88, end: 206 }, { id: 8, start: 1, end: 40 }] },
    { juz: 10, name: "الجزء العاشر", surahs: [{ id: 8, start: 41, end: 75 }, { id: 9, start: 1, end: 92 }] },
    { juz: 11, name: "الجزء الحادي عشر", surahs: [{ id: 9, start: 93, end: 129 }, { id: 10, start: 1, end: 109 }, { id: 11, start: 1, end: 5 }] },
    { juz: 12, name: "الجزء الثاني عشر", surahs: [{ id: 11, start: 6, end: 123 }, { id: 12, start: 1, end: 52 }] },
    { juz: 13, name: "الجزء الثالث عشر", surahs: [{ id: 12, start: 53, end: 111 }, { id: 13, start: 1, end: 43 }, { id: 14, start: 1, end: 52 }] },
    { juz: 14, name: "الجزء الرابع عشر", surahs: [{ id: 15, start: 1, end: 99 }, { id: 16, start: 1, end: 128 }] },
    { juz: 15, name: "الجزء الخامس عشر", surahs: [{ id: 17, start: 1, end: 111 }, { id: 18, start: 1, end: 74 }] },
    { juz: 16, name: "الجزء السادس عشر", surahs: [{ id: 18, start: 75, end: 110 }, { id: 19, start: 1, end: 98 }, { id: 20, start: 1, end: 135 }] },
    { juz: 17, name: "الجزء السابع عشر", surahs: [{ id: 21, start: 1, end: 112 }, { id: 22, start: 1, end: 78 }] },
    { juz: 18, name: "الجزء الثامن عشر", surahs: [{ id: 23, start: 1, end: 118 }, { id: 24, start: 1, end: 64 }, { id: 25, start: 1, end: 20 }] },
    { juz: 19, name: "الجزء التاسع عشر", surahs: [{ id: 25, start: 21, end: 77 }, { id: 26, start: 1, end: 227 }, { id: 27, start: 1, end: 55 }] },
    { juz: 20, name: "الجزء العشرون", surahs: [{ id: 27, start: 56, end: 93 }, { id: 28, start: 1, end: 88 }, { id: 29, start: 1, end: 45 }] },
    { juz: 21, name: "الجزء الحادي والعشرون", surahs: [{ id: 29, start: 46, end: 69 }, { id: 30, start: 1, end: 60 }, { id: 31, start: 1, end: 34 }, { id: 32, start: 1, end: 30 }, { id: 33, start: 1, end: 30 }] },
    { juz: 22, name: "الجزء الثاني والعشرون", surahs: [{ id: 33, start: 31, end: 73 }, { id: 34, start: 1, end: 54 }, { id: 35, start: 1, end: 45 }, { id: 36, start: 1, end: 27 }] },
    { juz: 23, name: "الجزء الثالث والعشرون", surahs: [{ id: 36, start: 28, end: 83 }, { id: 37, start: 1, end: 182 }, { id: 38, start: 1, end: 88 }, { id: 39, start: 1, end: 31 }] },
    { juz: 24, name: "الجزء الرابع والعشرون", surahs: [{ id: 39, start: 32, end: 75 }, { id: 40, start: 1, end: 85 }, { id: 41, start: 1, end: 46 }] },
    { juz: 25, name: "الجزء الخامس والعشرون", surahs: [{ id: 41, start: 47, end: 54 }, { id: 42, start: 1, end: 53 }, { id: 43, start: 1, end: 89 }, { id: 44, start: 1, end: 59 }, { id: 45, start: 1, end: 37 }] },
    { juz: 26, name: "الجزء السادس والعشرون", surahs: [{ id: 46, start: 1, end: 35 }, { id: 47, start: 1, end: 38 }, { id: 48, start: 1, end: 29 }, { id: 49, start: 1, end: 18 }, { id: 50, start: 1, end: 45 }, { id: 51, start: 1, end: 30 }] },
    { juz: 27, name: "الجزء السابع والعشرون", surahs: [{ id: 51, start: 31, end: 60 }, { id: 52, start: 1, end: 49 }, { id: 53, start: 1, end: 62 }, { id: 54, start: 1, end: 55 }, { id: 55, start: 1, end: 78 }, { id: 56, start: 1, end: 96 }, { id: 57, start: 1, end: 29 }] },
    { juz: 28, name: "الجزء الثامن والعشرون", surahs: [{ id: 58, start: 1, end: 22 }, { id: 59, start: 1, end: 24 }, { id: 60, start: 1, end: 13 }, { id: 61, start: 1, end: 14 }, { id: 62, start: 1, end: 11 }, { id: 63, start: 1, end: 11 }, { id: 64, start: 1, end: 18 }, { id: 65, start: 1, end: 12 }, { id: 66, start: 1, end: 12 }] },
    { juz: 29, name: "الجزء التاسع والعشرون", surahs: [{ id: 67, start: 1, end: 30 }, { id: 68, start: 1, end: 52 }, { id: 69, start: 1, end: 52 }, { id: 70, start: 1, end: 44 }, { id: 71, start: 1, end: 28 }, { id: 72, start: 1, end: 28 }, { id: 73, start: 1, end: 20 }, { id: 74, start: 1, end: 56 }, { id: 75, start: 1, end: 40 }, { id: 76, start: 1, end: 31 }, { id: 77, start: 1, end: 50 }] },
    { juz: 30, name: "الجزء الثلاثون (عمّ)", surahs: [{ id: 78, start: 1, end: 40 }, { id: 79, start: 1, end: 46 }, { id: 80, start: 1, end: 42 }, { id: 81, start: 1, end: 29 }, { id: 82, start: 1, end: 19 }, { id: 83, start: 1, end: 36 }, { id: 84, start: 1, end: 25 }, { id: 85, start: 1, end: 22 }, { id: 86, start: 1, end: 17 }, { id: 87, start: 1, end: 19 }, { id: 88, start: 1, end: 26 }, { id: 89, start: 1, end: 30 }, { id: 90, start: 1, end: 20 }, { id: 91, start: 1, end: 15 }, { id: 92, start: 1, end: 21 }, { id: 93, start: 1, end: 11 }, { id: 94, start: 1, end: 8 }, { id: 95, start: 1, end: 8 }, { id: 96, start: 1, end: 19 }, { id: 97, start: 1, end: 5 }, { id: 98, start: 1, end: 8 }, { id: 99, start: 1, end: 8 }, { id: 100, start: 1, end: 11 }, { id: 101, start: 1, end: 11 }, { id: 102, start: 1, end: 8 }, { id: 103, start: 1, end: 3 }, { id: 104, start: 1, end: 9 }, { id: 105, start: 1, end: 5 }, { id: 106, start: 1, end: 4 }, { id: 107, start: 1, end: 7 }, { id: 108, start: 1, end: 3 }, { id: 109, start: 1, end: 6 }, { id: 110, start: 1, end: 3 }, { id: 111, start: 1, end: 5 }, { id: 112, start: 1, end: 4 }, { id: 113, start: 1, end: 5 }, { id: 114, start: 1, end: 6 }] }
];

if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    document.getElementById('theme-toggle').innerText = '☀️ نهاري';
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    document.getElementById('theme-toggle').innerText = isDark ? '☀️ نهاري' : '🌙 ليلي';
}

function switchTab(tab) {
    closeAyahBar();
    document.getElementById('tab-quran').style.display = tab === 'quran' ? 'block' : 'none';
    document.getElementById('tab-azkar').style.display = tab === 'azkar' ? 'block' : 'none';
    document.getElementById('tab-tasbih').style.display = tab === 'tasbih' ? 'block' : 'none';
    document.getElementById('tab-support').style.display = tab === 'support' ? 'block' : 'none';
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    document.getElementById('nav-' + tab).classList.add('active');

    if (tab === 'quran') {
        document.getElementById('header-title').innerText = currentSurahId ? 'سورة ' + allChapters.find(c => c.id === currentSurahId).name : 'زاد مؤمن';
    } else if (tab === 'azkar') {
        document.getElementById('header-title').innerText = 'حصن المسلم والأذكار';
        loadAzkar('morning');
    } else if (tab === 'tasbih') {
        document.getElementById('header-title').innerText = 'السبحة الإلكترونية';
    } else if (tab === 'support') {
        document.getElementById('header-title').innerText = 'ادعمنا وشارك الأجر';
    }
}

function copyDailyAyah() {
    const text = document.getElementById('daily-ayah-text').innerText;
    navigator.clipboard.writeText(text);
    alert('تم نسخ الآية الكريمة 📋');
}

function setTypeFilter(type) {
    currentTypeFilter = type;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('f-' + type).classList.add('active');
    
    const searchInput = document.getElementById('search');
    if (type === 'juz') {
        searchInput.style.display = 'none';
        displayJuzList();
    } else {
        searchInput.style.display = 'block';
        filterSurahs();
    }
}

function displayJuzList() {
    const container = document.getElementById('surahs-container');
    container.innerHTML = '';
    juzData.forEach(j => {
        const firstSurah = allChapters.find(c => c.id === j.surahs[0].id);
        const lastSurah = allChapters.find(c => c.id === j.surahs[j.surahs.length - 1].id);
        const rangeText = firstSurah.id === lastSurah.id 
            ? `سورة ${firstSurah.name} (آية ${j.surahs[0].start} - ${j.surahs[0].end})`
            : `من سورة ${firstSurah.name} إلى سورة ${lastSurah.name}`;

        container.innerHTML += `
            <div class="surah-card" onclick="openJuzDetails(${j.juz})">
                <div style="display:flex; align-items:center; gap:12px;">
                    <div class="surah-num">${j.juz}</div>
                    <div>
                        <div style="font-weight:bold; font-size:17px;">${j.name}</div>
                        <div style="font-size:13px; color:var(--sub-text);">${rangeText}</div>
                    </div>
                </div>
                <span style="color:var(--primary); font-weight:bold;">تصفح ◄</span>
            </div>
        `;
    });
}
function openJuzDetails(juzNum) {
    const juzObj = juzData.find(j => j.juz === juzNum);
    const container = document.getElementById('surahs-container');
    container.innerHTML = `
        <div class="juz-header-bar">
            <span style="font-weight:bold; font-size:17px; color:var(--primary);">📖 سور ${juzObj.name}</span>
            <button onclick="displayJuzList()" style="background:#dc3545; color:white; border:none; padding:6px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">← الأجزاء</button>
        </div>
    `;

    juzObj.surahs.forEach(item => {
        const ch = allChapters.find(c => c.id === item.id);
        container.innerHTML += `
            <div class="surah-card" onclick="openSurah(${ch.id}, ${item.start})">
                <div style="display:flex; align-items:center; gap:12px;">
                    <div class="surah-num">${ch.id}</div>
                    <div>
                        <div style="font-weight:bold; font-size:18px;">سورة ${ch.name}</div>
                        <div style="font-size:13px; color:var(--sub-text);">الآيات: من ${item.start} إلى ${item.end}</div>
                    </div>
                </div>
                <span style="color:var(--primary); font-weight:bold;">اقرأ ◄</span>
            </div>
        `;
    });
    window.scrollTo(0, 0);
}

function filterSurahs() {
    const query = document.getElementById('search').value;
    const filtered = allChapters.filter(c => {
        const matchName = c.name.includes(query);
        const matchType = currentTypeFilter === 'all' || c.type === currentTypeFilter;
        return matchName && matchType;
    });
    displaySurahs(filtered);
}

function displaySurahs(chapters) {
    const container = document.getElementById('surahs-container');
    container.innerHTML = '';
    chapters.forEach(ch => {
        container.innerHTML += `
            <div class="surah-card" onclick="openSurah(${ch.id}, 1)">
                <div style="display:flex; align-items:center; gap:12px;">
                    <div class="surah-num">${ch.id}</div>
                    <div>
                        <div style="font-weight:bold; font-size:18px;">سورة ${ch.name}</div>
                        <div style="font-size:13px; color:var(--sub-text);">${ch.type === 'meccan' ? 'مكية' : 'مدنية'} • ${ch.total_verses} آية</div>
                    </div>
                </div>
                <span style="color:var(--primary); font-weight:bold;">اقرأ ◄</span>
            </div>
        `;
    });
}

function openSurah(id, startVerse = 1) {
    currentSurahId = id;
    closeAyahBar();
    const chapter = allChapters.find(c => c.id === id);
    const verses = versesData[id] || [];
    
    document.getElementById('surah-list-view').style.display = 'none';
    document.getElementById('surah-read-view').style.display = 'block';
    document.getElementById('header-title').innerText = 'سورة ' + chapter.name;

    const ayahsBox = document.getElementById('ayahs-container');
    ayahsBox.style.fontSize = currentFontSize + 'px';

    let html = '';
    if (id !== 1 && id !== 9) {
        html += `<div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>`;
    }
    verses.forEach(v => {
        const safeText = v.text.replace(/'/g, "\\'");
        html += `<span class="ayah-span" id="v-${v.verse}" onclick="selectAyah(${v.verse}, '${safeText}', this)">${v.text} <span class="ayah-num">﴿${v.verse}﴾</span></span> `;
    });
    
    ayahsBox.innerHTML = html;

    if (startVerse > 1) {
        setTimeout(() => {
            const targetEl = document.getElementById('v-' + startVerse);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                targetEl.classList.add('selected');
                setTimeout(() => targetEl.classList.remove('selected'), 2500);
            }
        }, 100);
    } else {
        window.scrollTo(0, 0);
    }
}

function selectAyah(verseNum, verseText, el) {
    document.querySelectorAll('.ayah-span').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected');
    const chapter = allChapters.find(c => c.id === currentSurahId);
    selectedAyahData = {
        surahName: chapter.name,
        verseNum: verseNum,
        text: verseText
    };
    document.getElementById('selected-ayah-label').innerText = `سورة ${chapter.name} - آية ${verseNum}`;
    document.getElementById('ayah-action-bar').style.display = 'flex';
}

function closeAyahBar() {
    document.getElementById('ayah-action-bar').style.display = 'none';
    document.querySelectorAll('.ayah-span').forEach(s => s.classList.remove('selected'));
    selectedAyahData = null;
}

function copySelectedAyah() {
    if (!selectedAyahData) return;
    const formatted = `﴿${selectedAyahData.text}﴾ [سورة ${selectedAyahData.surahName}: ${selectedAyahData.verseNum}]`;
    navigator.clipboard.writeText(formatted);
    alert('تم نسخ الآية الكريمة 📋');
    closeAyahBar();
}

function shareSelectedAyah() {
    if (!selectedAyahData) return;
    const formatted = `﴿${selectedAyahData.text}﴾\n[سورة ${selectedAyahData.surahName}: ${selectedAyahData.verseNum}]\n\nعبر تطبيق زاد مؤمن 📖`;
    if (navigator.share) {
        navigator.share({ text: formatted });
    } else {
        navigator.clipboard.writeText(formatted);
        alert('تم نسخ الآية لمشاركتها 📋');
    }
    closeAyahBar();
}

function goBack() {
    currentSurahId = null;
    closeAyahBar();
    document.getElementById('surah-read-view').style.display = 'none';
    document.getElementById('surah-list-view').style.display = 'block';
    document.getElementById('header-title').innerText = 'زاد مؤمن';
    checkBookmark();
}

function changeFontSize(delta) {
    currentFontSize = Math.min(38, Math.max(16, currentFontSize + delta));
    document.getElementById('ayahs-container').style.fontSize = currentFontSize + 'px';
    localStorage.setItem('quranFontSize', currentFontSize);
}

function checkBookmark() {
    const savedId = localStorage.getItem('savedSurahId');
    const savedName = localStorage.getItem('savedSurahName');
    const banner = document.getElementById('bookmark-card');
    if (savedId && savedName) {
        banner.style.display = 'flex';
        document.getElementById('bookmark-text').innerText = '🔖 متابعة: سورة ' + savedName;
    }
}

function saveBookmark() {
    if (!currentSurahId) return;
    const chapter = allChapters.find(c => c.id === currentSurahId);
    localStorage.setItem('savedSurahId', chapter.id);
    localStorage.setItem('savedSurahName', chapter.name);
    alert('✅ تم حفظ العلامة عند سورة ' + chapter.name);
}

function openSavedSurah() {
    const savedId = parseInt(localStorage.getItem('savedSurahId'));
    if (savedId) openSurah(savedId, 1);
}

const azkarDB = {
    morning: [
        { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
        { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", count: 1 },
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3 },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
        { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.", count: 3 },
        { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1 }
    ],
    evening: [
        { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
        { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: 1 },
        { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
        { text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ.", count: 3 }
    ],
    prayer: [
        { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1 },
        { text: "سُبْحَانَ اللَّهِ.", count: 33 },
        { text: "الْحَمْدُ لِلَّهِ.", count: 33 },
        { text: "اللَّهُ أَكْبَرُ.", count: 33 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
        { text: "قراءة آية الكرسي: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾", count: 1 }
    ],
    khatm: [
        { text: "اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً.", count: 1 },
        { text: "اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نَسِيتُ وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ.", count: 1 },
        { text: "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ.", count: 1 },
        { text: "اللَّهُمَّ اجْعَلْ خَيْرَ عُمْرِي آخِرَهُ وَخَيْرَ عَمَلِي خَوَاتِيمَهُ وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ فِيهِ.", count: 1 },
        { text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ، وَصَلَّى اللَّهُ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.", count: 1 }
    ]
};

function loadAzkar(category) {
    document.querySelectorAll('.azkar-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('az-' + category).classList.add('active');
    
    const container = document.getElementById('azkar-container');
    container.innerHTML = '';
    azkarDB[category].forEach((item, index) => {
        container.innerHTML += `
            <div class="zikr-card" id="zikr-${index}" onclick="countZikr(${index})">
                <div class="zikr-text">${item.text}</div>
                <div class="zikr-footer">
                    <span>اضغط على البطاقة للعد</span>
                    <span class="zikr-count-badge" id="badge-${index}">${item.count}</span>
                </div>
            </div>
        `;
    });
}

function countZikr(index) {
    const badge = document.getElementById('badge-' + index);
    let current = parseInt(badge.innerText);
    if (current > 1) {
        badge.innerText = current - 1;
        if (navigator.vibrate) navigator.vibrate(30);
    } else {
        const card = document.getElementById('zikr-' + index);
        card.style.opacity = '0.4';
        badge.innerText = '✓ تم';
        badge.style.background = '#6c757d';
        if (navigator.vibrate) navigator.vibrate([50, 50, 50]);
    }
}

let tasbihCount = 0;
let tasbihTotal = parseInt(localStorage.getItem('tasbihTotal')) || 0;
document.getElementById('tasbih-total').innerText = tasbihTotal;

function incrementTasbih() {
    tasbihCount++;
    tasbihTotal++;
    localStorage.setItem('tasbihTotal', tasbihTotal);
    
    document.getElementById('tasbih-count').innerText = tasbihCount;
    document.getElementById('tasbih-total').innerText = tasbihTotal;
    
    const mod = tasbihCount % 33 === 0 ? 33 : tasbihCount % 33;
    document.getElementById('tasbih-round').innerText = mod + ' / 33';
    
    if (navigator.vibrate) {
        if (tasbihCount % 33 === 0) navigator.vibrate([100, 50, 100]);
        else navigator.vibrate(25);
    }
}

function resetCurrentTasbih() {
    tasbihCount = 0;
    document.getElementById('tasbih-count').innerText = 0;
    document.getElementById('tasbih-round').innerText = '0 / 33';
}

function copyShamCash() {
    const code = document.getElementById('shamcash-id').innerText;
    navigator.clipboard.writeText(code);
    alert('✅ تم نسخ حساب شام كاش بنجاح! جزاك الله خيراً');
}

function shareApp() {
    const appUrl = "https://thunderous-jelly-c4218c.netlify.app";
    const shareText = "📖 تطبيق زاد مؤمن: المصحف الشريف كاملاً بالرسم العثماني مع الأذكار والسبحة الإلكترونية بدون إنترنت ومجاناً بدون إعلانات.\n\nحمّله أو تصفحه الآن:\n" + appUrl;
    if (navigator.share) {
        navigator.share({
            title: 'تطبيق زاد مؤمن',
            text: shareText,
            url: appUrl
        });
    } else {
        navigator.clipboard.writeText(shareText);
        alert('✅ تم نسخ رابط التطبيق ورسالة المشاركة! الصقها في واتساب أو فيسبوك');
    }
}


checkBookmark();
displaySurahs(allChapters);
