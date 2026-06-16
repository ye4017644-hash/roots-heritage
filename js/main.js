/* ========================================================
   js/main.js - المحرك الرئيسي للمشروع (الإصدار الاحترافي النهائي)
======================================================== */

// ============================================
// 1. قاعدة بيانات المحتوى الأكاديمي (الترجمات)
// ============================================
const translations = {
    'ru': {
        introSubtitle: "НИГЕРИЙСКОЕ И ЕГИПЕТСКОЕ НАСЛЕДИЕ",
        startBtnText: "Начать Погружение",

        nexusTitle: "Корни Цивилизации",
        nexusDesc: "Выберите портал, чтобы исследовать, как нигерийское и египетское наследие сформировало современный мир.",
        btnEgypt: "🇪🇬 Древний Египет",
        btnEgyptDesc: "Исток цивилизации и наук",
        btnAfrica: "🇳🇬 Душа Нигерии",
        btnAfricaDesc: "Ритм и наследие Западной Африки",

        egyptMainTitle: "Египет: Колыбель Науки",
        egyptIntro: "Египетская цивилизация заложила фундамент для европейского Возрождения. Знания, переданные через века, до сих пор живут в нашей науке.",
        egyptMedTitle: "Медицина (Имхотеп)",
        egyptMedText: "Задолго до Гиппократа, Имхотеп заложил основы медицины. Папирус Эберса описывает хирургические операции и лекарства.",
        egyptArchTitle: "Инженерия",
        egyptArchText: "От идеально математической симметрии пирамид до сложных ирригационных систем — Египет научил мир строить вечность.",
        egyptPhilTitle: "Философия и Астрономия",
        egyptPhilText: "Точнейший солнечный календарь и глубокие размышления о мироздании вдохновили великих греческих мыслителей, таких как Платон.",

        egyptGalleryTitle: "Величие Древнего Египта",
        egyptImg1Title: "Пирамиды Гизы",
        egyptImg2Title: "Храмы Луксора",
        egyptImg3Title: "Фараоны",
        egyptImg4Title: "Древние Папирусы",

        africaMainTitle: "Нигерия: Ритм, Ткань и Бронза",
        africaIntro: "Нигерия — культурный и исторический гигант Западной Африки. Эта земля стало домом для мощных древних цивилизаций и королевств, чье наследие — это не только артефакты, но и пульсирующий ритм музыки, великолепие королевских тканей и живые традиции, которые продолжают формировать идентичность всего континента.",

        africaKingdomsTitle: "Искусство Йоруба и Ритм",
        africaKingdomsText: "Музыка — это пульс Нигерии. Традиционные барабаны 'talking drums' йоруба не просто инструменты, а средства коммуникации, передающие историю и духовные послания. Этот древний ритм продолжает жить в афробите, завоевывая мир.",
        africaNokTitle: "Королевские Ткани Адшире",
        africaNokText: "Одежда в Нигерии — символ статуса и достоинства. Знаменитые ткани Адшире (Adire) с ручной росписью и королевские наряды Асо Оке (Aso Oke) — это живые архивы культурной идентичности и истории.",
        africaBeninTitle: "Бронзовые Мастера Бенина",
        africaBeninText: "Художественное литье бронзы в королевстве Бенин достигло невероятных высот. Уникальные бронзовые маски и Бюсты Королей, созданные методом 'потерянного воска', — это не просто искусство, а священные реликвии, сохранившие облик древних правителей.",

        culture1Title: "Барабаны Аше",
        culture1Text: "Искусство традиционного ритма.",
        culture2Title: "Королевский Наряд",
        culture2Text: "Ткани Асо Оке и великолепие нигерийского текстиля.",
        culture3Title: "Бронза Бенина",
        culture3Text: "Мировые шедевры древнего литья.",

        dir: "ltr"
    },
    'ar': {
        introSubtitle: "التراث النيجيري والمصري",
        startBtnText: "ابدأ التجربة التاريخية",

        nexusTitle: "جذور الحضارة",
        nexusDesc: "اختر بوابتك لتستكشف كيف شكل التراث النيجيري والمصري معالم العالم الحديث.",
        btnEgypt: "🇪🇬 مصر القديمة",
        btnEgyptDesc: "منبع العلوم والحضارة",
        btnAfrica: "🇳🇬 روح نيجيريا",
        btnAfricaDesc: "إيقاع وتراث غرب إفريقيا",

        egyptMainTitle: "مصر: مهد الثقافة والعلوم",
        egyptIntro: "وضعت الحضارة المصرية القديمة الأساس للنهضة الأوروبية. المعارف التي توارثتها الأجيال عبر القرون لا تزال حية في علومنا حتى اليوم.",
        egyptMedTitle: "الطب (إمحوتب)",
        egyptMedText: "قبل أبقراط بقرون، أسس إمحوتب علوم الطب. تصف بردية إيبرس العمليات الجراحية والأدوية بدقة مذهلة.",
        egyptArchTitle: "الهندسة المعمارية",
        egyptArchText: "من التناظر الرياضي المثالي للأهرامات إلى أنظمة الري المعقدة، علمت مصر العالم كيف يبني صروحاً تتحدى الزمن.",
        egyptPhilTitle: "الفلسفة والفلك",
        egyptPhilText: "التقويم الشمسي الدقيق والتأملات العميقة حول الكون ألهمت كبار المفكرين الإغريق مثل أفلاطون.",

        egyptGalleryTitle: "عظمة مصر القديمة",
        egyptImg1Title: "أهرامات الجيزة",
        egyptImg2Title: "معابد الأقصر",
        egyptImg3Title: "الفراعنة",
        egyptImg4Title: "البرديات القديمة",

        africaMainTitle: "نيجيريا: الإيقاع، الأزياء، والبرونز",
        africaIntro: "نيجيريا هي العملاق الثقافي والتاريخي لغرب إفريقيا. هذه الأرض كانت موطناً لحضارات عريقة لم تترك فقط آثاراً، بل إيقاعاً نابضاً وأزياء ملكية وتراثاً حياً يشكل هوية القارة حتى اليوم.",

        africaKingdomsTitle: "فن اليوروبا والإيقاع",
        africaKingdomsText: "الموسيقى هي نبض نيجيريا. طبول 'Talking drums' التقليدية لقبائل اليوروبا ليست مجرد آلات، بل لغة تتحدث وتنقل التاريخ والرسائل الروحية. هذا الإيقاع القديم يغزو العالم اليوم عبر الأفروبيت.",
        africaNokTitle: "الأزياء الملكية (أديري وأسو أوكي)",
        africaNokText: "الأزياء في نيجيريا رمز للمكانة والفخامة. الأقمشة المنسوجة يدوياً مثل 'أديري' و'أسو أوكي' تعتبر أرشيفاً حياً يعكس الهوية الثقافية والتاريخية للبلاد.",
        africaBeninTitle: "روائع البرونز في بنين",
        africaBeninText: "وصل فن صب البرونز في مملكة بنين لقمة الإعجاز. الأقنعة البرونزية وتماثيل الملوك المصنوعة بتقنية 'الشمع المفقود' ليست مجرد فن، بل وثائق تاريخية مقدسة حفظت ملامح الحكام القدامى.",

        culture1Title: "طبول الأشي",
        culture1Text: "فن الإيقاع التراثي الأصيل.",
        culture2Title: "الزي الملكي",
        culture2Text: "فخامة نسيج أسو أوكي النيجيري.",
        culture3Title: "برونز بنين",
        culture3Text: "روائع عالمية من فن الصب القديم.",

        dir: "rtl"
    }
};

