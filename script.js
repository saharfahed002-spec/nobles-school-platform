function compressImageDataUrl(dataUrl, maxWidth = 900, quality = 0.72) {
    return new Promise((resolve) => {
        if (!dataUrl || !dataUrl.startsWith("data:image/")) {
            resolve(dataUrl);
            return;
        }
        const img = new Image();
        img.onload = function() {
            let width = img.width;
            let height = img.height;
            if (width > maxWidth) {
                height = Math.round((height * maxWidth) / width);
                width = maxWidth;
            }
            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);
            let compressed = canvas.toDataURL("image/jpeg", quality);
            let q = quality;
            while (compressed.length > 750000 && q > 0.3) {
                q -= 0.1;
                compressed = canvas.toDataURL("image/jpeg", q);
            }
            resolve(compressed);
        };
        img.onerror = function() {
            resolve(dataUrl);
        };
        img.src = dataUrl;
    });
}

let uploadedBase64Image = "";
let uploadedStarImage = "";
let uploadedTimetableImage = "";

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = async function(e) {
            uploadedBase64Image = await compressImageDataUrl(e.target.result, 900, 0.72);
            document.getElementById("genImg").value = uploadedBase64Image;
        };
        reader.readAsDataURL(file);
    }
}

function handleStarImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = async function(e) {
            uploadedStarImage = await compressImageDataUrl(e.target.result, 800, 0.72);
            document.getElementById("starImg").value = uploadedStarImage;
        };
        reader.readAsDataURL(file);
    }
}

function handleTimetableImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = async function(e) {
            uploadedTimetableImage = await compressImageDataUrl(e.target.result, 1100, 0.75);
            document.getElementById("ttImg").value = uploadedTimetableImage;
        };
        reader.readAsDataURL(file);
    }
}

function toggleTimetableMode(mode) {
    let manualBox = document.getElementById("ttManualBox");
    let imageBox = document.getElementById("ttImageBox");
    if (!manualBox || !imageBox) return;
    if (mode === "image") {
        manualBox.classList.add("hidden");
        imageBox.classList.remove("hidden");
    } else {
        manualBox.classList.remove("hidden");
        imageBox.classList.add("hidden");
    }
}

function checkUserName() {
    let savedName = localStorage.getItem("nobles_user_name");
    if (!savedName) {
        document.getElementById("userModal").classList.remove("hidden");
    } else {
        showUserWelcome(savedName);
    }
}

async function submitRegistration() {
    let fullName = document.getElementById("regFullName").value.trim();

    if (!fullName) {
        alert("يرجى إدخال الاسم أولاً");
        return;
    }

    localStorage.setItem("nobles_user_name", fullName);

    document.getElementById("userModal").classList.add("hidden");
    showUserWelcome(fullName);
    alert("🎉 أهلاً بك " + fullName + "!");
}

function showUserWelcome(name) {
    let el = document.getElementById("displayName");
    if(el) el.textContent = name;
    let uEl = document.getElementById("displayUsername");
    if(uEl) uEl.textContent = "";
    let bar = document.getElementById("userWelcomeBar");
    if(bar) bar.classList.remove("hidden");
}

function promptChangeName() {
    let currentName = localStorage.getItem("nobles_user_name") || "";

    let newName = prompt("تعديل الاسم:", currentName);
    if (newName !== null && newName.trim() !== "") {
        localStorage.setItem("nobles_user_name", newName.trim());
        showUserWelcome(newName.trim());
    }
}

function applySettings() {
    let fontFamily = localStorage.getItem("nobles_font_family") || "'El Messiri', sans-serif";
    let fontSize = localStorage.getItem("nobles_font_size") || "14px";

    let root = document.documentElement;
    root.style.setProperty("--primary", "#1e293b");
    root.style.setProperty("--primary-dark", "#0f172a");
    root.style.setProperty("--primary-light", "#f8fafc");
    root.style.setProperty("--accent", "#334155");
    root.style.setProperty("--bg", "#ffffff");
    root.style.setProperty("--font-family", fontFamily);

    document.body.style.fontFamily = fontFamily;
    document.body.style.fontSize = fontSize;
}

function saveSettings() {
    let fontFamily = document.getElementById("settingFontFamily").value;
    let fontSize = document.getElementById("settingFontSize").value;
    let newName = document.getElementById("settingUserName").value.trim();

    localStorage.setItem("nobles_font_family", fontFamily);
    localStorage.setItem("nobles_font_size", fontSize);
    if (newName) {
        localStorage.setItem("nobles_user_name", newName);
        showUserWelcome(newName);
    }

    applySettings();
    alert("✨ تم حفظ إعدادات وتخصيص التطبيق بنجاح!");
    currentView = "home";
    render();
}

function checkConnectionStatus() {
    let banner = document.getElementById("offlineBanner");
    if (!banner) return;
    if (!navigator.onLine) {
        banner.style.display = "block";
        banner.textContent = "⚠️ لا يتوفر اتصال بالانترنت، يرجى الاتصال بالانترنت لكي يعمل التطبيق بشكل صحيح";
    } else {
        banner.style.display = "none";
    }
}

window.addEventListener('online', checkConnectionStatus);
window.addEventListener('offline', checkConnectionStatus);

const subjectImages = {
    quran: "https://i.postimg.cc/TPKQbTrt/f265e6b2420d61d082c2643d7fca96e1.jpg",
    islamic: "https://i.postimg.cc/fWSQx07L/0b7909f2e6c2dfb76b29b39decdfc552.jpg",
    arabic: "https://i.postimg.cc/rp2z1J4n/72ef01702e4e7630313b39357677e031.jpg",
    english: "https://i.postimg.cc/pr5t1NbS/5ea003ebe8e2db2dc34ebd3557b6f090.jpg",
    math: "https://i.postimg.cc/NjkLxXxf/e0631baf569f1381a4f8eb814f74083c.jpg",
    science: "https://i.postimg.cc/D0XtPqLX/2e35bb8fb0e287eed17553d8779b8185.jpg",
    chemistry: "https://i.postimg.cc/D0XtPqLX/2e35bb8fb0e287eed17553d8779b8185.jpg",
    physics: "https://i.postimg.cc/mkYmrV7q/b2bc31862de337cb1e8f3861954036ff.jpg",
    biology: "https://i.postimg.cc/449MMQHS/d2a4c08aa953db9d20ac3928218ac4c1.jpg",
    social: "https://i.postimg.cc/yNqCp67P/e56f35c2c71db367d6b7c5ff8c9a3d34.jpg",
    computer: "https://i.postimg.cc/dtmCV3x7/b9f5e955a21ece2ac8aabffd63a50c00.jpg",
    art: "https://i.postimg.cc/sXkWvhz6/e9cf423418f2f8d8cc1ce68a04a970ad.jpg"
};

function getSubjectIcon(name) {
    let src = "";
    if (name.includes("قرآن")) src = subjectImages.quran;
    else if (name.includes("إسلامية") || name.includes("دين")) src = subjectImages.islamic;
    else if (name.includes("عربية")) src = subjectImages.arabic;
    else if (name.includes("إنجليزية") || name.includes("English")) src = subjectImages.english;
    else if (name.includes("رياضيات") || name.includes("جبر")) src = subjectImages.math;
    else if (name.includes("كيمياء")) src = subjectImages.chemistry;
    else if (name.includes("فيزياء")) src = subjectImages.physics;
    else if (name.includes("أحياء")) src = subjectImages.biology;
    else if (name.includes("علوم")) src = subjectImages.science;
    else if (name.includes("اجتماعيات") || name.includes("تاريخ") || name.includes("جغرافيا")) src = subjectImages.social;
    else if (name.includes("حاسوب") || name.includes("تقنية")) src = subjectImages.computer;
    else if (name.includes("فنية") || name.includes("رسم")) src = subjectImages.art;

    if (src) {
        return `<img src="${src}" alt="${name}" class="subject-img-icon">`;
    }
    return `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`;
}

const basicSubjects = [
    { name: "القرآن الكريم" }, { name: "التربية الإسلامية" }, { name: "اللغة العربية" },
    { name: "اللغة الإنجليزية" }, { name: "الرياضيات" }, { name: "العلوم" },
    { name: "الاجتماعيات" }, { name: "الحاسوب" }, { name: "الفنية" }
];

const firstSecondarySubjects = [
    { name: "القرآن الكريم" }, { name: "التربية الإسلامية" }, { name: "اللغة العربية" },
    { name: "اللغة الإنجليزية" }, { name: "الرياضيات" }, { name: "الاجتماعيات (تاريخ - جغرافيا - وطنية)" },
    { name: "الكيمياء" }, { name: "الفيزياء" }, { name: "الأحياء" }
];

const highSchoolSubjects = [
    { name: "القرآن الكريم" }, { name: "التربية الإسلامية" }, { name: "اللغة العربية" },
    { name: "اللغة الإنجليزية" }, { name: "الرياضيات" }, { name: "الكيمياء" },
    { name: "الفيزياء" }, { name: "الأحياء" }
];

const classSubjects = {
    "الصف الأول": basicSubjects, "الصف الثاني": basicSubjects, "الصف الثالث": basicSubjects,
    "الصف الرابع": basicSubjects, "الصف الخامس": basicSubjects, "الصف السادس": basicSubjects,
    "الصف السابع": basicSubjects, "الصف الثامن": basicSubjects, "الصف التاسع": basicSubjects,
    "الأول الثانوي": firstSecondarySubjects, "الثاني الثانوي": highSchoolSubjects, "الثالث الثانوي": highSchoolSubjects
};

