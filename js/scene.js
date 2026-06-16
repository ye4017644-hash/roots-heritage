/* ========================================================
   المحرك البصري (Three.js Scene Engine)
   التحديث: دعم استيراد نماذج GLB، التحكم التفاعلي، والإضاءة المتقدمة
======================================================== */

let scene, camera, renderer, model, controls;

/**
 * دالة تهيئة البيئة ثلاثية الأبعاد
 */
function init3D() {
    // 1. إنشاء المشهد (Scene)
    scene = new THREE.Scene();

    // 2. إعداد الكاميرا (Perspective Camera)
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 7; // ضبط المسافة بما يتناسب مع حجم الخريطة

    // 3. المحرك الرسومي (WebGL Renderer)
    renderer = new THREE.WebGLRenderer({ 
        antialias: true, // تنعيم الحواف لرفع الجودة
        alpha: true      // خلفية شفافة لدمج الـ 3D مع تصميم الـ CSS
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.outputEncoding = THREE.sRGBEncoding; // معالجة الألوان لتبدو واقعية
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // 4. نظام الإضاءة السينمائي (Cinematic Lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); // إضاءة عامة للمشهد
    scene.add(ambientLight);

    // إضاءة ذهبية موجهة لمحاكاة التوهج في الصورة الأصلية
    const goldLight = new THREE.DirectionalLight(0xD4AF37, 2); 
    goldLight.position.set(5, 5, 5);
    scene.add(goldLight);

    // إضاءة نقطية إضافية لإبراز التضاريس
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(-5, 3, 5);
    scene.add(pointLight);

    // 5. محرك استيراد المجسمات (GLTF Loader Logic)
    const loader = new THREE.GLTFLoader();
    
    // تحميل خريطة إفريقيا (تأكد من وجود الملف في assets/models/africa_3d_map.glb)
    loader.load(
        'assets/models/africa_3d_map.glb',
        function(gltf) {
            model = gltf.scene;

            // هندسة المقياس (Scale): تعديل الحجم ليناسب إطار العرض
            model.scale.set(1.2, 1.2, 1.2); 

            // توسيط المجسم تلقائياً في مركز المشهد
            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            model.position.sub(center); 

            // تطبيق الخامات الذهبية والمعدنية برمجياً (Material Processing)
            model.traverse((node) => {
                if (node.isMesh) {
                    node.material.metalness = 0.7; // زيادة الانعكاس المعدني
                    node.material.roughness = 0.3; // تقليل الخشونة للمعان أفضل
                }
            });

            scene.add(model);
            console.log("تم تحميل خريطة إفريقيا ثلاثية الأبعاد بنجاح.");
        },
        function(xhr) {
            console.log((xhr.loaded / xhr.total * 100) + '% تم تحميله');
        },
        function(error) {
            console.error('فشل المحرك في تحميل المجسم:', error);
        }
    );

    // 6. تهيئة وحدة التحكم التفاعلية (OrbitControls)
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;   // تأثير القصور الذاتي لنعومة الحركة
    controls.dampingFactor = 0.05;
    controls.enablePan = false;      // منع تحريك الخريطة بعيداً عن المركز
    controls.minDistance = 4;        // أدنى تقريب للكاميرا
    controls.maxDistance = 12;       // أقصى إبعاد للكاميرا

    // بدء دورة التحريك
    animate();
}

/**
 * حلقة التحريك (Render Loop)
 */
function animate() {
    requestAnimationFrame(animate);

    // إضافة حركة دوران تلقائية (Auto-Rotation)
    if (model) {
        model.rotation.y += 0.003; 
        
        // تأثير الطفو (Floating Effect) باستخدام دالة رياضية جيبية
        model.position.y = Math.sin(Date.now() * 0.001) * 0.1;
    }

    // تحديث أدوات التحكم في كل إطار
    if (controls) controls.update();

    renderer.render(scene, camera);
}

/**
 * معالج استجابة حجم الشاشة
 */
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// إطلاق المحرك عند تحميل الملف
init3D();