// ============================================
// 2. نظام الترجمة
// ============================================
function loadLanguage(lang) {
    const data = translations[lang];
    if (!data) return;

    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.innerText = text;
    };

    setText('intro-subtitle', data.introSubtitle);
    setText('start-btn-text', data.startBtnText);
    setText('nexus-title', data.nexusTitle);
    setText('nexus-desc', data.nexusDesc);
    setText('btn-egypt', data.btnEgypt);
    setText('btn-egypt-desc', data.btnEgyptDesc);
    setText('btn-africa', data.btnAfrica);
    setText('btn-africa-desc', data.btnAfricaDesc);

    setText('egypt-main-title', data.egyptMainTitle);
    setText('egypt-intro', data.egyptIntro);
    setText('egypt-med-title', data.egyptMedTitle);
    setText('egypt-med-text', data.egyptMedText);
    setText('egypt-arch-title', data.egyptArchTitle);
    setText('egypt-arch-text', data.egyptArchText);
    setText('egypt-phil-title', data.egyptPhilTitle);
    setText('egypt-phil-text', data.egyptPhilText);
    setText('egypt-gallery-title', data.egyptGalleryTitle);
    setText('egypt-img1-title', data.egyptImg1Title);
    setText('egypt-img2-title', data.egyptImg2Title);
    setText('egypt-img3-title', data.egyptImg3Title);
    setText('egypt-img4-title', data.egyptImg4Title);

    setText('africa-main-title', data.africaMainTitle);
    setText('africa-intro', data.africaIntro);
    setText('africa-kingdoms-title', data.africaKingdomsTitle);
    setText('africa-kingdoms-text', data.africaKingdomsText);
    setText('africa-nok-title', data.africaNokTitle);
    setText('africa-nok-text', data.africaNokText);
    setText('africa-benin-title', data.africaBeninTitle);
    setText('africa-benin-text', data.africaBeninText);
    setText('culture1-title', data.culture1Title);
    setText('culture1-text', data.culture1Text);
    setText('culture2-title', data.culture2Title);
    setText('culture2-text', data.culture2Text);
    setText('culture3-title', data.culture3Title);
    setText('culture3-text', data.culture3Text);

    document.documentElement.dir = data.dir;
    document.documentElement.lang = lang;
}