let currentView = "home";
let selectedGrade = "";
let selectedSubject = "";
let selectedAttGrade = "";
let selectedTimetableGrade = "";
let selectedCalendarDate = "";
let notifSearchQuery = "";
let eventsSearchQuery = "";
let creativitySearchQuery = "";
let hwSearchQuery = "";
let homework = [];
let attendanceList = [];
let notificationsList = [];
let eventsList = [];
let creativityList = [];
let starOfWeekList = [];
let complaintsList = [];
let timetableList = [];



let schoolAboutData = {
    boys: "المعاين - خلف مطاعم نكهة زمان.",
    girls: "المعاين - بجانب مطاعم الكيان الذهبي.",
    phone: "784858210",
    vision: "توفير بيئة تعليمية متكاملة تدمج بين التميز الأكاديمي، القيم الأخلاقية العالية، والمهارات التقنية الحديثة."
};

const personSvgIcon = `<svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;

function initApp() {
    applySettings();
    checkUserName();
    checkConnectionStatus();
    loadAllData();
}

async function loadAllData() {
    if (!window.db || !window.fireStoreFns) {
        setTimeout(loadAllData, 100);
        return;
    }
    try {
        const { collection, getDocs, query, orderBy, doc, getDoc } = window.fireStoreFns;
        
        try {
            let aboutDoc = await getDoc(doc(window.db, "nobles_settings", "about_school"));
            if (aboutDoc.exists()) {
                schoolAboutData = aboutDoc.data();
            }
        } catch(err) { console.log(err); }

        const hwSnap = await getDocs(query(collection(window.db, "nobles_homework"), orderBy("date", "asc")));
        homework = [];
        hwSnap.forEach(doc => homework.push({ id: doc.id, ...doc.data() }));

        const attSnap = await getDocs(query(collection(window.db, "nobles_attendance"), orderBy("date", "desc")));
        attendanceList = [];
        attSnap.forEach(doc => attendanceList.push({ id: doc.id, ...doc.data() }));

        const notifSnap = await getDocs(query(collection(window.db, "nobles_notifications"), orderBy("date", "desc")));
        notificationsList = [];
        notifSnap.forEach(doc => notificationsList.push({ id: doc.id, ...doc.data() }));

        const evSnap = await getDocs(collection(window.db, "nobles_events"));
        eventsList = [];
        evSnap.forEach(doc => eventsList.push({ id: doc.id, ...doc.data() }));

        const crSnap = await getDocs(collection(window.db, "nobles_direct_images"));
        creativityList = [];
        crSnap.forEach(doc => creativityList.push({ id: doc.id, ...doc.data() }));

        const starSnap = await getDocs(collection(window.db, "nobles_star_of_week"));
        starOfWeekList = [];
        starSnap.forEach(doc => starOfWeekList.push({ id: doc.id, ...doc.data() }));

        try {
            const compSnap = await getDocs(query(collection(window.db, "nobles_complaints"), orderBy("createdAt", "desc")));
            complaintsList = [];
            compSnap.forEach(doc => complaintsList.push({ id: doc.id, ...doc.data() }));
        } catch(e) { complaintsList = []; }

        try {
            const ttSnap = await getDocs(collection(window.db, "nobles_timetable"));
            timetableList = [];
            ttSnap.forEach(doc => timetableList.push({ id: doc.id, ...doc.data() }));
        } catch(e) { timetableList = []; }



        render();
    } catch (e) {
        console.error("خطأ في جلب البيانات:", e);
        render();
    }
}

function openAdminPanel() {
    let isAuth = localStorage.getItem("nobles_teacher_auth");
    if (isAuth !== "true") {
        let pin = prompt("أدخل رمز الإدارة والمعلمين:");
        if (pin !== "S45" && pin !== "TAYMED3") { 
            alert("الرمز خطأ!"); 
            return; 
        }
        localStorage.setItem("nobles_teacher_auth", "true");
    }
    
    currentView = "admin";
    render();
    setTimeout(() => {
        let today = new Date().toISOString().split('T')[0];
        let dateInput = document.getElementById("tDate");
        let attDate = document.getElementById("attDate");
        let notifDate = document.getElementById("notifDate");
        let genDate = document.getElementById("genDate");
        let starDate = document.getElementById("starDate");
        if(dateInput) dateInput.value = today;
        if(attDate) attDate.value = today;
        if(notifDate) notifDate.value = today;
        if(genDate) genDate.value = today;
        if(starDate) starDate.value = today;

        if(document.getElementById("aboutBoys")) document.getElementById("aboutBoys").value = schoolAboutData.boys || "";
        if(document.getElementById("aboutGirls")) document.getElementById("aboutGirls").value = schoolAboutData.girls || "";
        if(document.getElementById("aboutPhone")) document.getElementById("aboutPhone").value = schoolAboutData.phone || "";
        if(document.getElementById("aboutVision")) document.getElementById("aboutVision").value = schoolAboutData.vision || "";
    }, 50);
}

function toggleAdminInputs(val) {
    let hwFields = document.getElementById("homeworkFormFields");
    let attFields = document.getElementById("attendanceFormFields");
    let notifFields = document.getElementById("notificationFormFields");
    let aboutEditFields = document.getElementById("aboutEditFormFields");
    let starFields = document.getElementById("starFormFields");
    let ttFields = document.getElementById("timetableFormFields");
    let genFields = document.getElementById("generalFormFields");
    
    if(!hwFields) return;
    hwFields.classList.add("hidden");
    attFields.classList.add("hidden");
    notifFields.classList.add("hidden");
    aboutEditFields.classList.add("hidden");
    starFields.classList.add("hidden");
    ttFields.classList.add("hidden");
    genFields.classList.add("hidden");

    if (val === "homework") hwFields.classList.remove("hidden");
    else if (val === "attendance") attFields.classList.remove("hidden");
    else if (val === "notifications") notifFields.classList.remove("hidden");
    else if (val === "about_edit") aboutEditFields.classList.remove("hidden");
    else if (val === "star_of_week") starFields.classList.remove("hidden");
    else if (val === "timetable") ttFields.classList.remove("hidden");
    else genFields.classList.remove("hidden");
}

function updateTeacherSubjects() {
    let g = document.getElementById("tGrade").value;
    let subSelect = document.getElementById("tSubject");
    if(!subSelect) return;
    subSelect.innerHTML = '<option value="">اختر المادة الدراسية...</option>';
    if (classSubjects[g]) {
        classSubjects[g].forEach(s => {
            let opt = document.createElement("option");
            opt.value = s.name;
            opt.textContent = s.name;
            subSelect.appendChild(opt);
        });
    }
}

async function publishContent() {
    if (!window.db || !window.fireStoreFns) {
        alert("جارِ الاتصال بقاعدة البيانات، يرجى الانتظار...");
        return;
    }

    let target = document.getElementById("adminSectionTarget").value;
    const { collection, addDoc, doc, setDoc } = window.fireStoreFns;
    let btn = document.getElementById("publishBtn");
    btn.disabled = true;
    btn.textContent = "⏳ جاري التحديث بنجاح...";

    try {
        if (target === "about_edit") {
            let boys = document.getElementById("aboutBoys").value.trim();
            let girls = document.getElementById("aboutGirls").value.trim();
            let phone = document.getElementById("aboutPhone").value.trim();
            let vision = document.getElementById("aboutVision").value.trim();

            await setDoc(doc(window.db, "nobles_settings", "about_school"), {
                boys, girls, phone, vision
            });
            schoolAboutData = { boys, girls, phone, vision };
            alert("✅ تم تحديث لمحة عن المدرسة بنجاح!");
        }
        else if (target === "homework") {
            let grade = document.getElementById("tGrade").value;
            let section = document.getElementById("tSection").value;
            let subject = document.getElementById("tSubject").value;
            let details = document.getElementById("tDetails").value.trim();
            let date = document.getElementById("tDate").value;
            let priority = document.getElementById("tPriority").value;

            if (!grade || !subject || !details || !date) {
                alert("يرجى تعبئة حقول الواجب");
                btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                return;
            }

            await addDoc(collection(window.db, "nobles_homework"), {
                grade, section, subject, details, date, priority, createdAt: Date.now()
            });
            document.getElementById("tDetails").value = "";
            alert("✅ تم نشر الواجب بنجاح!");
        } 
        else if (target === "attendance") {
            let grade = document.getElementById("attGrade").value;
            let section = document.getElementById("attSection").value;
            let details = document.getElementById("attDetails").value.trim();
            let date = document.getElementById("attDate").value;

            if (!grade || !details || !date) {
                alert("يرجى اختيار الصف وتفاصيل الغياب والتاريخ");
                btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                return;
            }

            await addDoc(collection(window.db, "nobles_attendance"), {
                grade, section, details, date, createdAt: Date.now()
            });
            document.getElementById("attDetails").value = "";
            alert("✅ تم نشر كشف الغياب بنجاح!");
        }
        else if (target === "notifications") {
            let title = document.getElementById("notifTitle").value.trim();
            let desc = document.getElementById("notifDesc").value.trim();
            let date = document.getElementById("notifDate").value;

            if (!title || !desc || !date) {
                alert("يرجى تعبئة عنوان ومحتوى وتاريخ الإشعار");
                btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                return;
            }

            await addDoc(collection(window.db, "nobles_notifications"), {
                title, desc, date, createdAt: Date.now()
            });
            document.getElementById("notifTitle").value = "";
            document.getElementById("notifDesc").value = "";
            alert("✅ تم إرسال ونشر الإشعار بنجاح!");
        }
        else if (target === "creativity") {
            let title = document.getElementById("genTitle").value.trim();
            let desc = document.getElementById("genDesc").value.trim();
            let img = document.getElementById("genImg").value.trim();
            let date = document.getElementById("genDate").value;

            if (!title || (!desc && !img && !uploadedBase64Image)) {
                alert("يرجى إدخال العنوان والصورة أو التفاصيل");
                btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                return;
            }

            let finalImage = await compressImageDataUrl(uploadedBase64Image || img, 900, 0.72);

            await addDoc(collection(window.db, "nobles_direct_images"), {
                title: title,
                image: finalImage,
                details: desc || "",
                date: date || new Date().toISOString().split('T')[0],
                createdAt: Date.now()
            });

            document.getElementById("genTitle").value = "";
            document.getElementById("genDesc").value = "";
            document.getElementById("genImg").value = "";
            document.getElementById("genImgFile").value = "";
            uploadedBase64Image = "";
            alert("✅ تم حفظ ونشر الصورة والبيانات في النظام بنجاح!");
        }
        else if (target === "star_of_week") {
            let starName = document.getElementById("starName").value.trim();
            let starGrade = document.getElementById("starGrade").value.trim();
            let starReason = document.getElementById("starReason").value.trim();
            let starImg = document.getElementById("starImg").value.trim();
            let date = document.getElementById("starDate").value;

            if (!starName || !starGrade) {
                alert("يرجى إدخال اسم الطالب والصف على الأقل");
                btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                return;
            }

            let finalStarImage = await compressImageDataUrl(uploadedStarImage || starImg, 800, 0.72);

            await addDoc(collection(window.db, "nobles_star_of_week"), {
                starName, starGrade, starReason, image: finalStarImage, date, createdAt: Date.now()
            });

            document.getElementById("starName").value = "";
            document.getElementById("starGrade").value = "";
            document.getElementById("starReason").value = "";
            document.getElementById("starImg").value = "";
            document.getElementById("starImgFile").value = "";
            uploadedStarImage = "";
            alert("🌟 تم نشر نجم الأسبوع بنجاح!");
        }
        else if (target === "timetable") {
            let grade = document.getElementById("ttGrade").value;
            let mode = document.getElementById("ttMode").value;

            if (!grade) {
                alert("يرجى اختيار الصف الدراسي أولاً");
                btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                return;
            }

            if (mode === "image") {
                let imgTitle = document.getElementById("ttImgTitle").value.trim() || "جدول الحصص الأسبوعي";
                let imgUrl = document.getElementById("ttImg").value.trim();
                let finalImg = await compressImageDataUrl(uploadedTimetableImage || imgUrl, 1100, 0.75);

                if (!finalImg) {
                    alert("يرجى اختيار صورة الجدول أو إدخال رابطها المباشر");
                    btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                    return;
                }

                await addDoc(collection(window.db, "nobles_timetable"), {
                    grade,
                    type: "image",
                    title: imgTitle,
                    image: finalImg,
                    createdAt: Date.now()
                });
                document.getElementById("ttImgTitle").value = "";
                document.getElementById("ttImg").value = "";
                document.getElementById("ttImgFile").value = "";
                uploadedTimetableImage = "";
                alert("🖼️ تم نشر صورة جدول الحصص بنجاح!");
            } else {
                let day = document.getElementById("ttDay").value;
                let period = document.getElementById("ttPeriod").value;
                let subject = document.getElementById("ttSubject").value.trim();
                let teacher = document.getElementById("ttTeacher").value.trim();

                if (!subject) {
                    alert("يرجى كتابة اسم المادة");
                    btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                    return;
                }

                await addDoc(collection(window.db, "nobles_timetable"), {
                    grade, type: "manual", day, period, subject, teacher, createdAt: Date.now()
                });
                document.getElementById("ttSubject").value = "";
                document.getElementById("ttTeacher").value = "";
                alert("📅 تم نشر الحصة في الجدول بنجاح!");
            }
        }
        else if (target === "events") {
            let title = document.getElementById("genTitle").value.trim();
            let desc = document.getElementById("genDesc").value.trim();
            let img = document.getElementById("genImg").value.trim();
            let date = document.getElementById("genDate").value;

            if (!title || !desc) {
                alert("يرجى إدخال العنوان والتفاصيل");
                btn.disabled = false; btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
                return;
            }

            await addDoc(collection(window.db, "nobles_events"), {
                title, desc, img: uploadedBase64Image || img, date, createdAt: Date.now()
            });
            document.getElementById("genTitle").value = "";
            document.getElementById("genDesc").value = "";
            document.getElementById("genImg").value = "";
            uploadedBase64Image = "";
            alert("✅ تم النشر بنجاح!");
        }

        btn.disabled = false;
        btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
        loadAllData();
    } catch (e) {
        alert("حدث خطأ: " + e.message);
        btn.disabled = false;
        btn.textContent = "نشر وتحديث المحتوى بنجاح 🚀";
    }
}

async function submitComplaintForm() {
    if (!window.db || !window.fireStoreFns) {
        alert("جارِ الاتصال بقاعدة البيانات...");
        return;
    }
    let type = document.getElementById("compType").value;
    let title = document.getElementById("compTitle").value.trim();
    let details = document.getElementById("compDetails").value.trim();
    let senderName = localStorage.getItem("nobles_user_name") || "مجهول";

    if (!title || !details) {
        alert("يرجى إدخال العنوان وتفاصيل الشكوى أو الاقتراح");
        return;
    }

    try {
        const { collection, addDoc } = window.fireStoreFns;
        await addDoc(collection(window.db, "nobles_complaints"), {
            type, title, details, senderName, date: new Date().toISOString().split('T')[0], createdAt: Date.now()
        });
        alert("🚀 تم إرسال شكواك أو مقترحك للإدارة بنجاح وبسرية تامة!");
        document.getElementById("compTitle").value = "";
        document.getElementById("compDetails").value = "";
        loadAllData();
    } catch(e) {
        alert("حدث خطأ أثناء الإرسال: " + e.message);
    }
}

async function deleteItem(colName, id) {
    if (!window.fireStoreFns) return;
    if (!confirm("هل تريد حذف هذا العنصر نهائياً من النظام؟")) return;
    try {
        const { doc, deleteDoc } = window.fireStoreFns;
        await deleteDoc(doc(window.db, colName, id));
        loadAllData();
        alert("🗑️ تم الحذف بنجاح");
    } catch (e) {
        alert("تعذر الحذف");
    }
}

function formatDateArabic(dateStr) {
    if (!dateStr) return "";
    try {
        let parts = dateStr.split('-');
        if (parts.length === 3) {
            let year = parts[0];
            let monthIndex = parseInt(parts[1], 10) - 1;
            let day = parseInt(parts[2], 10);
            const months = [
                "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
                "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
            ];
            if (months[monthIndex]) {
                return `${day} ${months[monthIndex]} ${year}`;
            }
        }
        return dateStr;
    } catch (e) {
        return dateStr;
    }
}

function render() {
    let container = document.getElementById("dynamicContent");
    if(!container) return;
    container.innerHTML = "";

    if (currentView === "home") {
        container.innerHTML = `
            <h2>🏫 البوابة المركزية لمدارس النبلاء</h2>
            <p style="font-size:13px; color:var(--muted); margin-top:-4px; margin-bottom:12px;">اختر القسم الذي تود استعراضه:</p>
            <div class="grid-cards">
                <div class="menu-card" onclick="currentView='grades'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/zBKCwj00/d6e2b746aa10f92f99091f0cbffb1853.jpg" alt="الواجبات المدرسية" class="subject-img-icon">
                    </div>
                    <h3>الواجبات المدرسية</h3>
                    <p>متابعة واجبات كافة الصفوف</p>
                </div>
                <div class="menu-card" onclick="currentView='att_grades'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/j2Cs08mz/e40583d9ed1a251d38bea8225a52e404.jpg" alt="كشف الغياب" class="subject-img-icon">
                    </div>
                    <h3>كشف الغياب</h3>
                    <p>متابعة غياب صفوف المدرسة</p>
                </div>
                <div class="menu-card" onclick="currentView='timetable_grades'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/xCpXzbSG/73045d2a98d326477496dfcf9e4bcbc4.jpg" alt="جدول الحصص" class="subject-img-icon">
                    </div>
                    <h3>جدول الحصص</h3>
                    <p>الجداول الأسبوعية للصفوف</p>
                </div>
                <div class="menu-card" onclick="currentView='notifications'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/HxgcmC92/e33298b1f946808674513e69ad52557c.jpg" alt="الإشعارات والتعاميم" class="subject-img-icon">
                    </div>
                    <h3>الإشعارات والتعاميم</h3>
                    <p>التنبيهات والتعاميم المدرسية</p>
                </div>
                <div class="menu-card" onclick="currentView='events'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/x8PLhdrv/581661f95fbc2d01033c7d470b414845.jpg" alt="الفعاليات والأنشطة" class="subject-img-icon">
                    </div>
                    <h3>الفعاليات والأنشطة</h3>
                    <p>أحدث فعاليات وأخبار المدرسة</p>
                </div>
                <div class="menu-card" onclick="currentView='creativity'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/wjnFh79T/b19fc9360783089dd47e49bcd090b547.jpg" alt="إبداعات الطلاب" class="subject-img-icon">
                    </div>
                    <h3>إبداعات الطلاب</h3>
                    <p>معرض إبداعات طلاب مدارس النبلاء</p>
                </div>
                <div class="menu-card" onclick="currentView='star_week'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/kXcyhTqr/e149a585460c77945e7a1bcfe8d67503.jpg" alt="نجم الأسبوع" class="subject-img-icon">
                    </div>
                    <h3>⭐ نجم الأسبوع</h3>
                    <p>تكريم طلابنا المتميزين</p>
                </div>
                <div class="menu-card" onclick="currentView='complaints'; render();">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/W1dJ684d/9fd33e130bc147c0ff154bcfa1488cc9.jpg" alt="الشكاوى والاقتراحات" class="subject-img-icon">
                    </div>
                    <h3>📩 الشكاوى والاقتراحات</h3>
                    <p>صندوق التواصل السري مع الإدارة</p>
                </div>
                <div class="menu-card" onclick="currentView='about'; render();" style="grid-column: span 2;">
                    <div class="menu-icon">
                        <img src="https://i.postimg.cc/hvK2f6c2/31c735a7c915b404ffe0c2a14ae28661.jpg" alt="لمحة عن المدرسة" class="subject-img-icon">
                    </div>
                    <h3>لمحة عن المدرسة</h3>
                    <p>العنوان، الأرقام، ورؤيتنا</p>
                </div>
            </div>
        `;
    }

    else if (currentView === "settings") {
        let currentFontFamily = localStorage.getItem("nobles_font_family") || "'El Messiri', sans-serif";
        let currentFontSize = localStorage.getItem("nobles_font_size") || "14px";
        let savedName = localStorage.getItem("nobles_user_name") || "";

        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">⚙️ إعدادات الاسم وتخصيص التطبيق</h2>
            </div>
            <div class="card">
                <label style="font-size:12px; font-weight:700;">الاسم:</label>
                <input type="text" id="settingUserName" value="${savedName}" placeholder="أدخل اسمك...">

                <label style="font-size:12px; font-weight:700; margin-top:10px; display:block;">نوع الخط المفضل:</label>
                <select id="settingFontFamily" style="margin-bottom:10px;">
                    <option value="'El Messiri', sans-serif" ${currentFontFamily === "'El Messiri', sans-serif" ? 'selected' : ''}>المسيري (الافتراضي)</option>
                    <option value="'Amiri', serif" ${currentFontFamily === "'Amiri', serif" ? 'selected' : ''}>الأميري الكلاسيكي</option>
                    <option value="'Tajawal', sans-serif" ${currentFontFamily === "'Tajawal', sans-serif" ? 'selected' : ''}>تجوال الحديث</option>
                    <option value="Tahoma, Arial, sans-serif" ${currentFontFamily === "Tahoma, Arial, sans-serif" ? 'selected' : ''}>تاهوما الواضح</option>
                </select>

                <label style="font-size:12px; font-weight:700; display:block;">حجم خط التطبيق:</label>
                <select id="settingFontSize" style="margin-bottom:15px;">
                    <option value="13px" ${currentFontSize === '13px' ? 'selected' : ''}>صغير (13px)</option>
                    <option value="14px" ${currentFontSize === '14px' ? 'selected' : ''}>متوسط (الافتراضي 14px)</option>
                    <option value="15.5px" ${currentFontSize === '15.5px' ? 'selected' : ''}>كبير (15.5px)</option>
                    <option value="17px" ${currentFontSize === '17px' ? 'selected' : ''}>كبير جداً (17px)</option>
                </select>

                <button class="add-btn" onclick="saveSettings()">حفظ التخصيصات والتطبيق ✨</button>
            </div>
        `;
    }
    else if (currentView === "rules") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">📜 القواعد العامة واللوائح المدرسية</h2>
            </div>
            <div class="card" style="line-height: 1.8; font-size: 13.5px;">
                <h3 style="color:var(--primary-dark); margin-top:0;">📌 اللوائح والأنظمةة لمدارس النبلاء</h3>
                <p>لضمان بيئة تعليمية هادئة ومنظمة تليق بطلابنا، نأمل منكم التعاون والالتزام بما يلي:</p>
                
                <p>• <b>⏰ مواعيد الحضور الصباحي:</b></p>
                <p> - حرصكم على وصول الطلاب إلى المدرسة عند الساعة السابعة والعشرين دقيقة (7:20) صباحاً، ليتسنى لهم المشاركة في طابور الصباح والاستفادة من البرنامج الإذاعي المتميز.</p>
                <p> - <b>تنويه بخصوص التأخير:</b> إن حضور الطالب بعد الساعة السابعة وخمسين دقيقة (7:50) صباحاً يؤدي إلى تفويته للبداية الصحيحة لليوم الدراسي، لذا لن يتم إدخال أي طالب يحضر بعد الساعة 7:50 صباحاً إلا بحضور ولي أمره شخصياً لتوضيح السبب وتفادي تكرار ذلك.</p>
                <p> - <b>إغلاق البوابة:</b> تغلق بوابة المدرسة عند الساعة الثامنة (8:00) صباحاً لبدء الحصص الدراسية بانتظام.</p>

                <p>• <b>👔 الالتزام بالزي الموحد والمظهر اللائق:</b> يرجى منكم الحرص على حضور الطلاب بالزي المدرسي الموحد والنظيف، والابتعاد عن الملابس غير اللائقة أو القصات الغربية الدخيلة (مثل القزع). ونحيطكم علماً بأن الطالب المخالف للزي والمظهر اللائق لن يتم إدخاله إلى الصف حتى حضوركم للمدرسة، وحتى يتم تقويم مظهره بما يناسب وقار طالب العلم.</p>

                <p>• <b>• تنظيم المواظبة والغياب:</b> إن غياب الطالب المتكرر يؤثر بشكل مباشر على استيعابه؛ لذا فإن تغيب الطالب أكثر من أسبوع كامل (5 أيام دراسية متتالية أو متفرقة) خلال الشهر الواحد بدون عذر طبي، فإن المدرسة آسفة لتطبيق لائحة الفصل لحماية مساره الدراسي وتنبيه الأسرة.</p>

                <p>• <b>🤝 احترام الطاقم والزملاء:</b> يُلزم الطالب بالتحلي بالأدب وحسن السلوك، وتقديم كامل الاحترام والتقدير لمعلميه وجميع العاملين، والتعامل بأخوة مع زملائه.</p>

                <p>• <b>🚫 منع الهواتف الذكية:</b> يُمنع حمل الهواتف الذكية داخل المدرسة، وتتحمل الأسرة المسؤولية في توجيه الأبناء لمتابعة دروسهم عوضاً عن الانشغال بها.</p>

                <p>• <b>🏫 المحافظة على المرافق والتواصل:</b> ندعوكم لتوعية الأبناء بأهمية المحافظة على الأثاث المدرسي والكتب.</p>
                <p>• <b>التواصل المستمر:</b> احرصوا على زيارات دورية منتظمة للاطمئنان على سلوك وتحصيل أبنائكم، ولا تجعلوا التواصل مقتصراً على حالات الاستدعاء فقط.</p>
                
                <p style="margin-top: 15px; font-weight: 750; color: var(--primary-dark);">نشكر لكم طيب تفهمكم وتعاونكم الدائم معنا كلبنة واحدة، وجعل الله جهودكم في موازين حسناتكم.<br><b>إدارة مدارس النبلاء الأهلية النموذجية</b></p>
            </div>
        `;
    }
    else if (currentView === "admin") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">➕ لوحة التحكم والتحرير (الإدارة)</h2>
            </div>
            <div class="card" id="teacherPanel">
                <div style="margin-bottom: 9px;">
                    <label style="font-size:11px; color:var(--muted); font-weight:700;">اختر القسم المراد الإضافة إليه أو تعديله:</label>
                    <select id="adminSectionTarget" onchange="toggleAdminInputs(this.value)">
                        <option value="homework">نشر واجب دراسي</option>
                        <option value="attendance">تسجيل ونشر كشف الغياب لصف</option>
                        <option value="notifications">🔔 إرسال إشعار أو تعميم للطلاب</option>
                        <option value="events">نشر فعالية أو نشاط مدرسي</option>
                        <option value="creativity">نشر إبداع طلابي مع صورة</option>
                        <option value="star_of_week">⭐ ترشيح ونشر نجم الأسبوع</option>
                        <option value="timetable">📅 نشر وتعديل جدول الحصص (7 حصص)</option>
                        <option value="about_edit">ℹ️ تعديل معلومات (لمحة عن المدرسة)</option>
                        <option value="admin_complaints">📩 عرض وإدارة الشكاوى والاقتراحات</option>
                    </select>
                </div>

                <div id="homeworkFormFields">
                    <div class="grid-2">
                        <select id="tGrade" onchange="updateTeacherSubjects()">
                            <option value="">اختر الصف الدراسي...</option>
                            <optgroup label="📖 المرحلةة">
                                <option value="الصف الأول">الصف الأول</option>
                                <option value="الصف الثاني">الصف الثاني</option>
                                <option value="الصف الثالث">الصف الثالث</option>
                                <option value="الصف الرابع">الصف الرابع</option>
                                <option value="الصف الخامس">الصف الخامس</option>
                                <option value="الصف السادس">الصف السادس</option>
                                <option value="الصف السابع">الصف السابع</option>
                                <option value="الصف الثامن">الصف الثامن</option>
                                <option value="الصف التاسع">الصف التاسع</option>
                            </optgroup>
                            <optgroup label="🎓 المرحلة الثانوية">
                                <option value="الأول الثانوي">الأول الثانوي</option>
                                <option value="الثاني الثانوي">الثاني الثانوي</option>
                                <option value="الثالث الثانوي">الثالث الثانوي</option>
                            </optgroup>
                        </select>

                        <select id="tSection">
                            <option value="شعبة أ">شعبة أ</option>
                            <option value="شعبة ب">شعبة ب</option>
                            <option value="شعبة ج">شعبة ج</option>
                            <option value="الكل">كل الشُعب (أ + ب + ج)</option>
                        </select>
                    </div>

                    <div style="margin-top: 5px;">
                        <select id="tSubject">
                            <option value="">اختر المادة الدراسية...</option>
                        </select>
                    </div>

                    <textarea id="tDetails" rows="3" placeholder="تفاصيل الواجب، الدرس، ورقم الصفحة..."></textarea>

                    <div class="grid-2">
                        <div>
                            <label style="font-size:11px; color:var(--muted);">تاريخ التسليم:</label>
                            <input type="date" id="tDate">
                        </div>
                        <div>
                            <label style="font-size:11px; color:var(--muted);">الأهمية:</label>
                            <select id="tPriority">
                                <option value="normal">عادي</option>
                                <option value="urgent">عاجل 🔥</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div id="attendanceFormFields" class="hidden">
                    <div class="grid-2" style="margin-bottom:5px;">
                        <select id="attGrade">
                            <option value="">اختر الصف الدراسي...</option>
                            <optgroup label="📖 المرحلةة">
                                <option value="الصف الأول">الصف الأول</option>
                                <option value="الصف الثاني">الصف الثاني</option>
                                <option value="الصف الثالث">الصف الثالث</option>
                                <option value="الصف الرابع">الصف الرابع</option>
                                <option value="الصف الخامس">الصف الخامس</option>
                                <option value="الصف السادس">الصف السادس</option>
                                <option value="الصف السابع">الصف السابع</option>
                                <option value="الصف الثامن">الصف الثامن</option>
                                <option value="الصف التاسع">الصف التاسع</option>
                            </optgroup>
                            <optgroup label="🎓 المرحلة الثانوية">
                                <option value="الأول الثانوي">الأول الثانوي</option>
                                <option value="الثاني الثانوي">الثاني الثانوي</option>
                                <option value="الثالث الثانوي">الثالث الثانوي</option>
                            </optgroup>
                        </select>
                        <select id="attSection">
                            <option value="شعبة أ">شعبة أ</option>
                            <option value="شعبة ب">شعبة ب</option>
                            <option value="شعبة ج">شعبة ج</option>
                            <option value="الكل">كل الشُعب (أ + ب + ج)</option>
                        </select>
                    </div>
                    <textarea id="attDetails" rows="3" placeholder="أسماء الطلاب الغائبين وملاحظات الغياب..."></textarea>
                    <input type="date" id="attDate">
                </div>

                <div id="notificationFormFields" class="hidden">
                    <input type="text" id="notifTitle" placeholder="عنوان الإشعار أو التعميم...">
                    <textarea id="notifDesc" rows="3" placeholder="محتوى الإشعار أو التعميم الموجه للطلاب وأولياء الأمور..."></textarea>
                    <input type="date" id="notifDate">
                </div>

                <div id="aboutEditFormFields" class="hidden">
                    <textarea id="aboutBoys" rows="2" placeholder="تفاصيل قسم البنين..."></textarea>
                    <textarea id="aboutGirls" rows="2" placeholder="تفاصيل قسم البنات..."></textarea>
                    <input type="text" id="aboutPhone" placeholder="رقم الجوال...">
                    <textarea id="aboutVision" rows="2" placeholder="الرؤية والرسالة..."></textarea>
                </div>

                <div id="starFormFields" class="hidden">
                    <input type="text" id="starName" placeholder="اسم الطالب نجم الأسبوع...">
                    <input type="text" id="starGrade" placeholder="الصف والشعبة...">
                    <textarea id="starReason" rows="2" placeholder="سبب التميز أو الإنجاز..."></textarea>
                    <div style="margin-top:6px;">
                        <label style="font-size:11px; color:var(--muted); font-weight:700;">صورة نجم الأسبوع:</label>
                        <input type="file" id="starImgFile" accept="image/*" onchange="handleStarImageUpload(event)" style="margin-bottom:6px;">
                        <input type="text" id="starImg" placeholder="أو رابط الصورة المباشر..." style="margin-top:0;">
                    </div>
                    <input type="date" id="starDate">
                </div>

                <div id="timetableFormFields" class="hidden">
                    <div class="grid-2" style="margin-bottom:6px;">
                        <select id="ttGrade">
                            <option value="">اختر الصف الدراسي...</option>
                            <optgroup label="📖 المرحلة الأساسية">
                                <option value="الصف الأول">الصف الأول</option>
                                <option value="الصف الثاني">الصف الثاني</option>
                                <option value="الصف الثالث">الصف الثالث</option>
                                <option value="الصف الرابع">الصف الرابع</option>
                                <option value="الصف الخامس">الصف الخامس</option>
                                <option value="الصف السادس">الصف السادس</option>
                                <option value="الصف السابع">الصف السابع</option>
                                <option value="الصف الثامن">الصف الثامن</option>
                                <option value="الصف التاسع">الصف التاسع</option>
                            </optgroup>
                            <optgroup label="🎓 المرحلة الثانوية">
                                <option value="الأول الثانوي">الأول الثانوي</option>
                                <option value="الثاني الثانوي">الثاني الثانوي</option>
                                <option value="الثالث الثانوي">الثالث الثانوي</option>
                            </optgroup>
                        </select>
                        <select id="ttMode" onchange="toggleTimetableMode(this.value)">
                            <option value="manual">✍️ إضافة يدوية (حصة بحصة)</option>
                            <option value="image">🖼️ رفع صورة الجدول كاملة</option>
                        </select>
                    </div>

                    <div id="ttManualBox">
                        <div class="grid-2">
                            <select id="ttDay">
                                <option value="السبت">السبت</option>
                                <option value="الأحد">الأحد</option>
                                <option value="الإثنين">الإثنين</option>
                                <option value="الثلاثاء">الثلاثاء</option>
                                <option value="الأربعاء">الأربعاء</option>
                                <option value="الخميس">الخميس</option>
                            </select>
                            <select id="ttPeriod">
                                <option value="الحصة الأولى">الحصة الأولى</option>
                                <option value="الحصة الثانية">الحصة الثانية</option>
                                <option value="الحصة الثالثة">الحصة الثالثة</option>
                                <option value="الحصة الرابعة">الحصة الرابعة</option>
                                <option value="الحصة الخامسة">الحصة الخامسة</option>
                                <option value="الحصة السادسة">الحصة السادسة</option>
                                <option value="الحصة السابعة">الحصة السابعة</option>
                            </select>
                        </div>
                        <div class="grid-2" style="margin-top:5px;">
                            <input type="text" id="ttSubject" placeholder="اسم المادة..." style="margin:0;">
                            <input type="text" id="ttTeacher" placeholder="اسم المعلم (اختياري)..." style="margin:0;">
                        </div>
                    </div>

                    <div id="ttImageBox" class="hidden" style="margin-top:6px;">
                        <input type="text" id="ttImgTitle" placeholder="عنوان الجدول (مثال: جدول الحصص - شعبة أ)..." style="margin-bottom:6px;">
                        <label style="font-size:11px; color:var(--muted); font-weight:700;">اختر صورة جدول الحصص (أو أدخل رابط الصورة):</label>
                        <input type="file" id="ttImgFile" accept="image/*" onchange="handleTimetableImageUpload(event)" style="margin-bottom:6px;">
                        <input type="text" id="ttImg" placeholder="أو أدخل رابط مباشر لصورة الجدول..." style="margin-top:0;">
                    </div>
                </div>

                <div id="generalFormFields" class="hidden">
                    <input type="text" id="genTitle" placeholder="عنوان الفعالية أو عنوان الإبداع الطلابي...">
                    <textarea id="genDesc" rows="3" placeholder="التفاصيل الكاملة أو الوصف..."></textarea>
                    <div style="margin-top:6px;">
                        <label style="font-size:11px; color:var(--muted); font-weight:700;">اختر صورة (أو ارفعها مباشرة لتخزينها في النظام):</label>
                        <input type="file" id="genImgFile" accept="image/*" onchange="handleImageUpload(event)" style="margin-bottom:6px;">
                        <input type="text" id="genImg" placeholder="أو أدخل رابط مباشر للصورة..." style="margin-top:0;">
                    </div>
                    <input type="date" id="genDate">
                </div>

                <button class="add-btn" id="publishBtn" onclick="publishContent()">نشر وتحديث المحتوى بنجاح 🚀</button>
            </div>

            <div class="card">
                <h3 style="color:var(--primary-dark); margin-top:0; font-size:15px;">📩 إدارة الشكاوى والاقتراحات الواردة</h3>
                <div id="teacherComplaintsList"></div>
            </div>
        `;
        renderTeacherComplaints();
    }
    else if (currentView === "grades") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">🎓 اختر الصف الدراسي (للواجبات)</h2>
            </div>
            <div class="grid-cards" id="gradesGrid"></div>
        `;
        let grid = document.getElementById("gradesGrid");
        Object.keys(classSubjects).forEach(g => {
            let card = document.createElement("div");
            card.className = "menu-card";
            card.innerHTML = `<div class="menu-icon"><img src="https://i.postimg.cc/SsRskNzf/8587ea5b9c1bbf5235b6582db6e15a56.jpg" alt="${g}" class="subject-img-icon"></div><h3>${g}</h3><p>عرض المواد الدراسية</p>`;
            card.onclick = () => {
                selectedGrade = g;
                currentView = "subjects";
                render();
            };
            grid.appendChild(card);
        });
    } 
    else if (currentView === "subjects") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='grades'; render();">⬅ العودة للصفوف</button>
                <h2 style="margin:0; font-size:14.5px;">مواد: ${selectedGrade}</h2>
            </div>
            <div class="grid-cards" id="subjectsGrid"></div>
        `;
        let grid = document.getElementById("subjectsGrid");
        let subs = classSubjects[selectedGrade] || [];
        subs.forEach(sub => {
            let card = document.createElement("div");
            card.className = "menu-card subject-card";
            card.innerHTML = `<div class="menu-icon">${getSubjectIcon(sub.name)}</div><h3>${sub.name}</h3>`;
            card.onclick = () => {
                selectedSubject = sub.name;
                selectedCalendarDate = "";
                hwSearchQuery = "";
                currentView = "homeworks";
                render();
            };
            grid.appendChild(card);
        });
    }
    else if (currentView === "homeworks") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='subjects'; render();">⬅ العودة للمواد</button>
                <h2 style="margin:0; font-size:14px;">واجبات: ${selectedSubject} (${selectedGrade})</h2>
            </div>

            <div class="calendar-filter-box">
                <label for="hwSearchInput">🔍 بحث سريع في الواجبات:</label>
                <input type="text" id="hwSearchInput" value="${hwSearchQuery}" placeholder="ابحث بكلمة مفتاحية في تفاصيل الواجب أو الشعبة..." oninput="hwSearchQuery=this.value.trim().toLowerCase(); renderHomeworksList();" style="margin:0 0 8px 0;">

                <label for="calendarFilter">📅 تقويم الواجبات (اختر التاريخ):</label>
                <div style="display:flex; gap:8px;">
                    <input type="date" id="calendarFilter" value="${selectedCalendarDate}" onchange="updateCalendarDate(this.value)" style="margin:0;">
                    <button onclick="selectedCalendarDate=''; hwSearchQuery=''; document.getElementById('calendarFilter').value=''; document.getElementById('hwSearchInput').value=''; renderHomeworksList();" style="background:#cbd5e1; color:#334155; padding:6px 9px; font-size:12px;">إلغاء التصفية</button>
                </div>
            </div>

            <div id="hwList"></div>
        `;
        renderHomeworksList();
    }
    else if (currentView === "att_grades") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">📋 اختر الصف (لكشف الغياب)</h2>
            </div>
            <div class="grid-cards" id="attGradesGrid"></div>
        `;
        let grid = document.getElementById("attGradesGrid");
        Object.keys(classSubjects).forEach(g => {
            let card = document.createElement("div");
            card.className = "menu-card";
            card.innerHTML = `<div class="menu-icon"><img src="https://i.postimg.cc/SsRskNzf/8587ea5b9c1bbf5235b6582db6e15a56.jpg" alt="${g}" class="subject-img-icon"></div><h3>${g}</h3><p>عرض كشف الغياب</p>`;
            card.onclick = () => {
                selectedAttGrade = g;
                currentView = "attendance_list";
                render();
            };
            grid.appendChild(card);
        });
    }
    else if (currentView === "attendance_list") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='att_grades'; render();">⬅ العودة لاختيار الصفوف</button>
                <h2 style="margin:0; font-size:14px;">كشف الغياب: ${selectedAttGrade}</h2>
            </div>
            <div id="attendanceListContainer"></div>
        `;
        renderAttendanceList();
    }
    else if (currentView === "timetable_grades") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">📅 اختر الصف (لجدول الحصص)</h2>
            </div>
            <div class="grid-cards" id="ttGradesGrid"></div>
        `;
        let grid = document.getElementById("ttGradesGrid");
        Object.keys(classSubjects).forEach(g => {
            let card = document.createElement("div");
            card.className = "menu-card";
            card.innerHTML = `<div class="menu-icon"><img src="https://i.postimg.cc/SsRskNzf/8587ea5b9c1bbf5235b6582db6e15a56.jpg" alt="${g}" class="subject-img-icon"></div><h3>${g}</h3><p>عرض جدول الحصص</p>`;
            card.onclick = () => {
                selectedTimetableGrade = g;
                currentView = "timetable_view";
                render();
            };
            grid.appendChild(card);
        });
    }
    else if (currentView === "timetable_view") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='timetable_grades'; render();">⬅ العودة لاختيار الصفوف</button>
                <h2 style="margin:0; font-size:14px;">📅 جدول الحصص: ${selectedTimetableGrade}</h2>
            </div>
            <div id="timetableContainer"></div>
        `;
        renderTimetable();
    }
    else if (currentView === "notifications") {
        notifSearchQuery = "";
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">🔔 الإشعارات والتعاميم المدرسية</h2>
            </div>
            <div class="calendar-filter-box">
                <label for="notifSearchInput">🔍 بحث سريع في الإشعارات والتعاميم:</label>
                <input type="text" id="notifSearchInput" placeholder="اكتب كلمة للبحث في العنوان أو المحتوى..." oninput="notifSearchQuery=this.value.trim().toLowerCase(); renderNotificationsList();" style="margin:0;">
            </div>
            <div id="notificationsListContainer"></div>
        `;
        renderNotificationsList();
    }
    else if (currentView === "events") {
        eventsSearchQuery = "";
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">🎉 فعاليات وأنشطة مدارس النبلاء</h2>
            </div>
            <div class="calendar-filter-box">
                <label for="eventsSearchInput">🔍 بحث سريع في الفعاليات والأنشطة:</label>
                <input type="text" id="eventsSearchInput" placeholder="ابحث عن فعالية أو نشاط..." oninput="eventsSearchQuery=this.value.trim().toLowerCase(); renderEventsList();" style="margin:0;">
            </div>
            <div id="eventsListContainer"></div>
        `;
        renderEventsList();
    }
    else if (currentView === "creativity") {
        creativitySearchQuery = "";
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">🌟 إبداعات الطلاب</h2>
            </div>
            <div class="calendar-filter-box">
                <label for="creativitySearchInput">🔍 بحث سريع في إبداعات الطلاب:</label>
                <input type="text" id="creativitySearchInput" placeholder="ابحث باسم الطالب أو عنوان الإبداع..." oninput="creativitySearchQuery=this.value.trim().toLowerCase(); renderCreativityList();" style="margin:0;">
            </div>
            <div id="creativityListContainer"></div>
        `;
        renderCreativityList();
    }
    else if (currentView === "star_week") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">⭐ لوحة تكريم نجم الأسبوع</h2>
            </div>
            <div id="starContainer"></div>
        `;
        renderStarList();
    }
    else if (currentView === "complaints") {
        let myName = localStorage.getItem("nobles_user_name") || "";
        let myComplaints = complaintsList.filter(c => c.senderName === myName);
        let myComplaintsHtml = myComplaints.length === 0 ? '<p style="font-size:12px; color:var(--muted); text-align:center;">لا توجد رسائل سابقة مرسلة باسمك.</p>' :
            myComplaints.map(item => `
                <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:10px; border-radius:10px; margin-bottom:8px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <b>${item.title}</b>
                        <span class="badge badge-grade">${item.type}</span>
                    </div>
                    <p style="margin:5px 0; font-size:13px;">${item.details}</p>
                    <div style="font-size:11px; color:var(--muted);">📅 التاريخ: ${formatDateArabic(item.date)}</div>
                    ${item.reply ? `<div style="background:var(--primary-light); padding:8px; border-radius:8px; margin-top:6px; font-size:12.5px; color:var(--primary-dark);"><b>💬 رد الإدارة:</b> ${item.reply}</div>` : `<div style="margin-top:5px; font-size:11.5px; color:#d97706;">⏳ بانتظار رد الإدارة...</div>`}
                </div>
            `).join('');

        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">📩 صندوق الشكاوى والاقتراحات ومتابعة رسائلي</h2>
            </div>
            <div class="card">
                <p style="font-size:13px; color:var(--muted);">نصغي إليكم باهتمام لنطور مدارسنا نحو الأفضل:</p>
                <label style="font-size:11px; font-weight:700;">نوع الرسالة:</label>
                <select id="compType" style="margin:5px 0;">
                    <option value="اقتراح تطويري">💡 اقتراح تطويري</option>
                    <option value="شكوى أكاديمية">📘 شكوى أكاديمية</option>
                    <option value="استفسار عام">❓ استفسار عام</option>
                </select>
                <input type="text" id="compTitle" placeholder="عنوان الموضوع باختصار...">
                <textarea id="compDetails" rows="4" placeholder="اكتب تفاصيل شكواك أو مقترحك هنا..."></textarea>
                <button class="add-btn" onclick="submitComplaintForm()">إرسال للإدارة بسرية 🚀</button>
            </div>
            
            <div class="card">
                <h3 style="font-size:15px; color:var(--primary-dark); margin-top:0;">📨 رسائلي والشكاوى المقدمة (متابعة الردود)</h3>
                ${myComplaintsHtml}
            </div>
        `;
    }
    else if (currentView === "about") {
        container.innerHTML = `
            <div class="back-bar">
                <button class="back-btn" onclick="currentView='home'; render();">⬅ القائمة الرئيسية</button>
                <h2 style="margin:0; font-size:14.5px;">ℹ️ عن مدارس النبلاء الأهلية النموذجية</h2>
            </div>
            <div class="card" style="line-height:1.7; font-size: 13.5px;">
                <h3 style="color:var(--primary-dark); margin-top:0; font-size:15px;">📍 العنوان</h3>
                <p style="margin:4px 0 10px;">إب - المعاين</p>
                <p style="margin:4px 0;">• <b>بنين (أساسي/ثانوي):</b> ${schoolAboutData.boys || 'غير متوفر'}</p>
                <p style="margin:4px 0 10px;">• <b>بنات (أساسي/ثانوي):</b> ${schoolAboutData.girls || 'غير متوفر'}</p>
                
                <h3 style="color:var(--primary-dark); font-size:15px;">📞 التواصل والجوال</h3>
                <p style="margin:4px 0 14px;"><a href="tel:${schoolAboutData.phone}" style="color:var(--primary); font-weight:700; text-decoration:none;">${schoolAboutData.phone || 'غير متوفر'}</a></p>

                <h3 style="color:var(--primary-dark); font-size:15px;">🎯 شعارنا ورؤيتنا</h3>
                <p>« معاً وسوياً لنصنع نبلاء الأمة من جديد »</p>
                <p>${schoolAboutData.vision || ''}</p>
            </div>
        `;
    }
}

