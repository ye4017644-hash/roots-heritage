/* ========================================================
   نظام المعالجة الصوتية (Audio Processing & Visualizer)
======================================================== */

let audioContext, analyser, source, audio;
let isPlaying = false;
const canvas = document.getElementById('audio-visualizer');
const ctx = canvas.getContext('2d');
const playBtn = document.getElementById('play-btn');

// هندسة أبعاد مساحة الرسم لتتطابق مع الواجهة
canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

// دالة تهيئة محرك الصوت (لا تعمل إلا بعد تفاعل المستخدم لتخطي سياسات الأمان في المتصفحات)
function initAudio() {
    // إنشاء كائن الصوت الأساسي (يجب وضع مسار ملف صوتي حقيقي هنا)
    audio = new Audio('assets/audio/track.mp3'); 
    audio.crossOrigin = "anonymous"; 
    audio.loop = true;

    // تهيئة سياق الصوت (AudioContext) المتوافق مع جميع المتصفحات
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // إنشاء عقدة التحليل لاستخراج بيانات الترددات (Analyzer Node)
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256; // دقة التحليل (ينتج عنها 128 نقطة بيانات)
    
    // ربط مسار الإشارة (Signal Flow)
    source = audioContext.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    // بدء حلقة الرسم
    drawVisualizer();
}

// دالة الرسم المستمر للموجات (Visualizer Loop)
function drawVisualizer() {
    requestAnimationFrame(drawVisualizer);

    if (!analyser) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    // استخراج سعة الترددات اللحظية
    analyser.getByteFrequencyData(dataArray);

    // مسح الإطار السابق (Frame Clearing)
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // حساب عرض كل عمود بناءً على مساحة الشاشة
    const barWidth = (canvas.width / bufferLength) * 2.5;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
        // قسمة الارتفاع ليتناسب مع حاوية العرض
        const barHeight = dataArray[i] / 3; 

        // توليد لون ديناميكي (يعتمد على الهوية البصرية: ذهبي/ترابي)
        // يتغير سطوع اللون بناءً على قوة التردد الصوتي
        const r = 212 + (barHeight / 2); // Red
        const g = 175 - (barHeight / 4); // Green
        const b = 55;  // Blue

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

        x += barWidth + 1;
    }
}

// معالج حدث زر التشغيل (Event Listener)
playBtn.addEventListener('click', () => {
    // التهيئة المتأخرة (Lazy Initialization)
    if (!audioContext) {
        initAudio(); 
    }

    // إيقاظ سياق الصوت في حال قام المتصفح بتعليقه
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    // إدارة حالة التشغيل (State Management)
    if (isPlaying) {
        audio.pause();
        playBtn.innerText = "🎵 Воспроизвести музыку"; // العودة للحالة الافتراضية
        playBtn.style.opacity = "1";
    } else {
        audio.play();
        playBtn.innerText = "⏸ Пауза"; // تغيير النص عند التشغيل
        playBtn.style.opacity = "0.8";
    }
    
    isPlaying = !isPlaying;
});

// التعامل مع تغيير حجم النافذة (Responsiveness)
window.addEventListener('resize', () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
});