window.changeLanguage = function (lang) {
    document.querySelectorAll('.lang-switcher button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    loadLanguage(lang);
};

// ============================================
// 3. نظام الصوت المتقدم (Global Audio Controller)
// ============================================
let isSoundActive = false; // الصوت مقفول افتراضياً
let currentRealm = 'nexus'; // تتبع الصفحة الحالية

window.toggleGlobalSound = function () {
    isSoundActive = !isSoundActive;
    const soundIcon = document.getElementById('sound-icon');

    if (isSoundActive) {
        soundIcon.innerText = '🔊';
        fadeAudio(`audio-${currentRealm}`);
    } else {
        soundIcon.innerText = '🔇';
        // لما نقفل الصوت، نلف على كل الملفات ونفصلها بنعومة
        const allAudios = document.querySelectorAll('audio');
        allAudios.forEach(audio => {
            if (!audio.paused) {
                gsap.killTweensOf(audio);
                gsap.to(audio, { volume: 0, duration: 1, onComplete: () => audio.pause() });
            }
        });
    }
};

window.fadeAudio = function (newAudioId) {
    if (!isSoundActive) return; // لو اليوزر قافل الصوت، متعملش حاجة

    const targetAudio = document.getElementById(newAudioId);
    const allAudios = document.querySelectorAll('audio');

    // نلف على كل ملفات الصوت اللي في الموقع
    allAudios.forEach(audio => {
        gsap.killTweensOf(audio); // نوقف أي أنيميشن قديم عشان التداخل

        if (audio === targetAudio) {
            // ده الصوت بتاع الصفحة اللي إحنا فيها: نشغله ونعليه
            if (audio.paused) {
                audio.volume = 0;
                audio.play().catch(e => console.log("Audio play blocked by browser"));
            }
            gsap.to(audio, { volume: 0.4, duration: 1.5 });
        } else {
            // ده أي صوت تاني: نوطيه ونوقفه فوراً
            if (!audio.paused) {
                gsap.to(audio, {
                    volume: 0,
                    duration: 1.5,
                    onComplete: () => audio.pause()
                });
            }
        }
    });
};
// ============================================
// 4. تجربة البداية (Intro Screen)
// ============================================
window.startExperience = function () {
    const introScreen = document.getElementById('intro-screen');
    introScreen.style.opacity = '0';
    introScreen.style.visibility = 'hidden';
    setTimeout(() => {
        introScreen.style.display = 'none';
        document.getElementById('main-header').classList.remove('hidden-element');
        document.getElementById('realm-nexus').classList.remove('hidden-realm');
        document.getElementById('realm-nexus').classList.add('active-realm');
        // شيلنا تشغيل الصوت التلقائي من هنا عشان زرار المايسترو يشتغل براحته
    }, 1000);
};

// ============================================
// 5. التنقل بين العوالم (Realm Switching)
// ============================================
window.switchRealm = function (targetRealmId) {
    const allRealms = document.querySelectorAll('.realm');
    allRealms.forEach(realm => realm.classList.remove('active-realm'));

    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const mapContainer = document.getElementById('map-container');

    if (targetRealmId === 'africa') {
        cursor.classList.add('africa-mode');
        cursorDot.classList.add('africa-mode');
        if (mapContainer) mapContainer.style.display = 'none';
    } else {
        cursor.classList.remove('africa-mode');
        cursorDot.classList.remove('africa-mode');
        if (mapContainer && targetRealmId === 'nexus') mapContainer.style.display = 'flex';
    }

    currentRealm = targetRealmId; // تحديث اسم العالم الحالي
    fadeAudio(`audio-${targetRealmId}`); // تشغيل المزيكا الخاصة بالعالم ده (لو الصوت شغال)

    setTimeout(() => {
        allRealms.forEach(realm => realm.classList.add('hidden-realm'));
        const nextRealm = document.getElementById(`realm-${targetRealmId}`);
        nextRealm.classList.remove('hidden-realm');
        window.scrollTo(0, 0);
        setTimeout(() => {
            nextRealm.classList.add('active-realm');
            initScrollReveal();
        }, 50);
    }, 800);
};

// ============================================
// 6. التفاعلات الدقيقة (Mouse & Interactions)
// ============================================
function initMicroInteractions() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const mapImage = document.getElementById('africa-map');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX - 15, y: e.clientY - 15, duration: 0.1, ease: "power2.out" });
        gsap.to(cursorDot, { x: e.clientX - 3, y: e.clientY - 3, duration: 0.05 });

        if (mapImage && document.getElementById('realm-nexus').classList.contains('active-realm')) {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const tiltX = ((e.clientY / h) - 0.5) * -10;
            const tiltY = ((e.clientX / w) - 0.5) * 10;
            gsap.to(mapImage, { rotateX: tiltX, rotateY: tiltY, duration: 0.8, ease: "power2.out" });
        }
    });

    const interactiveSelectors = 'button, a, .portal-btn, .logo, .panel, .culture-card';
    document.body.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactiveSelectors)) {
            cursor.classList.add('active');
            cursorDot.classList.add('active');
            gsap.to(cursor, { scale: 1.8, duration: 0.3 });
        }
    });
    document.body.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactiveSelectors)) {
            cursor.classList.remove('active');
            cursorDot.classList.remove('active');
            gsap.to(cursor, { scale: 1, duration: 0.3 });
        }
    });
}

// ============================================
// 7. معرض الصور التفاعلي لمصر
// ============================================
function initGallery() {
    const panels = document.querySelectorAll('.panel');
    panels.forEach(panel => {
        panel.addEventListener('click', () => {
            panels.forEach(p => p.classList.remove('active'));
            panel.classList.add('active');
        });
    });
}

// ============================================
// 8. ظهور العناصر بالتدريج
// ============================================
function initScrollReveal() {
    document.querySelectorAll('.reveal-element').forEach(el => el.classList.remove('visible'));
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-element').forEach(el => observer.observe(el));
}

// ============================================
// 9. التهيئة النهائية
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    loadLanguage('ru'); // الروسي كلغة أساسية
    initMicroInteractions();
    initGallery();
    initScrollReveal();
});