function renderTimetable() {
    let container = document.getElementById("timetableContainer");
    if (!container) return;
    container.innerHTML = "";

    let filtered = timetableList.filter(t => t.grade === selectedTimetableGrade);

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty">لا توجد حصص أو صور جدول مسجلة لهذا الصف حالياً 🌿</div>`;
        return;
    }

    let isAdmin = localStorage.getItem("nobles_teacher_auth") === "true";

    // 1. Render uploaded timetable images first
    let imageItems = filtered.filter(t => t.type === "image" || t.image);
    imageItems.forEach(item => {
        let imgBox = document.createElement("div");
        imgBox.className = "post-card";
        imgBox.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">🖼️ ${item.title || 'صورة جدول الحصص'}</h3>
                <span class="badge badge-grade">${item.grade}</span>
            </div>
            <img src="${item.image}" class="post-img" style="max-height:none; cursor:pointer;" alt="جدول الحصص" onclick="window.open(this.src, '_blank')">
            ${isAdmin ? `<div class="actions" style="margin-top:8px;"><button class="delete-btn" onclick="deleteItem('nobles_timetable', '${item.id}')">🗑️ حذف صورة الجدول</button></div>` : ''}
        `;
        container.appendChild(imgBox);
    });

    // 2. Render manual period-by-period schedule
    let manualItems = filtered.filter(t => t.type !== "image" && !t.image);
    const daysOrder = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس"];
    const periodsOrder = ["الحصة الأولى", "الحصة الثانية", "الحصة الثالثة", "الحصة الرابعة", "الحصة الخامسة", "الحصة السادسة", "الحصة السابعة"];

    daysOrder.forEach(day => {
        let dayItems = manualItems.filter(t => t.day === day);
        if (dayItems.length > 0) {
            dayItems.sort((a, b) => periodsOrder.indexOf(a.period) - periodsOrder.indexOf(b.period));

            let dayBox = document.createElement("div");
            dayBox.className = "post-card";
            let itemsHtml = dayItems.map(item => `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 0; border-bottom:1px dashed #e2e8f0;">
                    <div>
                        <b>${item.period}:</b> ${item.subject} ${item.teacher ? `<span style="color:var(--muted); font-size:12px;">(المعلم: ${item.teacher})</span>` : ''}
                    </div>
                    ${isAdmin ? `<div style="display:flex; gap:4px;"><button class="edit-btn" onclick="openEditModal('nobles_timetable', '${item.id}')" style="padding:2px 6px; font-size:11px;">✏️ تعديل</button><button class="delete-btn" onclick="deleteItem('nobles_timetable', '${item.id}')" style="padding:2px 6px; font-size:11px;">🗑️ حذف</button></div>` : ''}
                </div>
            `).join('');

            dayBox.innerHTML = `
                <div class="hw-header">
                    <h3 class="hw-title">📌 يوم ${day}</h3>
                </div>
                <div style="margin-top:6px;">${itemsHtml}</div>
            `;
            container.appendChild(dayBox);
        }
    });
}

function renderTeacherComplaints() {
    let container = document.getElementById("teacherComplaintsList");
    if (!container) return;
    container.innerHTML = "";

    if (complaintsList.length === 0) {
        container.innerHTML = `<div class="empty">لا توجد شكاوى أو اقتراحات واردة حالياً 🌿</div>`;
        return;
    }

    complaintsList.forEach(item => {
        let niceDate = formatDateArabic(item.date);
        let div = document.createElement("div");
        div.className = "post-card";
        div.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">📩 ${item.title}</h3>
                <span class="badge badge-grade">${item.type}</span>
            </div>
            <p>${item.details}</p>
            <div class="hw-meta">
                <span>👤 المُرسل: ${item.senderName}</span>
                <span>📅 التاريخ: ${niceDate}</span>
            </div>
            ${item.reply ? `<div style="background:var(--primary-light); padding:8px; border-radius:8px; margin-top:8px; font-size:13px;"><b>💬 رد الإدارة:</b> ${item.reply}</div>` : ''}
            <div style="margin-top:8px;" id="replyBox_${item.id}">
                <textarea id="replyText_${item.id}" rows="2" placeholder="اكتب رد الإدارة على رسالة ولي الأمر...">${item.reply || ''}</textarea>
                <div class="actions" style="margin-top:6px;">
                    <button class="add-btn" style="margin:0; padding:6px; font-size:12px;" onclick="saveComplaintReply('${item.id}')">💬 إرسال وحفظ الرد</button>
                    <button class="delete-btn" onclick="deleteItem('nobles_complaints', '${item.id}')">🗑️ حذف</button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

async function saveComplaintReply(id) {
    if (!window.db || !window.fireStoreFns) return;
    let replyInput = document.getElementById(`replyText_${id}`);
    if (!replyInput) return;
    let replyText = replyInput.value.trim();
    if (!replyText) {
        alert("يرجى كتابة نص الرد أولاً");
        return;
    }
    try {
        const { doc, setDoc } = window.fireStoreFns;
        await setDoc(doc(window.db, "nobles_complaints", id), { reply: replyText }, { merge: true });
        alert("✅ تم حفظ وإرسال الرد بنجاح!");
        loadAllData();
    } catch(e) {
        try {
            const { doc, updateDoc } = window.fireStoreFns;
            await updateDoc(doc(window.db, "nobles_complaints", id), { reply: replyText });
            alert("✅ تم حفظ وإرسال الرد بنجاح!");
            loadAllData();
        } catch(err) {
            alert("حدث خطأ أثناء حفظ الرد: " + err.message);
        }
    }
}

function updateCalendarDate(val) {
    selectedCalendarDate = val;
    renderHomeworksList();
}

function renderHomeworksList() {
    let list = document.getElementById("hwList");
    if (!list) return;
    list.innerHTML = "";

    let filtered = homework.filter(h => h.grade === selectedGrade && h.subject === selectedSubject);
    if (selectedCalendarDate) {
        filtered = filtered.filter(h => h.date === selectedCalendarDate);
    }
    if (hwSearchQuery) {
        filtered = filtered.filter(h =>
            (h.details && h.details.toLowerCase().includes(hwSearchQuery)) ||
            (h.section && h.section.toLowerCase().includes(hwSearchQuery))
        );
    }

    if (filtered.length === 0) {
        list.innerHTML = `<div class="empty">${selectedCalendarDate ? 'لا توجد واجبات مسجلة في هذا التاريخ 🌿' : 'لا توجد واجبات حالياً في هذا القسم 🌿'}</div>`;
        return;
    }

    filtered.forEach(item => {
        let niceDate = formatDateArabic(item.date);
        let div = document.createElement("div");
        div.className = "homework";
        div.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">📘 ${item.subject}</h3>
                <span class="badge badge-grade">${item.section}</span>
            </div>
            <p>${item.details}</p>
            <div class="hw-meta">
                <span>📅 التسليم: ${niceDate}</span>
            </div>
            <div class="actions">
                <button class="share-btn" onclick="shareHwById('${item.id}', '${niceDate}')">📤 مشاركة واتساب</button>
                ${localStorage.getItem("nobles_teacher_auth") === "true" ? `<button class="edit-btn" onclick="openEditModal('nobles_homework', '${item.id}')">✏️ تعديل</button><button class="delete-btn" onclick="deleteItem('nobles_homework', '${item.id}')">🗑️ حذف</button>` : ''}
            </div>
        `;
        list.appendChild(div);
    });
}

function renderAttendanceList() {
    let container = document.getElementById("attendanceListContainer");
    if (!container) return;
    container.innerHTML = "";

    let filtered = attendanceList.filter(a => a.grade === selectedAttGrade);

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty">لا توجد كشوف غياب مسجلة لهذا الصف حالياً 🌿</div>`;
        return;
    }

    filtered.forEach(item => {
        let niceDate = formatDateArabic(item.date);
        let div = document.createElement("div");
        div.className = "homework";
        let isAdmin = localStorage.getItem("nobles_teacher_auth") === "true";
        div.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">📋 كشف الغياب اليومي</h3>
                <span class="badge badge-grade">${item.section}</span>
            </div>
            <p>${item.details}</p>
            <div class="hw-meta">
                <span>📅 التاريخ: ${niceDate}</span>
            </div>
            ${isAdmin ? `<div class="actions"><button class="edit-btn" onclick="openEditModal('nobles_attendance', '${item.id}')">✏️ تعديل</button><button class="delete-btn" onclick="deleteItem('nobles_attendance', '${item.id}')">🗑️ حذف السجل</button></div>` : ''}
        `;
        container.appendChild(div);
    });
}

function renderNotificationsList() {
    let container = document.getElementById("notificationsListContainer");
    if (!container) return;
    container.innerHTML = "";

    let filtered = notificationsList;
    if (notifSearchQuery) {
        filtered = filtered.filter(item =>
            (item.title && item.title.toLowerCase().includes(notifSearchQuery)) ||
            (item.desc && item.desc.toLowerCase().includes(notifSearchQuery))
        );
    }

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty">${notifSearchQuery ? 'لا توجد إشعارات مطابقة لكلمة البحث 🔍' : 'لا توجد إشعارات أو تعاميم جديدة حالياً 🌿'}</div>`;
        return;
    }

    filtered.forEach(item => {
        let niceDate = formatDateArabic(item.date);
        let div = document.createElement("div");
        div.className = "post-card";
        let isAdmin = localStorage.getItem("nobles_teacher_auth") === "true";
        div.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">🔔 ${item.title}</h3>
                <span class="badge badge-grade">${niceDate}</span>
            </div>
            <p>${item.desc}</p>
            ${isAdmin ? `<div class="actions" style="margin-top:8px;"><button class="edit-btn" onclick="openEditModal('nobles_notifications', '${item.id}')">✏️ تعديل</button><button class="delete-btn" onclick="deleteItem('nobles_notifications', '${item.id}')">🗑️ حذف الإشعار</button></div>` : ''}
        `;
        container.appendChild(div);
    });
}

function renderEventsList() {
    let container = document.getElementById("eventsListContainer");
    if (!container) return;
    container.innerHTML = "";

    let filtered = eventsList;
    if (eventsSearchQuery) {
        filtered = filtered.filter(item =>
            (item.title && item.title.toLowerCase().includes(eventsSearchQuery)) ||
            (item.desc && item.desc.toLowerCase().includes(eventsSearchQuery))
        );
    }

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty">${eventsSearchQuery ? 'لا توجد فعاليات مطابقة لكلمة البحث 🔍' : 'لا توجد فعاليات معلنة حالياً 🌿'}</div>`;
        return;
    }

    filtered.forEach(item => {
        let niceDate = formatDateArabic(item.date);
        let div = document.createElement("div");
        div.className = "post-card";
        let isAdmin = localStorage.getItem("nobles_teacher_auth") === "true";
        div.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">🎉 ${item.title}</h3>
                <span class="badge badge-grade">${niceDate}</span>
            </div>
            <p>${item.desc}</p>
            ${item.img ? `<img src="${item.img}" class="post-img" alt="صورة الفعالية">` : ''}
            ${isAdmin ? `<div class="actions" style="margin-top:8px;"><button class="edit-btn" onclick="openEditModal('nobles_events', '${item.id}')">✏️ تعديل</button><button class="delete-btn" onclick="deleteItem('nobles_events', '${item.id}')">🗑️ حذف الفعالية</button></div>` : ''}
        `;
        container.appendChild(div);
    });
}

function renderCreativityList() {
    let container = document.getElementById("creativityListContainer");
    if (!container) return;
    container.innerHTML = "";

    let filtered = creativityList;
    if (creativitySearchQuery) {
        filtered = filtered.filter(item =>
            (item.title && item.title.toLowerCase().includes(creativitySearchQuery)) ||
            (item.details && item.details.toLowerCase().includes(creativitySearchQuery))
        );
    }

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty">${creativitySearchQuery ? 'لا توجد إبداعات مطابقة لكلمة البحث 🔍' : 'لا توجد إبداعات أو صور مباشرة منشورة حالياً 🌿'}</div>`;
        return;
    }

    filtered.forEach(item => {
        let niceDate = formatDateArabic(item.date);
        let div = document.createElement("div");
        div.className = "post-card";
        let isAdmin = localStorage.getItem("nobles_teacher_auth") === "true";
        div.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">🌟 ${item.title || 'بدون عنوان'}</h3>
                <span class="badge badge-grade">${niceDate || ''}</span>
            </div>
            ${item.details ? `<p>${item.details}</p>` : ''}
            ${item.image ? `<img src="${item.image}" class="post-img" alt="صورة الإبداع">` : ''}
            ${isAdmin ? `<div class="actions" style="margin-top:8px;"><button class="edit-btn" onclick="openEditModal('nobles_direct_images', '${item.id}')">✏️ تعديل</button><button class="delete-btn" onclick="deleteItem('nobles_direct_images', '${item.id}')">🗑️ حذف من النظام</button></div>` : ''}
        `;
        container.appendChild(div);
    });
}

function renderStarList() {
    let container = document.getElementById("starContainer");
    if (!container) return;
    container.innerHTML = "";

    if (starOfWeekList.length === 0) {
        container.innerHTML = `<div class="empty">لم يتم الإعلان عن نجم الأسبوع حالياً، ترقبونا قريباً! 🌟</div>`;
        return;
    }

    starOfWeekList.forEach(item => {
        let niceDate = formatDateArabic(item.date);
        let div = document.createElement("div");
        div.className = "post-card";
        let isAdmin = localStorage.getItem("nobles_teacher_auth") === "true";
        div.innerHTML = `
            <div class="hw-header">
                <h3 class="hw-title">⭐ ${item.starName}</h3>
                <span class="badge badge-grade">${item.starGrade}</span>
            </div>
            ${item.starReason ? `<p><b>سبب التميز:</b> ${item.starReason}</p>` : ''}
            ${item.image ? `<img src="${item.image}" class="post-img" alt="صورة نجم الأسبوع">` : ''}
            <div class="hw-meta">
                <span>📅 التاريخ: ${niceDate}</span>
            </div>
            ${isAdmin ? `<div class="actions" style="margin-top:8px;"><button class="edit-btn" onclick="openEditModal('nobles_star_of_week', '${item.id}')">✏️ تعديل</button><button class="delete-btn" onclick="deleteItem('nobles_star_of_week', '${item.id}')">🗑️ حذف من النظام</button></div>` : ''}
        `;
        container.appendChild(div);
    });
}

function shareHwById(id, niceDate) {
    let item = homework.find(h => h.id === id);
    if (!item) return;
    let text = `🏫 *مدارس النبلاء الأهلية النموذجية*
📌 صف: ${item.grade} (${item.section})
📘 مادة: ${item.subject}
📝 واجب: ${item.details}
📅 التسليم: ${niceDate}

✨ تطوير المطورة سحر فهد`;
    if (navigator.share) { navigator.share({ title: "واجب مدرسي", text }); }
    else { navigator.clipboard.writeText(text); alert("تم نسخ الواجب بنجاح!"); }
}

function openEditModal(colName, id) {
    let item = null;
    let titleField = "";
    let detailsField = "";
    let showTitle = true;

    if (colName === 'nobles_homework') {
        item = homework.find(x => x.id === id);
        showTitle = false;
        detailsField = item ? item.details : "";
    } else if (colName === 'nobles_attendance') {
        item = attendanceList.find(x => x.id === id);
        showTitle = false;
        detailsField = item ? item.details : "";
    } else if (colName === 'nobles_notifications') {
        item = notificationsList.find(x => x.id === id);
        titleField = item ? item.title : "";
        detailsField = item ? item.desc : "";
    } else if (colName === 'nobles_events') {
        item = eventsList.find(x => x.id === id);
        titleField = item ? item.title : "";
        detailsField = item ? item.desc : "";
    } else if (colName === 'nobles_direct_images') {
        item = creativityList.find(x => x.id === id);
        titleField = item ? item.title : "";
        detailsField = item ? item.details : "";
    } else if (colName === 'nobles_star_of_week') {
        item = starOfWeekList.find(x => x.id === id);
        titleField = item ? item.starName : "";
        detailsField = item ? item.starReason : "";
    } else if (colName === 'nobles_timetable') {
        item = timetableList.find(x => x.id === id);
        titleField = item ? item.subject : "";
        detailsField = item ? (item.teacher || "") : "";
    }

    if (!item) return;

    document.getElementById("editColName").value = colName;
    document.getElementById("editItemId").value = id;
    document.getElementById("editTitleBox").style.display = showTitle ? "block" : "none";
    document.getElementById("editTitleInput").value = titleField || "";
    document.getElementById("editDetailsInput").value = detailsField || "";
    document.getElementById("editModal").classList.remove("hidden");
}

function closeEditModal() {
    document.getElementById("editModal").classList.add("hidden");
}

async function saveEditedItem() {
    if (!window.db || !window.fireStoreFns) return;
    let colName = document.getElementById("editColName").value;
    let id = document.getElementById("editItemId").value;
    let newTitle = document.getElementById("editTitleInput").value.trim();
    let newDetails = document.getElementById("editDetailsInput").value;

    let updateData = {};
    if (colName === 'nobles_homework' || colName === 'nobles_attendance') {
        updateData = { details: newDetails };
    } else if (colName === 'nobles_notifications' || colName === 'nobles_events') {
        updateData = { title: newTitle, desc: newDetails };
    } else if (colName === 'nobles_direct_images') {
        updateData = { title: newTitle, details: newDetails };
    } else if (colName === 'nobles_star_of_week') {
        updateData = { starName: newTitle, starReason: newDetails };
    } else if (colName === 'nobles_timetable') {
        updateData = { subject: newTitle, teacher: newDetails.trim() };
    }

    try {
        const { doc, setDoc } = window.fireStoreFns;
        await setDoc(doc(window.db, colName, id), updateData, { merge: true });
        closeEditModal();
        loadAllData();
        alert("✅ تم حفظ التعديل بنجاح!");
    } catch (e) {
        alert("حدث خطأ أثناء التعديل: " + e.message);
    }
}
