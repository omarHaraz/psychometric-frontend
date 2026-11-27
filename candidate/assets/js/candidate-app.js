
// Custom Modal System
window.showCustomModal = function(options) {
    const overlay = document.getElementById("customModalOverlay");
    const card = document.getElementById("customModalCard");
    const titleEl = document.getElementById("customModalTitle");
    const messageEl = document.getElementById("customModalMessage");
    const iconEl = document.getElementById("customModalIcon");
    const iconContainer = document.getElementById("customModalIconContainer");
    const actionsContainer = document.getElementById("customModalActions");
    
    if (!overlay) return;
    
    if (options.maxWidth) {
        card.classList.remove("max-w-sm", "max-w-md", "max-w-lg");
        card.classList.add(options.maxWidth);
    } else {
        card.classList.remove("max-w-md", "max-w-lg");
        card.classList.add("max-w-sm");
    }

    titleEl.textContent = options.title || "Information";
    
    // Support rich HTML or plain text with newlines
    const rawMsg = options.htmlContent || options.message || "";
    if (options.htmlContent || (typeof rawMsg === "string" && rawMsg.trim().startsWith("<"))) {
        messageEl.innerHTML = rawMsg;
    } else {
        messageEl.innerHTML = rawMsg.replace(/\n/g, '<br>');
    }
    
    iconEl.textContent = options.icon || "info";
    
    // Reset colors
    iconContainer.className = "w-14 h-14 rounded-full mx-auto flex items-center justify-center mb-4";
    if (options.type === "danger") {
        iconContainer.classList.add("bg-red-50", "text-red-600");
    } else if (options.type === "success") {
        iconContainer.classList.add("bg-emerald-50", "text-emerald-600");
    } else if (options.type === "warning") {
        iconContainer.classList.add("bg-amber-50", "text-amber-600");
    } else {
        iconContainer.classList.add("bg-[#00685f]/10", "text-[#00685f]");
    }
    
    actionsContainer.innerHTML = "";
    const isArabic = document.documentElement.getAttribute("dir") === "rtl";
    
    if (options.buttons && options.buttons.length > 0) {
        options.buttons.forEach(btnOpts => {
            const btn = document.createElement("button");
            btn.className = `flex-1 py-2.5 rounded-xl font-bold text-sm transition-colors ${
                btnOpts.style === "primary" ? "bg-[#00685f] text-white hover:bg-[#004e47]" :
                btnOpts.style === "danger" ? "bg-red-600 text-white hover:bg-red-700" :
                "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`;
            let t = btnOpts.text;
            if (isArabic) {
                if (t === "Cancel") t = "إلغاء";
                if (t === "Confirm") t = "تأكيد";
                if (t === "Submit") t = "إرسال";
                if (t === "Log Out") t = "تسجيل الخروج";
            }
            btn.textContent = t;
            btn.addEventListener("click", () => {
                closeCustomModal();
                if (btnOpts.onClick) btnOpts.onClick();
            });
            actionsContainer.appendChild(btn);
        });
    } else {
        // Default OK button
        const btn = document.createElement("button");
        btn.className = "flex-1 py-2.5 rounded-xl font-bold text-sm bg-[#00685f] text-white hover:bg-[#004e47] transition-colors";
        btn.textContent = isArabic ? "حسناً" : "OK";
        btn.addEventListener("click", closeCustomModal);
        actionsContainer.appendChild(btn);
    }
    
    overlay.classList.remove("hidden");
    // trigger reflow
    void overlay.offsetWidth;
    overlay.style.opacity = "1";
    card.classList.remove("scale-95", "opacity-0");
    card.classList.add("scale-100", "opacity-100");
    
    applyCurrentTranslation();
}

window.closeCustomModal = function() {
    const overlay = document.getElementById("customModalOverlay");
    const card = document.getElementById("customModalCard");
    if (!overlay) return;
    
    overlay.style.opacity = "0";
    card.classList.remove("scale-100", "opacity-100");
    card.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
        overlay.classList.add("hidden");
    }, 200);
}



const i18nDict = {
    "Dashboard": "لوحة القيادة",
    "Reports": "التقارير",
    "Settings": "الإعدادات",
    "LOG OUT": "تسجيل الخروج",
    "Update Profile": "تحديث الملف الشخصي",
    "Technical Support": "الدعم الفني",
    "Experiencing technical issues? Contact testing support for assistance.": "هل تواجه مشاكل فنية؟ اتصل بدعم الاختبار للحصول على المساعدة.",
    "Contact Support": "تواصل معنا",
    "Language / لغة": "Language / لغة",
    "Switch to Arabic": "التبديل إلى العربية",
    "Switch to English": "التبديل إلى الإنجليزية",
    "No Active Assessment Assigned": "لا يوجد اختبار نشط مخصص",
    "No psychometric assessment session is currently assigned to your account. Please check with your HR administrator.": "لم يتم تعيين جلسة تقييم سيكومتري لحسابك حالياً. يرجى مراجعة مسؤول الموارد البشرية.",
    "You do not currently have any pending psychometric evaluations. Please contact your administrator to assign a test to your profile.": "لم يتم تعيين جلسة تقييم سيكومتري لحسابك حالياً. يرجى مراجعة مسؤول الموارد البشرية.",
    "Executive Leadership Aptitude": "كفاءة القيادة التنفيذية",
    "4 Parts": "4 أجزاء",
    "Approx. 90 mins": "حوالي 90 دقيقة",
    "Status: Pending": "الحالة: قيد الانتظار",
    "Assessment Integrity Rule:": "قاعدة نزاهة التقييم:",
    "This assessment must be completed in a single continuous sitting. Once started, you cannot pause the timer or return to previous sections. Ensure you have 90 minutes of uninterrupted time.": "يجب إكمال هذا التقييم في جلسة واحدة متواصلة. بمجرد البدء ، لا يمكنك إيقاف المؤقت مؤقتًا أو العودة إلى الأقسام السابقة. تأكد من أن لديك 90 دقيقة من الوقت دون انقطاع.",
    "01 • Personality (PQ10)": "01 • الشخصية (PQ10)",
    "01 &bull; Personality (PQ10)": "01 • الشخصية (PQ10)",
    "140 items • 40 mins • Likert": "140 عنصر • 40 دقيقة • ليكرت",
    "02 • SJT Ranking": "02 • حكم المواقف (SJT)",
    "02 &bull; SJT Ranking": "02 • حكم المواقف (SJT)",
    "16 scenarios • 45 mins • Ranking": "16 سيناريو • 45 دقيقة • ترتيب",
    "03 • Derailers & Drivers": "03 • محاذير السلوك والدوافع",
    "03 &bull; Derailers & Drivers": "03 • محاذير السلوك والدوافع",
    "60 items • 20 mins • Likert": "60 عنصر • 20 دقيقة • ليكرت",
    "04 • Cognitive Abilities": "04 • القدرات المعرفية",
    "04 • Cognitive (GCAT)": "04 • القدرات المعرفية (GCAT)",
    "04 &bull; Cognitive (GCAT)": "04 • القدرات المعرفية (GCAT)",
    "24 patterns • 20 mins • MCQ": "24 نمط • 20 دقيقة • خيارات متعددة",
    "42 questions • 20 mins • MCQ": "42 سؤال • 20 دقيقة • خيارات متعددة",
    "Personality Assessment": "اختبار الشخصية",
    "Situational Judgment Test (SJT)": "اختبار الحكم على المواقف",
    "Derailers Assessment": "اختبار السلوكيات المعطلة",
    "Cognitive Abilities Test": "اختبار القدرات المعرفية",
    "Personality (PQ10)": "اختبار الشخصية",
    "Personality Evaluation (PQ10)": "اختبار الشخصية",
    "Situational Judgment (SJT)": "اختبار الحكم على المواقف",
    "SJT Ranking": "اختبار الحكم على المواقف",
    "Situational Judgment Assessment": "اختبار الحكم على المواقف",
    "Derailers & Drivers": "اختبار السلوكيات المعطلة",
    "Cognitive Abilities": "اختبار القدرات المعرفية",
    "Cognitive (GCAT)": "اختبار القدرات المعرفية",
    "Cognitive Abilities (GCAT)": "اختبار القدرات المعرفية",
    "Part 1: Personality (PQ10)": "اختبار الشخصية",
    "Part 2: SJT Ranking": "اختبار الحكم على المواقف",
    "Part 2: Situational Judgment (SJT)": "اختبار الحكم على المواقف",
    "Part 3: Derailers & Drivers": "اختبار السلوكيات المعطلة",
    "Part 4: Cognitive Abilities": "اختبار القدرات المعرفية",
    "Part 4: Cognitive (GCAT)": "اختبار القدرات المعرفية",
    "DERAILERS": "المعرقلات",
    "PQ10": "الشخصية",
    "SJT": "حكم المواقف",
    "GCAT": "القدرات المعرفية",
    "READY": "جاهز",
    "LOCKED": "مغلق",
    "SUBMITTED": "مكتمل",
    "Assessment History": "تاريخ التقييم",
    "No past assessments found.": "لم يتم العثور على تقييمات سابقة.",
    "Completed": "مكتمل",
    "Started": "بدأ",
    "at": "في",
    "In Progress": "قيد التقدم",
    "Download Report": "تحميل التقرير",
    "Report": "التقرير",
    "Assessment Completed!": "اكتمل التقييم!",
    "All 4 batteries have been successfully submitted and locked.": "تم تقديم وإغلاق جميع الاختبارات الأربعة بنجاح.",
    "Results Available": "النتائج متاحة",
    "Your psychometric responses and cognitive tests have been successfully calculated by the scoring engine.": "تم حساب استجاباتك النفسية والاختبارات المعرفية بنجاح.",
    "Click here to get the result": "انقر هنا للحصول على النتيجة",
    "Back to Portal Home": "العودة إلى الرئيسية",
    "Downloading...": "جاري التحميل...",
    "Progress Overview": "نظرة عامة على التقدم",
    "Part 1 of 4": "الجزء 1 من 4",
    "Part 2 of 4": "الجزء 2 من 4",
    "Part 3 of 4": "الجزء 3 من 4",
    "Part 4 of 4": "الجزء 4 من 4",
    "Synchronizing Assessment Session...": "جاري مزامنة جلسة التقييم...",
    "Time Cutoff Reached": "انتهى الوقت",
    "Your allocated time for this battery has expired. Your answered items have been safely recorded.": "انتهى الوقت المخصص لهذا الاختبار. تم تسجيل إجاباتك بأمان.",
    "Auto-advancing to the next assessment section...": "يتم الانتقال تلقائيًا إلى قسم التقييم التالي...",
    "Pre-Battery Instructions": "تعليمات قبل البدء",
    "I Understand • Begin Battery": "أفهم ذلك • ابدأ الاختبار",
    "Battery Overview": "نظرة عامة على الاختبار",
    "Previous Part Submitted Successfully": "تم تسليم الجزء السابق بنجاح",
    "Taking a brief break. You can start the next part immediately, or it will begin automatically in": "استراحة قصيرة. يمكنك بدء الجزء التالي فوراً، أو سيبدأ تلقائياً خلال",
    "s...": " ثانية...",
    "Error": "خطأ",
    "Failed to load test items.": "فشل في تحميل عناصر الاختبار.",
    "Submission Failed": "فشل التسليم",
    "Failed to submit battery responses. Please check connection.": "فشل في تسليم إجابات الاختبار. يرجى التحقق من الاتصال.",
    "Failed to start assessment battery. Please try again.": "فشل في بدء التقييم. يرجى المحاولة مرة أخرى.",
    "Previous": "السابق",
    "Next": "التالي",
    "Submit Battery": "إرسال الاختبار",
    "Profile Validity & Social Desirability": "صلاحية الملف والتظاهر الاجتماعي",
    "Elevated Impression Management": "ميل مرتفع للتظاهر الاجتماعي",
    "Normal Self-Report Profile": "استجابة طبيعية وموثوقة",
    "Interpret self-report responses with caution (High Social Desirability Risk)": "يُنصح بتفسير نتائج التقرير الذاتي بحذر (مؤشر تظاهر اجتماعي مرتفع)",
    "Honest and spontaneous self-report responses recorded": "استجابات صادقة وتلقائية مسجلة",
    "17 items per trait (Max 68.0 pts)": "17 عنصراً لكل سمة (الحد الأقصى 68 نقطة)",
    "Statement": "العبارة",
    "Item": "عنصر",
    "of": "من",
    "Confirm Submission": "تأكيد الإرسال",
    "Are you sure you want to finalize and submit this battery?\nYou cannot return to these questions.": "هل أنت متأكد أنك تريد إنهاء وإرسال هذا الاختبار؟ لا يمكنك العودة إلى هذه الأسئلة.",
    "Overall Composite Score": "الدرجة الكلية المركبة",
    "Promotion Readiness": "جاهزية الترقية",
    "View Detailed Scores": "عرض النتائج التفصيلية",
    "View Scores": "عرض النتائج",
    "01 • Personality": "01 • الشخصية",
    "02 • Judgment": "02 • الحكم الموقفي",
    "03 • Derailers": "03 • المعوقات",
    "04 • Cognitive": "04 • القدرات المعرفية",
    "Executive Assessment Report": "تقرير التقييم التنفيذي",
    "Detailed Psychometric & Cognitive Breakdown": "تفصيل القياس النفسي والمعرفي الشامل",
    "Print / Save PDF": "طباعة / حفظ PDF",
    "Download JSON": "تحميل JSON",
    "Official Psychometric Evaluation Record": "سجل التقييم النفسي الرسمي المعتمد",
    "8 Competency Traits": "8 سمات كفاءة",
    "6 Derailer Risk Categories": "6 فئات لمخاطر التعطيل",
    "3 Cognitive Aptitude Subtests": "3 اختبارات فرعية معرفية",
    "Trait Code": "رمز السمة",
    "Dimension": "البُعد",
    "Raw Points": "النقاط الخام",
    "Percentage": "النسبة المئوية",
    "Risk Category": "فئة الخطر",
    "Subtest": "الاختبار الفرعي",
    "Accuracy": "الدقة",
    "Questions Correct": "الأسئلة الصحيحة",
    "Percentile": "المئين",
    "Score Breakdown": "تفصيل الدرجات",
    "Close": "إغلاق",
    "Submitted to HR": "تم الإرسال للموارد البشرية",
    "Scored": "تم التقييم",
    "Executive Leadership Assessment": "تقييم القيادة التنفيذية",
    "All 4 batteries have been successfully evaluated and scored.": "تم تقييم واحتساب درجات جميع الاختبارات الأربعة بنجاح.",
    "General Exam Instructions": "تعليمات وإرشادات الاختبار",
    "Key guidelines for candidates": "إرشادات هامة للمرشحين",
    "Continuous Session": "جلسة متواصلة واحدة",
    "Allocate approx. 90 minutes of quiet, uninterrupted time. Timers run continuously once started.": "خصّص حوالي 90 دقيقة من الوقت الهادئ دون انقطاع. المؤقت يعمل بشكل مستمر بمجرد البدء.",
    "Spontaneous Responses": "الإجابة العفوية والصادقة",
    "In personality & derailer batteries, choose the first response that naturally represents your behavior.": "في اختبارات الشخصية والمخاطر، اختر الاستجابة التلقائية التي تمثلك في بيئة العمل اليومية.",
    "Strategic Judgment (SJT)": "الحكم الموقفي الاستراتيجي",
    "In SJT scenarios, evaluate each managerial action and rank options from most effective to least effective.": "في مواقف القيادة، قيّم كل إجراء إداري ورتب الخيارات من الأكثر إلى الأقل فعالية.",
    "Cognitive Abilities (GCAT)": "القدرات المعرفية (GCAT)",
    "Pace yourself (approx. 30–45s per item). Do not linger on a single item; answer every question.": "وزّع وقتك بدقة (حوالي 30-45 ثانية لكل سؤال). تجنب التردد الطويل وأجب عن جميع الأسئلة.",
    "System & Stability": "استقرار النظام والاتصال",
    "Use a stable internet connection on desktop Chrome or Edge. Avoid refreshing the page during tests.": "استخدم اتصال إنترنت مستقر ومتصفح Chrome أو Edge على الحاسوب وتجنب تحديث الصفحة.",
    "Battery Transition:": "الانتقال بين الاختبارات:",
    "A 1-minute preparation window is provided between each battery before the next section starts.": "يُمنح فاصل زمني مدته دقيقة واحدة بين كل اختبار وآخر للاستعداد الذهني والانتقال.",
    "TYPE": "نوع الأسئلة",
    "TIME ALLOWED": "الوقت المسموح",
    "TOTAL ITEMS": "عدد الأسئلة",
    "Important Instructions:": "تعليمات هامة:",
    "Multiple Choice (MCQ)": "اختيار من متعدد (MCQ)",
    "20 Min Strict": "20 دقيقة (محدد بدقة)",
    "Min Strict 20": "20 دقيقة (محدد بدقة)",
    "42 Items": "42 سؤالاً",
    "Items 42": "42 سؤالاً",
    "140 Items": "140 سؤالاً",
    "16 Items": "16 سؤالاً",
    "60 Items": "60 سؤالاً",
    "40 Minutes": "40 دقيقة",
    "45 Minutes": "45 دقيقة",
    "20 Minutes": "20 دقيقة",
    "Likert Scale": "مقياس ليكرت",
    "4-Option Ranking": "ترتيب الخيارات (4)",
    "Evaluates Verbal, Numerical, and Abstract pattern reasoning aptitude.": "يقيس هذا الاختبار قدرات الاستدلال اللفظي، والعددي، والأنماط التجريدية.",
    "Each question has one single correct answer option.": "يحتوي كل سؤال على خيار إجابة صحيح واحد فقط.",
    "This battery has a STRICT 20-minute time cutoff enforced by the server.": "وقت هذا الاختبار محدد بدقة بـ 20 دقيقة مفروضة من الخادم، ولا يمكن إيقاف المؤقت.",
    "Work as quickly and accurately as possible.": "أجب بأكبر قدر ممكن من السرعة والدقة، ويتم حفظ إجاباتك تلقائياً.",
    "Read each item carefully and respond with your immediate, natural judgment.": "اقرأ كل سؤال بعناية وأجب بناءً على حكمك الفطري والمباشر.",
    "There are no 'right' or 'wrong' personality answers; consistency is evaluated.": "لا توجد إجابات \"صحيحة\" أو \"خاطئة\" في تقييم الشخصية؛ بل يتم تقييم مدى اتساق الإجابات.",
    "The test timer is strictly enforced by the server. Once started, it cannot be paused.": "وقت الاختبار محدد بدقة، وبمجرد بدء الاختبار، لا يمكن إيقاف المؤقت مؤقتاً.",
    "Your answers auto-save continuously in real time.": "يتم حفظ إجاباتك تلقائياً وباستمرار في الوقت الفعلي.",
    "You will be presented with real-world executive scenarios and workplace challenges.": "اقرأ كل موقف قيادي بعناية وأجب بناءً على حكمك الفطري والمباشر.",
    "Order the 4 available actions from Most Effective (Rank 1) to Least Effective (Rank 4).": "رتّب الإجراءات الأربعة المقترحة من الأكثر فعالية (الترتيب 1) إلى الأقل فعالية (الترتيب 4).",
    "Use the up/down arrows to adjust the relative ranking of each proposed response.": "استخدم الأسهم لترتيب الإجراءات من الأكثر فعالية إلى الأقل فعالية.",
    "You have 45 minutes to complete all 16 scenarios.": "لديك 45 دقيقة لإكمال جميع السيناريوهات الـ 16.",
    "This section assesses behavior tendencies under pressure, stress, and heavy workloads.": "اقرأ كل سؤال بعناية وأجب بناءً على حكمك الفطري والمباشر.",
    "Indicate your level of agreement with each workplace scenario statement.": "حدد مستوى موافقتك على كل عبارة في بيئة العمل.",
    "Be frank and transparent in your self-assessment.": "لا توجد إجابات \"صحيحة\" أو \"خاطئة\" في تقييم السلوكيات؛ كن صريحاً وشفافاً.",
    "You have 20 minutes for this 60-item battery.": "لديك 20 دقيقة لإكمال هذا الاختبار المكون من 60 سؤالاً.",
    "Leadership Competency Assessment": "تقييم الكفاءات القيادية",
    "Executive Leadership Assessment": "تقييم القيادة التنفيذية",
    "Comprehensive psychometric evaluation of leadership competencies and cognitive abilities": "التقييم السيكومتري الشامل للكفاءات القيادية والقدرات المعرفية",
    "90 Minutes": "90 دقيقة",
    "Assessment Integrity Rule:": "قاعدة نزاهة التقييم:",
    "Assessment Integrity Rule": "قاعدة نزاهة التقييم",
    "This assessment must be completed in a single continuous session. Once started, the timer cannot be paused and previous sections cannot be revisited. Ensure you allocate 90 uninterrupted minutes.": "يجب إكمال هذا التقييم في جلسة متواصلة واحدة. بمجرد البدء، لا يمكن إيقاف المؤقت أو العودة إلى الأقسام السابقة. تأكد من تخصيص 90 دقيقة دون مقاطعة.",
    "01 • Personality Assessment": "01 • اختبار الشخصية",
    "02 • Situational Judgment Test (SJT)": "02 • اختبار الحكم على المواقف",
    "03 • Derailers Assessment": "03 • اختبار السلوكيات المعطلة",
    "04 • Cognitive Abilities Test": "04 • اختبار القدرات المعرفية",
    "140 Items • 40 Minutes • Likert Scale": "140 سؤالاً • 40 دقيقة • مقياس ليكرت",
    "16 Items • 45 Minutes • Option Ranking (4)": "16 سؤالاً • 45 دقيقة • ترتيب الخيارات (4)",
    "60 Items • 20 Minutes • Likert Scale": "60 سؤالاً • 20 دقيقة • مقياس ليكرت",
    "42 Items • 20 Minutes • Multiple Choice (MCQ)": "42 سؤالاً • 20 دقيقة • اختيار من متعدد",
    "42 Items • 20 Minutes • Multiple Choice": "42 سؤالاً • 20 دقيقة • اختيار من متعدد",
    "READY TO START": "جاهز للبدء",
    "Start Assessment": "ابدأ التقييم"
};

// Create reverse dictionary
const reverseI18nDict = {};
for (const [en, ar] of Object.entries(i18nDict)) {
    reverseI18nDict[ar] = en;
}

// Ensure exact aliases for empty state, onboarding & utility cards in reverse dictionary
reverseI18nDict["تقييم الكفاءات القيادية"] = "Leadership Competency Assessment";
reverseI18nDict["تقييم القيادة التنفيذية"] = "Executive Leadership Assessment";
reverseI18nDict["التقييم السيكومتري الشامل للكفاءات القيادية والقدرات المعرفية"] = "Comprehensive psychometric evaluation of leadership competencies and cognitive abilities";
reverseI18nDict["90 دقيقة"] = "90 Minutes";
reverseI18nDict["دقيقة 90"] = "90 Minutes";
reverseI18nDict["قاعدة نزاهة التقييم:"] = "Assessment Integrity Rule:";
reverseI18nDict["قاعدة نزاهة التقييم"] = "Assessment Integrity Rule";
reverseI18nDict["يجب إكمال هذا التقييم في جلسة متواصلة واحدة. بمجرد البدء، لا يمكن إيقاف المؤقت أو العودة إلى الأقسام السابقة. تأكد من تخصيص 90 دقيقة دون مقاطعة."] = "This assessment must be completed in a single continuous session. Once started, the timer cannot be paused and previous sections cannot be revisited. Ensure you allocate 90 uninterrupted minutes.";
reverseI18nDict["01 • اختبار الشخصية"] = "01 • Personality Assessment";
reverseI18nDict["02 • اختبار الحكم على المواقف"] = "02 • Situational Judgment Test (SJT)";
reverseI18nDict["03 • اختبار السلوكيات المعطلة"] = "03 • Derailers Assessment";
reverseI18nDict["04 • اختبار القدرات المعرفية"] = "04 • Cognitive Abilities Test";
reverseI18nDict["140 سؤالاً • 40 دقيقة • مقياس ليكرت"] = "140 Items • 40 Minutes • Likert Scale";
reverseI18nDict["16 سؤالاً • 45 دقيقة • ترتيب الخيارات (4)"] = "16 Items • 45 Minutes • Option Ranking (4)";
reverseI18nDict["60 سؤالاً • 20 دقيقة • مقياس ليكرت"] = "60 Items • 20 Minutes • Likert Scale";
reverseI18nDict["42 سؤالاً • 20 دقيقة • اختيار من متعدد"] = "42 Items • 20 Minutes • Multiple Choice (MCQ)";
reverseI18nDict["جاهز"] = "READY TO START";
reverseI18nDict["جاهز للبدء"] = "READY TO START";
reverseI18nDict["مغلق"] = "LOCKED";
reverseI18nDict["مكتمل"] = "COMPLETED";
reverseI18nDict["قيد التقدم"] = "IN PROGRESS";
reverseI18nDict["ابدأ التقييم"] = "Start Assessment";
reverseI18nDict["لا يوجد اختبار نشط مخصص"] = "No Active Assessment Assigned";
reverseI18nDict["لم يتم تعيين تقييم نشط"] = "No Active Assessment Assigned";
reverseI18nDict["لم يتم تعيين جلسة تقييم سيكومتري لحسابك حالياً. يرجى مراجعة مسؤول الموارد البشرية."] = "No psychometric assessment session is currently assigned to your account. Please check with your HR administrator.";
reverseI18nDict["ليس لديك حاليًا أي تقييمات نفسية معلقة. يرجى الاتصال بالمسؤول لتعيين اختبار لملفك الشخصي."] = "No psychometric assessment session is currently assigned to your account. Please check with your HR administrator.";
reverseI18nDict["تواصل معنا"] = "Contact Support";
reverseI18nDict["اتصل بالدعم"] = "Contact Support";
reverseI18nDict["الدعم الفني"] = "Technical Support";

function translateNode(node, toLang) {
    if (node.nodeType === Node.TEXT_NODE) {
        let rawText = node.textContent;
        let text = rawText.trim();
        let normalized = text.replace(/\s+/g, " ");
        if (text) {
            let replaced = false;
            // 1. Direct dictionary match
            if (toLang === "ar") {
                if (i18nDict[text]) {
                    node.textContent = rawText.replace(text, i18nDict[text]);
                    replaced = true;
                } else if (i18nDict[normalized]) {
                    node.textContent = rawText.replace(text, i18nDict[normalized]);
                    replaced = true;
                }
            } else if (toLang === "en") {
                if (reverseI18nDict[text]) {
                    node.textContent = rawText.replace(text, reverseI18nDict[text]);
                    replaced = true;
                } else if (reverseI18nDict[normalized]) {
                    node.textContent = rawText.replace(text, reverseI18nDict[normalized]);
                    replaced = true;
                }
            }
            if (replaced) return;

            // 2. Bullet delimiter partial match (e.g. "01 • اختبار الشخصية" or "140 سؤالاً • 40 دقيقة • مقياس ليكرت")
            if (text.includes(" • ") || text.includes(" \u2022 ")) {
                const delim = text.includes(" • ") ? " • " : " \u2022 ";
                const parts = text.split(delim);
                const translatedParts = parts.map(p => {
                    let pt = p.trim();
                    let ptNorm = pt.replace(/\s+/g, " ");
                    if (toLang === "ar") {
                        return i18nDict[pt] || i18nDict[ptNorm] || pt;
                    }
                    if (toLang === "en") {
                        return reverseI18nDict[pt] || reverseI18nDict[ptNorm] || pt;
                    }
                    return pt;
                });
                const newText = translatedParts.join(" • ");
                if (newText !== text) {
                    node.textContent = rawText.replace(text, newText);
                    return;
                }
            }

            // 3. Time / Status "at" / "في"
            if (text.includes(" at ") && toLang === "ar") {
                let parts = text.split(" at ");
                let first = parts[0].trim();
                let tf = i18nDict[first.split(" ")[0]];
                if (tf) {
                    node.textContent = tf + " " + first.substring(first.indexOf(" ")+1) + " في " + parts[1];
                }
            } else if (text.includes(" في ") && toLang === "en") {
                let parts = text.split(" في ");
                let first = parts[0].trim();
                let tf = reverseI18nDict[first.split(" ")[0]];
                if (tf) {
                    node.textContent = tf + " " + first.substring(first.indexOf(" ")+1) + " at " + parts[1];
                }
            }
        }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName !== "SCRIPT" && node.tagName !== "STYLE") {
            // Bypass i18n for survey question & answer contents and modal message
            if (node.id === "questionBody" || node.id === "customModalMessage" || node.classList?.contains("survey-content") || node.classList?.contains("survey-options-container")) {
                return;
            }
            for (let child of node.childNodes) {
                translateNode(child, toLang);
            }
        }
    }
}

function updateNavigationDirection() {
    const isRtl = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");
    const startBtn = document.getElementById("startAssessmentBtn");
    const logoutBtnText = document.getElementById("logoutBtnText");

    if (prevBtn) {
        if (isRtl) {
            prevBtn.innerHTML = `<span>السابق</span><span class="material-symbols-outlined text-sm">arrow_forward</span>`;
        } else {
            prevBtn.innerHTML = `<span class="material-symbols-outlined text-sm">arrow_back</span><span>Previous</span>`;
        }
    }

    if (nextBtn) {
        if (isRtl) {
            nextBtn.innerHTML = `<span class="material-symbols-outlined text-sm">arrow_back</span><span>التالي</span>`;
        } else {
            nextBtn.innerHTML = `<span>Next</span><span class="material-symbols-outlined text-sm">arrow_forward</span>`;
        }
    }

    if (startBtn) {
        const icon = startBtn.querySelector(".material-symbols-outlined");
        const span = startBtn.querySelector("span:not(.material-symbols-outlined)");
        if (icon) {
            icon.textContent = isRtl ? "arrow_back" : "arrow_forward";
        }
        if (span) {
            span.textContent = isRtl ? "ابدأ التقييم" : "Start Assessment";
        }
    }

    if (logoutBtnText) {
        logoutBtnText.textContent = isRtl ? "تسجيل الخروج" : "Log Out";
    }
}

function applyTranslation(lang) {
    const isAr = (lang === "ar");
    const htmlEl = document.documentElement;
    htmlEl.setAttribute("dir", isAr ? "rtl" : "ltr");
    htmlEl.setAttribute("lang", isAr ? "ar" : "en");

    const mainLayout = document.getElementById("mainLayoutWrapper");
    if (mainLayout) {
        mainLayout.setAttribute("dir", isAr ? "rtl" : "ltr");
    }

    translateNode(document.body, lang);

    if (isAr) {
        document.body.style.fontFamily = "Cairo, sans-serif";
    } else {
        document.body.style.fontFamily = "";
    }

    // Toggle button text
    const rtlToggle = document.getElementById("rtlToggle");
    if (rtlToggle) {
        rtlToggle.textContent = isAr ? "Switch to English" : "Switch to Arabic";
    }

    // Warning / Integrity Block
    const warningBlock = document.getElementById("warningBlock");
    if (warningBlock) {
        if (isAr) {
            warningBlock.classList.remove("border-l-4", "border-l-[#131b2e]", "rounded-r");
            warningBlock.classList.add("border-r-4", "border-r-[#131b2e]", "rounded-l");
        } else {
            warningBlock.classList.remove("border-r-4", "border-r-[#131b2e]", "rounded-l");
            warningBlock.classList.add("border-l-4", "border-l-[#131b2e]", "rounded-r");
        }
    }

    // Explicitly update Empty State Card elements
    const emptyTitle = document.getElementById("emptyStateTitle");
    const emptyDesc = document.getElementById("emptyStateDesc");
    if (emptyTitle) {
        emptyTitle.textContent = isAr 
            ? "لا يوجد اختبار نشط مخصص" 
            : "No Active Assessment Assigned";
    }
    if (emptyDesc) {
        emptyDesc.textContent = isAr
            ? "لم يتم تعيين جلسة تقييم سيكومتري لحسابك حالياً. يرجى مراجعة مسؤول الموارد البشرية."
            : "No psychometric assessment session is currently assigned to your account. Please check with your HR administrator.";
    }

    const btnSupport = document.getElementById("btnSupportContact");
    if (btnSupport) {
        btnSupport.textContent = isAr ? "تواصل معنا" : "Contact Support";
        btnSupport.onclick = () => {
            window.showCustomModal({
                title: isAr ? "الدعم الفني" : "Technical Support",
                message: "Info@arabexpertsinstitute.com\nPhone: 0552722993",
                icon: "support_agent"
            });
        };
    }

    const lblSupport = document.getElementById("lblSupportTitle");
    if (lblSupport) {
        lblSupport.textContent = isAr ? "الدعم الفني" : "Technical Support";
    }

    // If pre-battery view is open, refresh it so layout and texts align to the new language
    const instView = document.getElementById("view-instructions");
    if (instView && !instView.classList.contains("hidden")) {
        const bIdx = (typeof window.currentPreBatteryIdx === 'number') 
            ? window.currentPreBatteryIdx 
            : ((currentAttempt && typeof currentAttempt.currentBatteryIndex === 'number') ? currentAttempt.currentBatteryIndex : 0);
        openPreBatteryInstructions(bIdx, window.currentPreBatteryIsIntermission || false);
    }

    // Update Onboarding / Assessment Overview screen texts & battery cards
    updateOnboardingLanguage(isAr);

    // Update test sidebar (Progress tracker or Exam guidelines)
    updateTestSidebar(currentAttempt);

    renderQuizPagination();

    updateNavigationDirection();
}

window.applyTranslation = applyTranslation;
window.updateNavigationDirection = updateNavigationDirection;

function applyCurrentTranslation() {
    const isArabic = (document.documentElement.getAttribute("dir") || document.documentElement.dir || "rtl") !== "ltr";
    if (isArabic) {
        applyTranslation("ar");
    } else {
        applyTranslation("en");
    }
}



import { API_BASE } from "../../../shared/config/api-config.js";

// State
let currentUser = null;
let currentAttempt = null;
let activeSession = null;
let activeItems = [];
let currentItemIndex = 0;
let responsesMap = {};
let questionReachedState = {};
let itemStartTimes = {};
let countdownTimerInterval = null;
let heartbeatInterval = null;
let intermissionTimerInterval = null;
let remainingSeconds = 0;

// Battery definitions metadata
// Battery definitions metadata - Psychometric Assessment (4 Batteries)
const BATTERY_METADATA_PSYCHOMETRIC = [
    {
        name: "Personality Assessment",
        nameAr: "اختبار الشخصية",
        part: "Part 1 of 4",
        partAr: "الجزء 1 من 4",
        badge: "PQ10",
        badgeAr: "الشخصية",
        itemsCount: 140,
        itemCountAr: "140 سؤالاً",
        timeLimit: "40 Minutes",
        timeLimitAr: "40 دقيقة",
        format: "Likert Scale",
        formatAr: "مقياس ليكرت",
        instructions: [
            "Read each item carefully and respond with your immediate, natural judgment.",
            "There are no 'right' or 'wrong' personality answers; consistency is evaluated.",
            "The test timer is strictly enforced by the server. Once started, it cannot be paused.",
            "Your answers auto-save continuously in real time."
        ],
        instructionsAr: [
            "اقرأ كل سؤال بعناية وأجب بناءً على حكمك الفطري والمباشر.",
            "لا توجد إجابات \"صحيحة\" أو \"خاطئة\" في تقييم الشخصية؛ بل يتم تقييم مدى اتساق الإجابات.",
            "وقت الاختبار محدد بدقة، وبمجرد بدء الاختبار، لا يمكن إيقاف المؤقت مؤقتاً.",
            "يتم حفظ إجاباتك تلقائياً وباستمرار في الوقت الفعلي."
        ]
    },
    {
        name: "Situational Judgment Test (SJT)",
        nameAr: "اختبار الحكم على المواقف",
        part: "Part 2 of 4",
        partAr: "الجزء 2 من 4",
        badge: "SJT",
        badgeAr: "حكم المواقف",
        itemsCount: 16,
        itemCountAr: "16 سؤالاً",
        timeLimit: "45 Minutes",
        timeLimitAr: "45 دقيقة",
        format: "4-Option Ranking",
        formatAr: "ترتيب الخيارات (4)",
        instructions: [
            "You will be presented with real-world executive scenarios and workplace challenges.",
            "Order the 4 available actions from Most Effective (Rank 1) to Least Effective (Rank 4).",
            "Drag and drop the 4 actions to adjust their relative ranking from most to least effective.",
            "You have 45 minutes to complete all 16 scenarios."
        ],
        instructionsAr: [
            "اقرأ كل موقف قيادي بعناية وأجب بناءً على حكمك الفطري والمباشر.",
            "رتّب الإجراءات الأربعة المقترحة بالسحب والإفلات من الأكثر فعالية (الترتيب 1) إلى الأقل فعالية (الترتيب 4).",
            "وقت الاختبار محدد بدقة، وبمجرد بدء الاختبار، لا يمكن إيقاف المؤقت مؤقتاً.",
            "يتم حفظ إجاباتك تلقائياً وباستمرار في الوقت الفعلي."
        ]
    },
    {
        name: "Derailers Assessment",
        nameAr: "اختبار السلوكيات المعطلة",
        part: "Part 3 of 4",
        partAr: "الجزء 3 من 4",
        badge: "DERAILERS",
        badgeAr: "المعرقلات",
        itemsCount: 60,
        itemCountAr: "60 سؤالاً",
        timeLimit: "20 Minutes",
        timeLimitAr: "20 دقيقة",
        format: "Likert Scale",
        formatAr: "مقياس ليكرت",
        instructions: [
            "This section assesses behavior tendencies under pressure, stress, and heavy workloads.",
            "Indicate your level of agreement with each workplace scenario statement.",
            "Be frank and transparent in your self-assessment.",
            "You have 20 minutes for this 60-item battery."
        ],
        instructionsAr: [
            "اقرأ كل سؤال بعناية وأجب بناءً على حكمك الفطري والمباشر.",
            "لا توجد إجابات \"صحيحة\" أو \"خاطئة\" في تقييم السلوكيات؛ بل يتم تقييم مدى اتساق الإجابات.",
            "وقت الاختبار محدد بدقة، وبمجرد بدء الاختبار، لا يمكن إيقاف المؤقت مؤقتاً.",
            "يتم حفظ إجاباتك تلقائياً وباستمرار في الوقت الفعلي."
        ]
    },
    {
        name: "Cognitive Abilities Test",
        nameAr: "اختبار القدرات المعرفية",
        part: "Part 4 of 4",
        partAr: "الجزء 4 من 4",
        badge: "GCAT",
        badgeAr: "القدرات المعرفية",
        itemsCount: 42,
        itemCountAr: "42 سؤالاً",
        timeLimit: "20 Min Strict",
        timeLimitAr: "20 دقيقة (محدد بدقة)",
        format: "Multiple Choice (MCQ)",
        formatAr: "اختيار من متعدد (MCQ)",
        instructions: [
            "Evaluates Verbal, Numerical, and Abstract pattern reasoning aptitude.",
            "Each question has one single correct answer option.",
            "This battery has a STRICT 20-minute time cutoff enforced by the server.",
            "Work as quickly and accurately as possible."
        ],
        instructionsAr: [
            "يقيس هذا الاختبار قدرات الاستدلال اللفظي، والعددي، والأنماط التجريدية.",
            "يحتوي كل سؤال على خيار إجابة صحيح واحد فقط.",
            "وقت هذا الاختبار محدد بدقة بـ 20 دقيقة مفروضة من الخادم، ولا يمكن إيقاف المؤقت.",
            "أجب بأكبر قدر ممكن من السرعة والدقة، ويتم حفظ إجاباتك تلقائياً."
        ]
    }
];

// Battery definitions metadata - Employment Test (3 Batteries, Derailers strictly excluded)
const BATTERY_METADATA_EMPLOYMENT = [
    {
        name: "Workplace Competencies (PQ10)",
        nameAr: "اختبار الكفاءات المهنية",
        part: "Part 1 of 3",
        partAr: "الجزء 1 من 3",
        badge: "PQ10",
        badgeAr: "الكفاءات المهنية",
        itemsCount: 40,
        itemCountAr: "40 سؤالاً",
        timeLimit: "20 Minutes",
        timeLimitAr: "20 دقيقة",
        format: "Likert Scale",
        formatAr: "مقياس ليكرت",
        instructions: [
            "Read each item carefully and respond with your immediate, natural judgment.",
            "Evaluate your alignment with each workplace competency statement.",
            "The test timer is strictly enforced by the server (20 minutes). Once started, it cannot be paused.",
            "Your answers auto-save continuously in real time."
        ],
        instructionsAr: [
            "اقرأ كل عبارة بعناية وأجب بناءً على حكمك الفطري وسلوكك المعتاد في بيئة العمل.",
            "يقيس هذا القسم الكفاءات المهنية الأساسية عبر مقياس ليكرت الخماسي.",
            "وقت الاختبار محدد بدقة بـ 20 دقيقة مفروضة من الخادم، وبمجرد بدء الاختبار لا يمكن إيقاف المؤقت.",
            "يتم حفظ إجاباتك تلقائياً وباستمرار في الوقت الفعلي."
        ]
    },
    {
        name: "Situational Judgment Test (SJT)",
        nameAr: "اختبار حكم المواقف القيادية",
        part: "Part 2 of 3",
        partAr: "الجزء 2 من 3",
        badge: "SJT",
        badgeAr: "حكم المواقف",
        itemsCount: 10,
        itemCountAr: "10 سيناريوهات",
        timeLimit: "30 Minutes",
        timeLimitAr: "30 دقيقة",
        format: "4-Option Ranking",
        formatAr: "ترتيب الخيارات (4)",
        instructions: [
            "You will be presented with real-world managerial and workplace scenarios.",
            "Order the 4 available actions from Most Effective (Rank 1) to Least Effective (Rank 4).",
            "Drag and drop the 4 actions to adjust their relative ranking.",
            "You have 30 minutes to complete all 10 scenarios."
        ],
        instructionsAr: [
            "اقرأ كل سيناريو مهني وقيادي بعناية، ثم قيّم البدائل الإجرائية الأربعة المطروحة.",
            "رتّب الإجراءات الأربعة بالسحب والإفلات من الأكثر فعالية (الترتيب 1) إلى الأقل فعالية (الترتيب 4).",
            "لديك 30 دقيقة لإكمال جميع السيناريوهات الـ 10.",
            "يتم حفظ إجاباتك وترتيبك تلقائياً وباستمرار في الوقت الفعلي."
        ]
    },
    {
        name: "Cognitive Abilities Test (GCAT)",
        nameAr: "اختبار القدرات المعرفية الإدراكية",
        part: "Part 3 of 3",
        partAr: "الجزء 3 من 3",
        badge: "GCAT",
        badgeAr: "القدرات المعرفية",
        itemsCount: 30,
        itemCountAr: "30 سؤالاً",
        timeLimit: "15 Min Strict",
        timeLimitAr: "15 دقيقة (محدد بدقة)",
        format: "Multiple Choice (MCQ)",
        formatAr: "اختيار من متعدد (MCQ)",
        instructions: [
            "Evaluates Verbal (30%), Numerical (30%), and Abstract reasoning (40%).",
            "Each question has one single correct answer option.",
            "This battery has a STRICT 15-minute time cutoff enforced by the server.",
            "Pace yourself (approx. 30 seconds per item) and answer every question."
        ],
        instructionsAr: [
            "يقيس هذا الاختبار القدرات اللفظية (30%)، والعددية (30%)، والاستدلال التجريدي (40%).",
            "يحتوي كل سؤال على خيار إجابة صحيح واحد فقط.",
            "وقت هذا الاختبار محدد بدقة بـ 15 دقيقة مفروضة من الخادم، ولا يمكن إيقاف المؤقت.",
            "وزّع وقتك بدقة (حوالي 30 ثانية لكل سؤال) وأجب بأكبر قدر ممكن من السرعة والتركيز."
        ]
    }
];

const BATTERY_METADATA = BATTERY_METADATA_PSYCHOMETRIC;

function getBatteryMetadata(batteryIndex, attempt, session) {
    const isEmp = (attempt && attempt.examType === 'EMPLOYMENT') || (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
    const list = isEmp ? BATTERY_METADATA_EMPLOYMENT : BATTERY_METADATA_PSYCHOMETRIC;
    if (session && session.batteryType) {
        const found = list.find(m => m.badge && m.badge.toUpperCase() === session.batteryType.toUpperCase());
        if (found) return found;
    }
    return list[batteryIndex] || list[0];
}

// Initialize Application
function initCandidateApp() {
    checkAuth();
    initEventListeners();
    
    // Enforce Arabic RTL by default
    const htmlEl = document.documentElement;
    htmlEl.setAttribute("dir", "rtl");
    htmlEl.setAttribute("lang", "ar");
    const rtlToggle = document.getElementById("rtlToggle");
    if (rtlToggle) {
        rtlToggle.textContent = "Switch to English";
    }
    const warningBlock = document.getElementById("warningBlock");
    if (warningBlock) {
        warningBlock.classList.remove("border-l-4", "border-l-[#131b2e]", "rounded-r");
        warningBlock.classList.add("border-r-4", "border-r-[#131b2e]", "rounded-l");
    }
    applyTranslation("ar");
    updateNavigationDirection();

    loadAssessmentState();
    loadAssessmentHistory();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCandidateApp);
} else {
    initCandidateApp();
}

// Check Authentication
async function checkAuth() {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
        window.location.href = "../auth/login.html";
        return;
    }
    try {
        currentUser = JSON.parse(userStr);
        if (!currentUser || !currentUser.token) {
            window.location.href = "../auth/login.html";
            return;
        }
        
        // Fetch fresh user data from server
        try {
            const res = await fetch(`${API_BASE}/api/auth/me`, {
                headers: getAuthHeader()
            });
            if (res.ok) {
                const freshUser = await res.json();
                currentUser.name = freshUser.name;
                currentUser.email = freshUser.email;
                localStorage.setItem("user", JSON.stringify(currentUser));
            }
        } catch (e) {
            console.error("Failed to fetch fresh user data", e);
        }

        // Set user profile in header & sidebar
        const nameHeader = document.getElementById("userDisplayNameHeader");
        const emailHeader = document.getElementById("userDisplayEmailHeader");
        const headerNameLeft = document.getElementById("headerCandidateNameLeft");
        const headerNameRight = document.getElementById("headerCandidateNameRight");
        const sidebarName = document.getElementById("sidebarCandidateName");
        const sidebarEmail = document.getElementById("sidebarCandidateEmail");
        
        if (nameHeader) nameHeader.textContent = currentUser.name || "Candidate";
        if (emailHeader) emailHeader.textContent = currentUser.email || "";
        if (headerNameLeft) headerNameLeft.textContent = currentUser.name || "Candidate";
        if (headerNameRight) headerNameRight.textContent = currentUser.name || "Candidate";
        if (sidebarName) sidebarName.textContent = currentUser.name || "Candidate";
        if (sidebarEmail) sidebarEmail.textContent = currentUser.email || "";
    } catch (e) {
        localStorage.removeItem("user");
        window.location.href = "../auth/login.html";
    }
}

function getAuthHeader() {
    return {
        "Authorization": `Bearer ${currentUser.token}`,
        "Content-Type": "application/json"
    };
}

// Event Listeners
function initEventListeners() {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            const isArabic = document.documentElement.getAttribute("dir") === "rtl";
            const titleStr = isArabic ? "تسجيل الخروج" : "Log Out";
            const msgStr = isArabic ? "هل أنت متأكد أنك تريد تسجيل الخروج؟" : "Are you sure you want to logout?";
            window.showCustomModal({
                title: titleStr,
                message: msgStr,
                type: "warning",
                icon: "logout",
                buttons: [
                    { text: "Cancel", style: "secondary" },
                    { text: "Log Out", style: "danger", onClick: () => {
                        localStorage.removeItem("user");
                        window.location.href = "../auth/login.html";
                    }}
                ]
            });
        });
    }

    const rtlToggle = document.getElementById("rtlToggle");
    if (rtlToggle) {
        rtlToggle.addEventListener("click", () => {
            const htmlEl = document.documentElement;
            const currentDir = htmlEl.getAttribute("dir") || "ltr";
            const targetLang = (currentDir === "ltr") ? "ar" : "en";
            applyTranslation(targetLang);
            if (activeItems && activeItems.length > 0 && activeSession) {
                renderCurrentQuestion();
            }
        });
    }

    const startAssessmentBtn = document.getElementById("startAssessmentBtn");
    if (startAssessmentBtn) {
        startAssessmentBtn.onclick = () => {
            const bIdx = (currentAttempt && typeof currentAttempt.currentBatteryIndex === 'number') ? currentAttempt.currentBatteryIndex : 0;
            openPreBatteryInstructions(bIdx);
        };
    }

    const beginBatteryBtn = document.getElementById("beginBatteryBtn");
    if (beginBatteryBtn) {
        beginBatteryBtn.onclick = startActiveBatterySession;
    }

    const prevBtn = document.getElementById("prevQuestionBtn");
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentItemIndex > 0) {
                recordItemTime(currentItemIndex);
                currentItemIndex--;
                renderCurrentQuestion();
            }
        });
    }

    const nextBtn = document.getElementById("nextQuestionBtn");
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (currentItemIndex < activeItems.length - 1) {
                recordItemTime(currentItemIndex);
                currentItemIndex++;
                renderCurrentQuestion();
            }
        });
    }

    const submitBtn = document.getElementById("submitBatteryBtn");
    if (submitBtn) {
        submitBtn.addEventListener("click", () => {
            const isArabic = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
            const total = activeItems ? activeItems.length : 0;

            const answeredQuestions = [];
            const passedQuestions = [];

            if (activeItems && activeItems.length > 0) {
                activeItems.forEach((item, idx) => {
                    const qNum = idx + 1;
                    if (isQuestionSolved(idx)) {
                        answeredQuestions.push(qNum);
                    } else {
                        passedQuestions.push(qNum);
                    }
                });
            }

            const sequenceIdx = (activeSession && activeSession.sequenceOrder !== undefined) 
                ? activeSession.sequenceOrder 
                : 0;
            const isEmp = (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
            const batteryType = (activeSession && activeSession.batteryType) 
                || (isEmp 
                    ? (sequenceIdx === 0 ? "PQ10" : sequenceIdx === 1 ? "SJT" : "GCAT")
                    : (sequenceIdx === 0 ? "PQ10" : sequenceIdx === 1 ? "SJT" : sequenceIdx === 2 ? "DERAILERS" : "GCAT"));
            const isSjt = (batteryType && batteryType.toUpperCase() === 'SJT') || sequenceIdx === 1;

            if (isSjt) {
                // Specialized calm, non-alarmist send card for SJT (answering all questions is optional)
                const titleStr = isArabic 
                    ? (isEmp ? "تأكيد إرسال حكم المواقف القيادية (SJT)" : "تأكيد إرسال اختبار حكم المواقف (SJT)")
                    : "Confirm Situational Judgment (SJT) Submission";
                
                const promptText = isArabic 
                    ? "هل ترغب في إنهاء هذا القسم وإرسال استجاباتك؟ سيتم حفظ واعتماد السيناريوهات التي قمت بترتيبها، ولا يُشترط الإجابة على جميع المواقف."
                    : "Are you ready to finalize and submit this section? All scenarios you have arranged will be recorded and scored. Answering all scenarios is not required.";

                const clickToJumpNotice = isArabic ? "انقر على رقم الموقف لمراجعته" : "Click scenario number to review";
                const answeredLabel = isArabic ? "السيناريوهات المكتملة" : "Completed Scenarios";
                const optionalLabel = isArabic ? "سيناريوهات متبقية (اختيارية)" : "Remaining Scenarios (Optional)";

                const msgHtml = `
                    <div class="space-y-3.5 ${isArabic ? 'text-right' : 'text-left'}" dir="${isArabic ? 'rtl' : 'ltr'}">
                        <p class="text-xs text-slate-600 text-center font-medium leading-relaxed">
                            ${promptText}
                        </p>

                        <!-- SJT Clean Status Card (No alarming red cards) -->
                        <div class="bg-teal-50/70 border border-teal-200 rounded-xl p-4 shadow-2xs text-center space-y-2.5">
                            <div class="flex items-center justify-between text-xs font-bold text-teal-900">
                                <span class="flex items-center gap-1.5">
                                    <span class="material-symbols-outlined text-base text-teal-700">task_alt</span>
                                    ${answeredLabel}
                                </span>
                                <span class="text-sm font-black text-teal-800">${answeredQuestions.length} / ${total}</span>
                            </div>
                            <div class="w-full bg-slate-200/80 rounded-full h-2.5 overflow-hidden">
                                <div class="bg-teal-600 h-2.5 rounded-full transition-all duration-300" style="width: ${total > 0 ? Math.round((answeredQuestions.length / total) * 100) : 0}%"></div>
                            </div>
                            <div class="flex items-center justify-between text-[11px] text-slate-600 font-medium">
                                <span>${isArabic ? `${answeredQuestions.length} سيناريو تم ترتيبه` : `${answeredQuestions.length} arranged`}</span>
                                <span class="text-slate-500">${isArabic ? `${passedQuestions.length} متبقية (اختيارية)` : `${passedQuestions.length} optional remaining`}</span>
                            </div>
                        </div>

                        <!-- Arranged Scenarios Breakdown -->
                        ${answeredQuestions.length > 0 ? `
                            <div class="space-y-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-xs font-bold text-slate-800 flex items-center gap-1">
                                        <span class="material-symbols-outlined text-sm text-emerald-600">check_circle</span>
                                        ${isArabic ? 'السيناريوهات التي قمت بترتيبها' : 'Arranged Scenarios'} (${answeredQuestions.length}):
                                    </span>
                                    <span class="text-[10px] text-slate-500 font-medium">${clickToJumpNotice}</span>
                                </div>
                                <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-1.5 max-h-32 overflow-y-auto p-1.5 bg-white rounded-lg border border-slate-200">
                                    ${answeredQuestions.map(q => `<button type="button" class="jump-to-q h-8 flex items-center justify-center rounded-lg text-xs font-bold bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-600 hover:text-white transition-all shadow-2xs cursor-pointer active:scale-95" data-target="${q - 1}" title="${isArabic ? 'الانتقال إلى الموقف' : 'Go to scenario'} ${q}">${q}</button>`).join("")}
                                </div>
                            </div>
                        ` : ''}

                        <!-- Optional Remaining Scenarios (Neutral calm tone, NOT red error) -->
                        ${passedQuestions.length > 0 ? `
                            <div class="space-y-2 bg-slate-50/60 border border-dashed border-slate-300 rounded-xl p-3">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-xs font-medium text-slate-700 flex items-center gap-1">
                                        <span class="material-symbols-outlined text-sm text-slate-500">tune</span>
                                        ${optionalLabel} (${passedQuestions.length}):
                                    </span>
                                    <span class="text-[10px] text-slate-400 font-medium">${clickToJumpNotice}</span>
                                </div>
                                <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-1.5 max-h-32 overflow-y-auto p-1.5 bg-white/80 rounded-lg border border-slate-200">
                                    ${passedQuestions.map(q => `<button type="button" class="jump-to-q h-8 flex items-center justify-center rounded-lg text-xs font-medium bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition-all shadow-2xs cursor-pointer active:scale-95" data-target="${q - 1}" title="${isArabic ? 'الانتقال إلى الموقف' : 'Go to scenario'} ${q}">${q}</button>`).join("")}
                                </div>
                                <p class="text-[11px] text-slate-500 text-center font-normal pt-1">
                                    ${isArabic ? 'يمكنك تسليم الاختبار مباشرة بالضغط على «إرسال»، أو النقر على أي موقف إذا كنت ترغب في ترتيبه.' : 'You can submit immediately by clicking «Submit», or click any scenario to arrange it.'}
                                </p>
                            </div>
                        ` : `
                            <div class="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5">
                                <span class="material-symbols-outlined text-base">check_circle</span>
                                ${isArabic ? `رائع! لقد قمت بترتيب جميع المواقف (${total} من ${total})` : `Great! You have arranged all scenarios (${total} of ${total}).`}
                            </div>
                        `}
                    </div>
                `;

                window.showCustomModal({
                    title: titleStr,
                    htmlContent: msgHtml,
                    type: "info",
                    icon: "assignment_turned_in",
                    maxWidth: "max-w-lg",
                    buttons: [
                        { text: isArabic ? "العودة للاختبار" : "Cancel", style: "secondary" },
                        { text: isArabic ? "إرسال" : "Submit", style: "primary", onClick: () => {
                            recordItemTime(currentItemIndex);
                            submitActiveBattery();
                        }}
                    ]
                });
            } else {
                // Standard validation modal for other batteries (PQ10, Derailers, GCAT)
                const titleStr = isArabic ? "تأكيد الإرسال" : "Confirm Submission";
                
                const promptText = isArabic 
                    ? "هل أنت متأكد أنك تريد إنهاء وإرسال هذا الاختبار؟ لا يمكنك العودة إلى هذه الأسئلة بعد الإرسال."
                    : "Are you sure you want to finalize and submit this battery? You cannot return to these questions after submitting.";

                const answeredLabel = isArabic ? "الأسئلة المجاب عنها" : "Answered Questions";
                const passedLabel = isArabic ? "الأسئلة التي تم تجاوزها" : "Passed / Skipped Questions";
                const ofTotal = isArabic ? `من إجمالي ${total}` : `of ${total} total`;
                const clickToJumpNotice = isArabic ? "انقر على رقم السؤال للعودة إليه" : "Click question number to go to it";
                const allAnsweredNotice = isArabic 
                    ? `رائع! لقد قمت بالإجابة على جميع الأسئلة (${total} من ${total})` 
                    : `Great! You have answered all questions (${total} of ${total}).`;
                const noneAnsweredNotice = isArabic ? "لم تتم الإجابة على أي سؤال بعد." : "No questions answered yet.";

                const msgHtml = `
                    <div class="space-y-3.5 ${isArabic ? 'text-right' : 'text-left'}" dir="${isArabic ? 'rtl' : 'ltr'}">
                        <p class="text-xs text-slate-600 text-center font-medium">
                            ${promptText}
                        </p>

                        <!-- Summary Cards -->
                        <div class="grid grid-cols-2 gap-2.5 text-center">
                            <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 shadow-2xs">
                                <span class="text-[11px] font-bold text-emerald-800 block">${answeredLabel}</span>
                                <span class="text-2xl font-black text-emerald-700 block my-0.5">${answeredQuestions.length}</span>
                                <span class="text-[10px] text-emerald-600 font-medium block">${ofTotal}</span>
                            </div>
                            <div class="bg-rose-50 border border-rose-200 rounded-xl p-3 shadow-2xs">
                                <span class="text-[11px] font-bold text-rose-800 block">${passedLabel}</span>
                                <span class="text-2xl font-black text-rose-700 block my-0.5">${passedQuestions.length}</span>
                                <span class="text-[10px] text-rose-600 font-medium block">${ofTotal}</span>
                            </div>
                        </div>

                        <!-- Passed Questions Breakdown -->
                        ${passedQuestions.length > 0 ? `
                            <div class="space-y-2 bg-rose-50/50 border border-rose-200 rounded-xl p-3">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-xs font-bold text-rose-800 flex items-center gap-1">
                                        <span class="material-symbols-outlined text-sm text-rose-600">error</span>
                                        ${passedLabel} (${passedQuestions.length}):
                                    </span>
                                    <span class="text-[10px] text-slate-500 font-medium">${clickToJumpNotice}</span>
                                </div>
                                <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-1.5 max-h-36 overflow-y-auto p-1.5 bg-white/80 rounded-lg border border-rose-200">
                                    ${passedQuestions.map(q => `<button type="button" class="jump-to-q h-8 flex items-center justify-center rounded-lg text-xs font-bold bg-rose-50 border border-rose-300 text-rose-700 hover:bg-rose-600 hover:text-white transition-all shadow-2xs cursor-pointer active:scale-95" data-target="${q - 1}" title="${isArabic ? 'الانتقال إلى السؤال' : 'Go to question'} ${q}">${q}</button>`).join("")}
                                </div>
                            </div>
                        ` : `
                            <div class="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5">
                                <span class="material-symbols-outlined text-base">check_circle</span>
                                ${allAnsweredNotice}
                            </div>
                        `}

                        <!-- Answered Questions Breakdown -->
                        <div class="space-y-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-bold text-slate-800 flex items-center gap-1">
                                    <span class="material-symbols-outlined text-sm text-slate-600">check_circle</span>
                                    ${answeredLabel} (${answeredQuestions.length}):
                                </span>
                                <span class="text-[10px] text-slate-500 font-medium">${clickToJumpNotice}</span>
                            </div>
                            <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-1.5 max-h-36 overflow-y-auto p-1.5 bg-white/80 rounded-lg border border-slate-200">
                                ${answeredQuestions.length > 0 ? answeredQuestions.map(q => `<button type="button" class="jump-to-q h-8 flex items-center justify-center rounded-lg text-xs font-bold bg-slate-50 border border-slate-300 text-slate-800 hover:bg-black hover:text-white transition-all shadow-2xs cursor-pointer active:scale-95" data-target="${q - 1}" title="${isArabic ? 'الانتقال إلى السؤال' : 'Go to question'} ${q}">${q}</button>`).join("") : `<div class="col-span-full text-center py-2 text-xs text-slate-400">${noneAnsweredNotice}</div>`}
                            </div>
                        </div>
                    </div>
                `;
                
                window.showCustomModal({
                    title: titleStr,
                    htmlContent: msgHtml,
                    type: passedQuestions.length > 0 ? "warning" : "success",
                    icon: passedQuestions.length > 0 ? "assignment_late" : "task_alt",
                    maxWidth: "max-w-lg",
                    buttons: [
                        { text: "Cancel", style: "secondary" },
                        { text: "Submit", style: "primary", onClick: () => {
                            recordItemTime(currentItemIndex);
                            submitActiveBattery();
                        }}
                    ]
                });
            }

            // Attach jump-to-question click listeners
            setTimeout(() => {
                document.querySelectorAll("#customModalMessage .jump-to-q").forEach(btn => {
                    btn.onclick = () => {
                        const targetIdx = parseInt(btn.getAttribute("data-target"), 10);
                        if (!isNaN(targetIdx) && targetIdx >= 0 && targetIdx < activeItems.length) {
                            closeCustomModal();
                            recordItemTime(currentItemIndex);
                            currentItemIndex = targetIdx;
                            renderCurrentQuestion();
                        }
                    };
                });
            }, 50);
        });
    }
}

// View Management
function showView(viewId) {
    // Alias view-pending-portal to view-onboarding if view-pending-portal element doesn't exist
    if (viewId === "view-pending-portal" && !document.getElementById("view-pending-portal")) {
        viewId = "view-onboarding";
    }

    const views = [
        "view-loading",
        "view-empty",
        "view-onboarding",
        "view-pending-portal",
        "view-instructions",
        "view-active-test",
        "view-complete"
    ];
    views.forEach(v => {
        const el = document.getElementById(v);
        if (el) el.classList.add("hidden");
    });

    const activeEl = document.getElementById(viewId);
    if (activeEl) activeEl.classList.remove("hidden");

    // Toggle Sidebars & Sections
    const mainSidebar = document.getElementById("mainSidebar") || document.getElementById("dashboardSidebar");
    const testSidebar = document.getElementById("testSidebar");
    const instructionsSidebar = document.getElementById("instructionsSidebar");
    const historySection = document.getElementById("historySection");
    const mainContentArea = document.getElementById("mainContentArea");

    // ALWAYS show sidebars to maintain the 3-column structural layout
    if (mainSidebar) mainSidebar.classList.remove("hidden");
    if (instructionsSidebar) instructionsSidebar.classList.add("hidden");
    
    if (testSidebar) {
        testSidebar.classList.remove("hidden");
        testSidebar.style.display = "block"; 
    }

    // Hide history only during active test or instructions
    if (historySection) {
        if (viewId === "view-instructions" || viewId === "view-active-test") {
            historySection.classList.add("hidden");
        } else {
            historySection.classList.remove("hidden");
        }
    }

    if (mainContentArea) {
        mainContentArea.classList.add("flex-1");
    }
}

// Load Assessment State
async function loadAssessmentState() {
    showView("view-loading");

    const urlParams = new URLSearchParams(window.location.search);
    const queryToken = urlParams.get("token");

    try {
        let attempt = null;
        if (queryToken) {
            const res = await fetch(`${API_BASE}/api/attempts/${queryToken}`, {
                headers: getAuthHeader()
            });
            if (res.ok) {
                attempt = await res.json();
            }
        }

        if (!attempt) {
            try {
                const res = await fetch(`${API_BASE}/api/attempts/me/pending`, {
                    headers: getAuthHeader()
                });
                if (res.ok && res.status === 200) {
                    attempt = await res.json().catch(() => null);
                }
            } catch (pendingErr) {
                console.debug("No pending assessment attempt assigned.");
            }
        }

        // If no pending attempt exists, check history for the latest completed assessment
        if (!attempt) {
            try {
                const hRes = await fetch(`${API_BASE}/api/attempts/me/history`, {
                    headers: getAuthHeader()
                });
                if (hRes.ok && hRes.status === 200) {
                    const history = await hRes.json().catch(() => null);
                    if (Array.isArray(history) && history.length > 0) {
                        attempt = history[0];
                    }
                }
            } catch (hErr) {
                console.debug("No history attempts found.");
            }
        }

        if (!attempt) {
            updateTestSidebar(null); // Force the sidebar into the empty state
            showView("view-empty");
            return;
        }

        currentAttempt = attempt;
        handleAttemptState(attempt);

    } catch (err) {
        console.error("Error loading assessment:", err);
        updateTestSidebar(null);
        showView("view-empty");
    }
}

// Handle Attempt State
function handleAttemptState(attempt) {
    if (attempt.state === "ALL_SUBMITTED" || attempt.state === "SCORED") {
        showCompletedAssessmentView(attempt);
        return;
    }

    if (attempt.state === "INIT") {
        showPendingPortal(attempt);
        return;
    }

    if (attempt.state === "IN_PROGRESS") {
        const currentIndex = attempt.currentBatteryIndex || 0;
        const currentSession = attempt.batterySessions.find(s => s.sequenceOrder === currentIndex);
        
        if (currentSession && currentSession.state === "IN_PROGRESS") {
            // Already started active battery
            activeSession = currentSession;
            resumeActiveBattery(currentSession);
        } else {
            openPreBatteryInstructions(currentIndex);
        }
    }
}

// Show Pending Portal View
function showPendingPortal(attempt) {
    updateTestSidebar(attempt);
    showView("view-pending-portal");
    updateBatteryCardStates(attempt);
    applyCurrentTranslation();
}

function updateOnboardingLanguage(isAr) {
    const isEmp = currentAttempt && currentAttempt.examType === 'EMPLOYMENT';
    const obBadge = document.getElementById("onboardingBadge");
    if (obBadge) obBadge.textContent = isAr 
        ? (isEmp ? "اختبار التوظيف والجاهزية المهنية" : "تقييم الكفاءات القيادية")
        : (isEmp ? "Employment & Professional Readiness Assessment" : "Leadership Competency Assessment");

    const obTitle = document.getElementById("onboardingAssessmentTitle");
    if (obTitle) obTitle.textContent = isAr 
        ? (isEmp ? "اختبار التوظيف والجاهزية" : "تقييم القيادة التنفيذية")
        : (isEmp ? "Employment Assessment" : "Executive Leadership Assessment");

    const obSub = document.getElementById("onboardingSubtitle");
    if (obSub) obSub.textContent = isAr 
        ? (isEmp ? "تقييم شامل للكفاءات السلوكية، حكم المواقف، والقدرات المعرفية (65 دقيقة)" : "التقييم السيكومتري الشامل للكفاءات القيادية والقدرات المعرفية")
        : (isEmp ? "Comprehensive evaluation of workplace competencies, situational judgment, and cognitive abilities (65 mins)" : "Comprehensive psychometric evaluation of leadership competencies and cognitive abilities");

    const obTime = document.getElementById("onboardingTotalTime");
    if (obTime) obTime.textContent = isAr 
        ? (isEmp ? "65 دقيقة" : "90 دقيقة")
        : (isEmp ? "65 Minutes" : "90 Minutes");

    const warnTitle = document.getElementById("warningBlockTitle");
    if (warnTitle) warnTitle.textContent = isAr ? "قاعدة نزاهة التقييم:" : "Assessment Integrity Rule:";

    const warnDesc = document.getElementById("warningBlockDesc");
    if (warnDesc) warnDesc.textContent = isAr 
        ? (isEmp 
            ? "يجب إكمال هذا التقييم في جلسة متواصلة واحدة. بمجرد البدء، لا يمكن إيقاف المؤقت أو العودة إلى الأقسام السابقة. تأكد من تخصيص 65 دقيقة دون مقاطعة."
            : "يجب إكمال هذا التقييم في جلسة متواصلة واحدة. بمجرد البدء، لا يمكن إيقاف المؤقت أو العودة إلى الأقسام السابقة. تأكد من تخصيص 90 دقيقة دون مقاطعة.")
        : (isEmp 
            ? "This assessment must be completed in a single continuous session. Once started, the timer cannot be paused and previous sections cannot be revisited. Ensure you allocate 65 uninterrupted minutes."
            : "This assessment must be completed in a single continuous session. Once started, the timer cannot be paused and previous sections cannot be revisited. Ensure you allocate 90 uninterrupted minutes.");

    const startBtn = document.getElementById("startAssessmentBtn");
    if (startBtn) {
        const textSpan = startBtn.querySelector("span:not(.material-symbols-outlined)");
        const iconSpan = startBtn.querySelector(".material-symbols-outlined");
        if (textSpan) textSpan.textContent = isAr ? "ابدأ التقييم" : "Start Assessment";
        if (iconSpan) iconSpan.textContent = isAr ? "arrow_back" : "arrow_forward";
    }

    updateBatteryCardStates(currentAttempt);
}

function updateBatteryCardStates(attempt) {
    const isArabic = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
    const currentIndex = (attempt && typeof attempt.currentBatteryIndex === 'number') ? attempt.currentBatteryIndex : 0;
    const isEmp = attempt && attempt.examType === 'EMPLOYMENT';
    
    const cardDataPsychometric = [
        {
            titleEn: "01 • Personality Assessment",
            titleAr: "01 • اختبار الشخصية",
            descEn: "140 Items • 40 Minutes • Likert Scale",
            descAr: "140 سؤالاً • 40 دقيقة • مقياس ليكرت"
        },
        {
            titleEn: "02 • Situational Judgment Test (SJT)",
            titleAr: "02 • اختبار الحكم على المواقف",
            descEn: "16 Items • 45 Minutes • Option Ranking (4)",
            descAr: "16 سؤالاً • 45 دقيقة • ترتيب الخيارات (4)"
        },
        {
            titleEn: "03 • Derailers Assessment",
            titleAr: "03 • اختبار السلوكيات المعطلة",
            descEn: "60 Items • 20 Minutes • Likert Scale",
            descAr: "60 سؤالاً • 20 دقيقة • مقياس ليكرت"
        },
        {
            titleEn: "04 • Cognitive Abilities Test",
            titleAr: "04 • اختبار القدرات المعرفية",
            descEn: "42 Items • 20 Minutes • Multiple Choice (MCQ)",
            descAr: "42 سؤالاً • 20 دقيقة • اختيار من متعدد"
        }
    ];

    const cardDataEmployment = [
        {
            titleEn: "01 • Workplace Competencies (PQ10)",
            titleAr: "01 • الكفاءات المهنية (PQ10)",
            descEn: "40 Items • 20 Minutes • Likert Scale (30%)",
            descAr: "40 سؤالاً • 20 دقيقة • مقياس ليكرت (30%)"
        },
        {
            titleEn: "02 • Situational Judgment Test (SJT)",
            titleAr: "02 • حكم المواقف القيادية (SJT)",
            descEn: "10 Scenarios • 30 Minutes • Option Ranking (30%)",
            descAr: "10 سيناريوهات • 30 دقيقة • ترتيب الخيارات (30%)"
        },
        {
            titleEn: "03 • Cognitive Abilities Test (GCAT)",
            titleAr: "03 • اختبار القدرات المعرفية (GCAT)",
            descEn: "30 Items • 15 Minutes • MCQ (40%)",
            descAr: "30 سؤالاً • 15 دقيقة • اختيار من متعدد (40%)"
        }
    ];

    const cardData = isEmp ? cardDataEmployment : cardDataPsychometric;
    const totalBatteries = isEmp ? 3 : 4;

    for (let i = 0; i < 4; i++) {
        const card = document.getElementById(`card-battery-${i}`);
        if (!card) continue;

        if (i >= totalBatteries) {
            card.classList.add("hidden");
            continue;
        } else {
            card.classList.remove("hidden");
        }
        
        const titleEl = document.getElementById(`card-title-${i}`);
        if (titleEl) titleEl.textContent = isArabic ? cardData[i].titleAr : cardData[i].titleEn;

        const descEl = document.getElementById(`card-desc-${i}`);
        if (descEl) descEl.textContent = isArabic ? cardData[i].descAr : cardData[i].descEn;

        const badge = card.querySelector(".battery-badge");
        if (i < currentIndex) {
            if (badge) {
                badge.textContent = isArabic ? "مكتمل" : "COMPLETED";
                badge.className = "battery-badge text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500";
            }
        } else if (i === currentIndex) {
            if (badge) {
                const isInit = !attempt || attempt.state === "INIT";
                badge.textContent = isArabic 
                    ? (isInit ? "جاهز للبدء" : "قيد التقدم")
                    : (isInit ? "READY TO START" : "IN PROGRESS");
                badge.className = "battery-badge text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-primary border border-primary/20";
            }
        } else {
            if (badge) {
                badge.textContent = isArabic ? "مغلق" : "LOCKED";
                badge.className = "battery-badge text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-400";
            }
        }
    }
}

// Pre-Battery Instructions Screen
function openPreBatteryInstructions(batteryIndex, isIntermission = false) {
    window.currentPreBatteryIdx = batteryIndex;
    window.currentPreBatteryIsIntermission = isIntermission;

    if (intermissionTimerInterval) {
        clearInterval(intermissionTimerInterval);
        intermissionTimerInterval = null;
    }

    const htmlDir = document.documentElement.getAttribute("dir") || document.documentElement.dir || "rtl";
    const isArabic = htmlDir !== "ltr";
    const isEmp = (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
    const currentSession = (currentAttempt && currentAttempt.batterySessions) 
        ? currentAttempt.batterySessions.find(s => s.sequenceOrder === batteryIndex) 
        : null;
    const meta = getBatteryMetadata(batteryIndex, currentAttempt, currentSession);

    const totalParts = (currentAttempt && currentAttempt.batterySessions && currentAttempt.batterySessions.length > 0)
        ? currentAttempt.batterySessions.length
        : (isEmp ? 3 : 4);

    const instPartEl = document.getElementById("instPartNumber");
    if (instPartEl) {
        instPartEl.textContent = isArabic ? `الجزء ${batteryIndex + 1} من ${totalParts}` : `Part ${batteryIndex + 1} of ${totalParts}`;
    }

    const instTitleEl = document.getElementById("instBatteryTitle");
    if (instTitleEl) instTitleEl.textContent = isArabic ? (meta.nameAr || meta.name) : meta.name;

    const instArabicTitleEl = document.getElementById("instBatteryArabicTitle");
    if (instArabicTitleEl) {
        if (isArabic) {
            instArabicTitleEl.classList.add("hidden");
        } else {
            instArabicTitleEl.classList.remove("hidden");
            instArabicTitleEl.textContent = meta.nameAr || "";
        }
    }

    const instItemCountEl = document.getElementById("instItemCount");
    if (instItemCountEl) instItemCountEl.textContent = isArabic ? (meta.itemCountAr || `${meta.itemsCount} سؤالاً`) : `${meta.itemsCount} Items`;

    const instTimeLimitEl = document.getElementById("instTimeLimit");
    if (instTimeLimitEl) instTimeLimitEl.textContent = isArabic ? (meta.timeLimitAr || meta.timeLimit) : meta.timeLimit;

    const instFormatTypeEl = document.getElementById("instFormatType");
    if (instFormatTypeEl) instFormatTypeEl.textContent = isArabic ? (meta.formatAr || meta.format) : meta.format;

    const lblTotalItems = document.getElementById("lblTotalItems");
    if (lblTotalItems) lblTotalItems.textContent = isArabic ? "عدد الأسئلة" : "TOTAL ITEMS";

    const lblTimeAllowed = document.getElementById("lblTimeAllowed");
    if (lblTimeAllowed) lblTimeAllowed.textContent = isArabic ? "الوقت المسموح" : "TIME ALLOWED";

    const lblType = document.getElementById("lblType");
    if (lblType) lblType.textContent = isArabic ? "نوع الأسئلة" : "TYPE";

    const instHeading = document.getElementById("instHeading");
    if (instHeading) {
        instHeading.textContent = isArabic ? "تعليمات هامة:" : "Important Instructions:";
        instHeading.style.textAlign = isArabic ? "right" : "left";
    }

    const instContainer = document.getElementById("instContainer");
    if (instContainer) {
        instContainer.setAttribute("dir", isArabic ? "rtl" : "ltr");
        instContainer.style.direction = isArabic ? "rtl" : "ltr";
        instContainer.style.textAlign = isArabic ? "right" : "left";
        instContainer.className = `space-y-3 text-xs text-on-surface-variant leading-relaxed ${isArabic ? "text-right" : "text-left"}`;
    }

    const listEl = document.getElementById("instBulletList");
    if (listEl) {
        const bullets = isArabic ? (meta.instructionsAr || meta.instructions) : meta.instructions;
        listEl.innerHTML = bullets.map(b => `<li>${b}</li>`).join("");
        listEl.setAttribute("dir", isArabic ? "rtl" : "ltr");
        listEl.style.direction = isArabic ? "rtl" : "ltr";
        listEl.style.textAlign = isArabic ? "right" : "left";
        listEl.className = `space-y-2 list-disc ${isArabic ? "pr-5 pl-0 text-right" : "pl-5 pr-0 text-left"}`;
    }

    const beginBtnText = document.getElementById("beginBatteryBtnText");
    if (beginBtnText) beginBtnText.textContent = isArabic ? "أفهم ذلك • ابدأ الاختبار" : "I Understand • Begin Test";

    const intermissionBlock = document.getElementById("instIntermissionBlock");
    const intermissionSecs = document.getElementById("instIntermissionSecs");
    const intermissionBar = document.getElementById("instIntermissionBar");

    if (isIntermission && intermissionBlock) {
        intermissionBlock.classList.remove("hidden");
        let remaining = 60;
        if (intermissionSecs) intermissionSecs.textContent = remaining;
        if (intermissionBar) {
            intermissionBar.style.width = "100%";
            intermissionBar.style.transition = "width 1s linear";
        }

        intermissionTimerInterval = setInterval(() => {
            remaining--;
            if (intermissionSecs) intermissionSecs.textContent = remaining;
            if (intermissionBar) intermissionBar.style.width = `${(remaining / 60) * 100}%`;

            if (remaining <= 0) {
                clearInterval(intermissionTimerInterval);
                intermissionTimerInterval = null;
                // Auto-advance by force into the next battery!
                startActiveBatterySession();
            }
        }, 1000);
    } else if (intermissionBlock) {
        intermissionBlock.classList.add("hidden");
    }

    if (currentAttempt && currentAttempt.state === "INIT") {
        currentAttempt.state = "IN_PROGRESS";
    }

    updateTestSidebar(currentAttempt);
    showView("view-instructions");
    applyCurrentTranslation();
}

// Start / Unlock Battery
async function startActiveBatterySession() {
    if (intermissionTimerInterval) {
        clearInterval(intermissionTimerInterval);
        intermissionTimerInterval = null;
    }
    const intermissionBlock = document.getElementById("instIntermissionBlock");
    if (intermissionBlock) intermissionBlock.classList.add("hidden");

    showView("view-loading");

    try {
        if (currentAttempt.state === "INIT") {
            const res = await fetch(`${API_BASE}/api/attempts/${currentAttempt.attemptToken}/start`, {
                method: "POST",
                headers: getAuthHeader()
            });
            if (!res.ok) throw new Error("Failed to start attempt");
            currentAttempt = await res.json();
        }

        const currentIndex = currentAttempt.currentBatteryIndex || 0;
        activeSession = currentAttempt.batterySessions.find(s => s.sequenceOrder === currentIndex);
        
        await fetchAndRenderBatteryItems(activeSession);

    } catch (err) {
        console.error("Error starting battery session:", err);
        window.showCustomModal({title: 'Error', message: 'Failed to start assessment battery. Please try again.', type: 'danger', icon: 'error'});
        showView("view-instructions");
    }
}

async function resumeActiveBattery(session) {
    showView("view-loading");
    await fetchAndRenderBatteryItems(session);
}

// Fetch Items for Active Battery
async function fetchAndRenderBatteryItems(session) {
    try {
        const res = await fetch(`${API_BASE}/api/attempts/battery-sessions/${session.id}/items`, {
            headers: getAuthHeader()
        });
        if (!res.ok) throw new Error("Failed to fetch sanitized items");

        activeItems = await res.json();
        currentItemIndex = 0;
        responsesMap = {};
        questionReachedState = {};
        itemStartTimes = {};

        // For SJT, pre-populate default order so accepting default without swapping is safely recorded
        if (session.sequenceOrder === 1 || (session.batteryType && session.batteryType.toUpperCase() === 'SJT')) {
            if (activeItems.length > 0) {
                questionReachedState[activeItems[0].id] = true;
            }
            activeItems.forEach(item => {
                if (item.options && Array.isArray(item.options)) {
                    responsesMap[item.id] = {
                        rankingOrder: item.options.map(o => o.optionKey),
                        responseTimeMs: 0
                    };
                }
            });
        }

        // Setup battery header
        const isArabic = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
        const meta = getBatteryMetadata(session.sequenceOrder, currentAttempt, session);
        const badgeEl = document.getElementById("activeBatteryBadge");
        if (badgeEl) badgeEl.textContent = isArabic ? (meta.badgeAr || meta.badge) : meta.badge;
        const titleEl = document.getElementById("activeBatteryTitle");
        if (titleEl) titleEl.textContent = isArabic ? meta.nameAr : meta.name;

        // Perform initial heartbeat to get server timer
        await sendHeartbeat();

        // Start countdown and heartbeat intervals
        startCountdownTimer();
        startHeartbeatSync();

        updateTestSidebar(currentAttempt);
        showView("view-active-test");
        renderCurrentQuestion();

    } catch (err) {
        console.error("Error fetching items:", err);
        window.showCustomModal({title: 'Error', message: 'Failed to load test items.', type: 'danger', icon: 'error'});
        showView("view-pending-portal");
    }
}

// Timer & Countdown Management
function startCountdownTimer() {
    if (countdownTimerInterval) clearInterval(countdownTimerInterval);

    updateTimerDisplay();

    countdownTimerInterval = setInterval(() => {
        if (remainingSeconds > 0) {
            remainingSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(countdownTimerInterval);
            handleTimeCutoff();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerDisplay = document.getElementById("timerDisplay");
    const timerContainer = document.getElementById("timerContainer");
    
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    if (timerDisplay) timerDisplay.textContent = formatted;

    if (timerContainer) {
        if (remainingSeconds <= 180) { // Under 3 mins
            timerContainer.classList.add("timer-warning");
        } else {
            timerContainer.classList.remove("timer-warning");
        }
    }
}

function startHeartbeatSync() {
    if (heartbeatInterval) clearInterval(heartbeatInterval);
    heartbeatInterval = setInterval(sendHeartbeat, 10000); // sync every 10s
}

async function sendHeartbeat() {
    if (!activeSession) return;

    const payloadList = Object.keys(responsesMap).map(itemId => ({
        itemId: Number(itemId),
        selectedLikert: responsesMap[itemId].selectedLikert || null,
        rankingOrder: responsesMap[itemId].rankingOrder || null,
        selectedOption: responsesMap[itemId].selectedOption || null,
        responseTimeMs: responsesMap[itemId].responseTimeMs || 0
    }));

    try {
        const res = await fetch(`${API_BASE}/api/attempts/battery-sessions/${activeSession.id}/heartbeat`, {
            method: "POST",
            headers: getAuthHeader(),
            body: JSON.stringify({ responses: payloadList })
        });
        if (res.ok) {
            const data = await res.json();
            remainingSeconds = data.remainingTimeSeconds || 0;
            updateTimerDisplay();
            if (remainingSeconds <= 0) {
                handleTimeCutoff();
            }
        }
    } catch (e) {
        console.warn("Heartbeat sync error:", e);
    }
}

function handleTimeCutoff() {
    if (countdownTimerInterval) clearInterval(countdownTimerInterval);
    if (heartbeatInterval) clearInterval(heartbeatInterval);

    const timeoutOverlay = document.getElementById("overlay-timeout");
    if (timeoutOverlay) timeoutOverlay.classList.remove("hidden");

    setTimeout(() => {
        submitActiveBattery(true);
    }, 2500);
}

// Pagination Bar Helper Functions & State Evaluation
function getPaginationRange(current, total, siblingCount = 1) {
    if (total <= 7) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(current - siblingCount, 1);
    const rightSiblingIndex = Math.min(current + siblingCount, total);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < total - 2;

    const firstPageIndex = 1;
    const lastPageIndex = total;

    // Case 1: No left dots, but right dots
    if (!shouldShowLeftDots && shouldShowRightDots) {
        const leftItemCount = 3 + 2 * siblingCount;
        const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
        return [...leftRange, "...", lastPageIndex];
    }

    // Case 2: No right dots, but left dots
    if (shouldShowLeftDots && !shouldShowRightDots) {
        const rightItemCount = 3 + 2 * siblingCount;
        const rightRange = Array.from({ length: rightItemCount }, (_, i) => total - rightItemCount + 1 + i);
        return [firstPageIndex, "...", ...rightRange];
    }

    // Case 3: Both left and right dots
    if (shouldShowLeftDots && shouldShowRightDots) {
        const middleRange = Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i);
        return [firstPageIndex, "...", ...middleRange, "...", lastPageIndex];
    }

    return Array.from({ length: total }, (_, i) => i + 1);
}

function isQuestionSolved(idx) {
    if (!activeItems || idx < 0 || idx >= activeItems.length) return false;
    const item = activeItems[idx];
    if (!item) return false;

    const sequenceIdx = (activeSession && activeSession.sequenceOrder !== undefined) 
        ? activeSession.sequenceOrder 
        : 0;
    const isEmp = (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
    const batteryType = (activeSession && activeSession.batteryType) 
        || (isEmp 
            ? (sequenceIdx === 0 ? "PQ10" : sequenceIdx === 1 ? "SJT" : "GCAT")
            : (sequenceIdx === 0 ? "PQ10" : sequenceIdx === 1 ? "SJT" : sequenceIdx === 2 ? "DERAILERS" : "GCAT"));

    if (batteryType === "SJT") {
        // Special Rule for the 'Sittions' (Situations) Section:
        // Because proceeding or moving to the next question automatically submits the layout
        // (even in its default state), the Situations question is always considered 'solved/attempted'
        // the moment the user reaches or passes it.
        // Therefore, as soon as the user reaches or leaves the Situations question,
        // its number must immediately update to Black (solved), never staying red.
        if (questionReachedState[item.id]) {
            return true;
        }
        if (idx === currentItemIndex) {
            questionReachedState[item.id] = true;
            return true;
        }
        return false;
    }

    // For Likert Scale batteries (PQ10 & Derailers)
    if (batteryType === "PQ10" || batteryType === "DERAILERS") {
        const resp = responsesMap[item.id];
        return resp && typeof resp.selectedLikert === 'number';
    }

    // For Cognitive (GCAT) MCQ
    if (batteryType === "GCAT") {
        const resp = responsesMap[item.id];
        return resp && typeof resp.selectedOption === 'string' && resp.selectedOption.trim() !== "";
    }

    return false;
}

function renderQuizPagination() {
    const bar = document.getElementById("quizPaginationBar");
    if (!bar || !activeItems || activeItems.length === 0) return;

    const total = activeItems.length;
    const current = currentItemIndex + 1;
    const isArabic = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";

    const prevText = isArabic ? "السابق" : "Previous";
    const nextText = isArabic ? "التالي" : "Next";

    const isFirst = (currentItemIndex === 0);
    const isLast = (currentItemIndex === total - 1);

    const pages = getPaginationRange(current, total, 1);

    let html = `
        <button type="button" 
                class="pagination-prev px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 border-r border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none select-none" 
                ${isFirst ? 'disabled' : ''}
                title="${prevText}">
            <span class="font-bold text-xs">&lt;</span> <span>${prevText}</span>
        </button>
    `;

    pages.forEach(p => {
        if (p === "...") {
            html += `
                <span class="px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-bold text-slate-400 border-r border-slate-300 bg-slate-50 flex items-center justify-center select-none">...</span>
            `;
        } else {
            const idx = p - 1;
            const solved = isQuestionSolved(idx);
            const isCurrent = (idx === currentItemIndex);

            // Color Coding Rules:
            // Red: The question has not been answered or not reached yet (Red number text).
            // Black: The question has been solved / attempted / completed (Black number text).
            const textColor = solved 
                ? "text-black font-bold" 
                : "text-red-600 font-bold";

            const bgClass = isCurrent 
                ? "bg-slate-100 font-black ring-2 ring-inset ring-primary/40 z-10" 
                : "bg-white hover:bg-slate-50";

            html += `
                <button type="button" 
                        class="pagination-page min-w-[36px] sm:min-w-[42px] h-9 sm:h-10 px-2 text-xs sm:text-sm flex items-center justify-center cursor-pointer transition-all select-none border-r border-slate-300 ${bgClass} ${textColor}" 
                        data-page="${p}"
                        title="${isArabic ? 'السؤال' : 'Question'} ${p}: ${solved ? (isArabic ? 'مكتمل' : 'Completed') : (isArabic ? 'غير مكتمل' : 'Unanswered')}">
                    ${p}
                </button>
            `;
        }
    });

    html += `
        <button type="button" 
                class="pagination-next px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none select-none" 
                ${isLast ? 'disabled' : ''}
                title="${nextText}">
            <span>${nextText}</span> <span class="font-bold text-xs">&gt;</span>
        </button>
    `;

    bar.innerHTML = html;

    // Previous Button Action
    const prevBtn = bar.querySelector(".pagination-prev");
    if (prevBtn) {
        prevBtn.onclick = () => {
            if (currentItemIndex > 0) {
                recordItemTime(currentItemIndex);
                currentItemIndex--;
                renderCurrentQuestion();
            }
        };
    }

    // Next Button Action
    const nextBtn = bar.querySelector(".pagination-next");
    if (nextBtn) {
        nextBtn.onclick = () => {
            if (currentItemIndex < activeItems.length - 1) {
                recordItemTime(currentItemIndex);
                currentItemIndex++;
                renderCurrentQuestion();
            }
        };
    }

    // Page Number Jump Actions
    bar.querySelectorAll(".pagination-page").forEach(btn => {
        btn.onclick = () => {
            const page = parseInt(btn.getAttribute("data-page"), 10);
            if (!isNaN(page)) {
                const targetIdx = page - 1;
                if (targetIdx !== currentItemIndex && targetIdx >= 0 && targetIdx < activeItems.length) {
                    recordItemTime(currentItemIndex);
                    currentItemIndex = targetIdx;
                    renderCurrentQuestion();
                }
            }
        };
    });
}

// Render Questions
function renderCurrentQuestion() {
    if (!activeItems || activeItems.length === 0) return;

    const item = activeItems[currentItemIndex];
    itemStartTimes[currentItemIndex] = Date.now();

    // Update Progress
    const total = activeItems.length;
    const currentNum = currentItemIndex + 1;
    const isArabic = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
    
    const progressLabel = document.getElementById("activeProgressLabel");
    if (progressLabel) {
        progressLabel.textContent = isArabic ? `السؤال ${currentNum} من ${total}` : `Question ${currentNum} of ${total}`;
    }

    const activeBatteryTitle = document.getElementById("activeBatteryTitle");
    const activeBatteryBadge = document.getElementById("activeBatteryBadge");
    if (activeSession && typeof activeSession.sequenceOrder === 'number') {
        const meta = getBatteryMetadata(activeSession.sequenceOrder, currentAttempt);
        if (activeBatteryTitle) {
            activeBatteryTitle.textContent = isArabic ? meta.nameAr : meta.name;
        }
        if (activeBatteryBadge) {
            activeBatteryBadge.textContent = isArabic ? (meta.badgeAr || meta.badge) : meta.badge;
        }
    }
    
    const pct = Math.round((currentNum / total) * 100);
    document.getElementById("progressBarFill").style.width = `${pct}%`;

    const container = document.getElementById("questionBody");
    const sequenceIdx = (activeSession && activeSession.sequenceOrder !== undefined) ? activeSession.sequenceOrder : currentItemIndex;
    const isEmp = (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
    const batteryType = (activeSession && activeSession.batteryType) 
        || (isEmp 
            ? (sequenceIdx === 0 ? "PQ10" : sequenceIdx === 1 ? "SJT" : "GCAT")
            : (sequenceIdx === 0 ? "PQ10" : sequenceIdx === 1 ? "SJT" : sequenceIdx === 2 ? "DERAILERS" : "GCAT"));

    // Navigation buttons state
    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");
    const submitBtn = document.getElementById("submitBatteryBtn");

    if (prevBtn) prevBtn.disabled = (currentItemIndex === 0);

    if (currentItemIndex === total - 1) {
        if (nextBtn) nextBtn.classList.add("hidden");
        if (submitBtn) submitBtn.classList.remove("hidden");
    } else {
        if (nextBtn) nextBtn.classList.remove("hidden");
        if (submitBtn) submitBtn.classList.add("hidden");
    }

    if (batteryType === "SJT") {
        questionReachedState[item.id] = true;
    }

    if (batteryType === "PQ10" || batteryType === "DERAILERS") {
        renderLikertQuestion(item, container);
    } else if (batteryType === "SJT") {
        renderSjtRankingQuestion(item, container);
    } else if (batteryType === "GCAT") {
        renderGcatMcqQuestion(item, container);
    } else {
        console.error("Unknown battery type, falling back to Likert.", batteryType);
        renderLikertQuestion(item, container);
    }
    renderQuizPagination();
    applyCurrentTranslation();
}

function recordItemTime(idx) {
    const item = activeItems[idx];
    if (!item) return;
    const start = itemStartTimes[idx] || Date.now();
    const elapsed = Date.now() - start;

    if (!responsesMap[item.id]) {
        responsesMap[item.id] = {};
    }
    responsesMap[item.id].responseTimeMs = (responsesMap[item.id].responseTimeMs || 0) + elapsed;
}

// 1. Likert Scale Question Renderer (PQ10 & Derailers)
function renderLikertQuestion(item, container) {
    const currentVal = responsesMap[item.id]?.selectedLikert || null;
    const isGlobalRtl = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";

    // Survey content is strictly locked in Arabic & RTL:
    // Highest positive option ("موافق بشدة" - 5) is placed on the far right (1st column in RTL),
    // down to lowest option ("غير موافق بشدة" - 1) on the far left (5th column in RTL).
    const scaleLabels = [
        { val: 5, labelAr: "موافق بشدة" },
        { val: 4, labelAr: "موافق" },
        { val: 3, labelAr: "محايد" },
        { val: 2, labelAr: "غير موافق" },
        { val: 1, labelAr: "غير موافق بشدة" }
    ];

    let html = `
        <div class="space-y-4 survey-content" dir="rtl" style="direction: rtl; text-align: right;">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">${isGlobalRtl ? 'العبارة' : 'Statement'} ${currentItemIndex + 1}</span>
            <h2 class="text-xl sm:text-2xl font-bold text-on-surface leading-relaxed arabic-text" dir="rtl" style="direction: rtl; text-align: right;">
                ${item.statementAr || item.statement || ""}
            </h2>
        </div>

        <div class="survey-options-container grid grid-cols-1 sm:grid-cols-5 gap-3 pt-4" dir="rtl" style="direction: rtl;">
    `;

    scaleLabels.forEach(s => {
        const isActive = (currentVal === s.val);
        html += `
            <button type="button" class="likert-btn ${isActive ? 'active' : ''} flex flex-col items-center justify-center p-4 border border-slate-300 rounded-xl transition-all text-center gap-2 cursor-pointer bg-white hover:border-primary/50" data-value="${s.val}">
                <span class="w-6 h-6 rounded-full border-2 border-slate-400 flex items-center justify-center indicator"></span>
                <span class="text-xs font-bold text-slate-800 arabic-text">${s.labelAr}</span>
            </button>
        `;
    });

    html += `</div>`;
    container.innerHTML = html;
    container.setAttribute("dir", "rtl");
    container.style.direction = "rtl";
    container.style.textAlign = "right";

    // Attach Likert Click Handlers
    container.querySelectorAll(".likert-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const val = Number(btn.dataset.value);
            if (!responsesMap[item.id]) responsesMap[item.id] = {};
            responsesMap[item.id].selectedLikert = val;

            container.querySelectorAll(".likert-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderQuizPagination();
        });
    });
}

// 2. SJT Ranking Question Renderer
function renderSjtRankingQuestion(item, container) {
    let options = item.options || [];
    const isGlobalRtl = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
    
    // Check if we already have a saved ranking order for this item
    const savedOrder = responsesMap[item.id]?.rankingOrder;
    if (savedOrder && savedOrder.length === options.length) {
        options = savedOrder.map(k => options.find(o => o.optionKey === k)).filter(Boolean);
    }

    let html = `
        <div class="space-y-3 survey-content" dir="rtl" style="direction: rtl; text-align: right;">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">${isGlobalRtl ? 'الموقف' : 'Scenario'} ${currentItemIndex + 1}</span>
            <h2 class="text-lg sm:text-xl font-bold text-on-surface leading-tight arabic-text" dir="rtl">${item.titleAr || ""}</h2>
            <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 leading-relaxed arabic-text" dir="rtl">
                ${item.narrativeAr || ""}
            </div>
            ${item.scenarioImageUrl ? `<img src="${item.scenarioImageUrl}" class="max-h-60 rounded-xl object-contain mx-auto my-2 border border-slate-200">` : ''}
        </div>

        <div class="space-y-2 pt-2 survey-options-container" dir="rtl" style="direction: rtl;">
            <div class="flex justify-between items-center px-2 text-xs font-bold text-slate-500" dir="rtl">
                <span class="text-emerald-700 flex items-center gap-1.5"><span class="material-symbols-outlined text-sm">north</span> ${isGlobalRtl ? 'الإجراء الأكثر فعالية (الترتيب 1)' : 'Most Effective Action (Rank 1)'}</span>
                <span class="text-slate-400 flex items-center gap-1"><span class="material-symbols-outlined text-sm">drag_indicator</span> ${isGlobalRtl ? 'اسحب الإجراءات لإعادة ترتيبها' : 'Drag to reorder actions'}</span>
            </div>

            <div id="sjtOptionsList" class="space-y-2.5">
    `;

    options.forEach((opt, idx) => {
        html += `
            <div class="sjt-option-card flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs hover:border-slate-300 hover:shadow-sm transition-all gap-3 cursor-grab active:cursor-grabbing select-none" draggable="true" data-index="${idx}" data-key="${opt.optionKey}" dir="rtl">
                <div class="flex items-center gap-3 min-w-0 flex-1 pointer-events-none">
                    <span class="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                        ${idx + 1}
                    </span>
                    <p class="text-xs sm:text-sm text-slate-800 arabic-text leading-relaxed text-right flex-1 select-none pointer-events-none">${opt.statementAr}</p>
                </div>
                <div class="p-1 text-slate-400 hover:text-primary flex items-center justify-center shrink-0 pointer-events-none" title="${isGlobalRtl ? 'اسحب لإعادة الترتيب' : 'Drag to reorder'}">
                    <span class="material-symbols-outlined text-xl">drag_indicator</span>
                </div>
            </div>
        `;
    });

    html += `
            </div>
            <div class="text-left px-2 text-xs font-bold text-red-600 flex items-center justify-start gap-1" dir="rtl">
                <span>${isGlobalRtl ? `الإجراء الأقل فعالية (الترتيب ${options.length})` : `Least Effective Action (Rank ${options.length})`}</span>
                <span class="material-symbols-outlined text-sm">south</span>
            </div>
        </div>
    `;

    container.innerHTML = html;
    container.setAttribute("dir", "rtl");
    container.style.direction = "rtl";
    container.style.textAlign = "right";

    // Save initial ranking order if not set
    if (!responsesMap[item.id]) responsesMap[item.id] = {};
    responsesMap[item.id].rankingOrder = options.map(o => o.optionKey);

    // Setup Drag & Drop Handlers (Desktop + Touch Devices)
    const cards = container.querySelectorAll(".sjt-option-card");
    let draggedIndex = null;
    let touchStartIndex = null;
    let currentHoveredCard = null;

    cards.forEach(card => {
        // --- Desktop HTML5 Drag & Drop ---
        card.addEventListener("dragstart", (e) => {
            draggedIndex = parseInt(card.getAttribute("data-index"), 10);
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", draggedIndex);
            setTimeout(() => {
                card.classList.add("opacity-40", "border-dashed", "border-primary", "bg-primary/5");
            }, 0);
        });

        card.addEventListener("dragend", () => {
            card.classList.remove("opacity-40", "border-dashed", "border-primary", "bg-primary/5");
            cards.forEach(c => c.classList.remove("border-primary", "ring-2", "ring-primary/20", "bg-emerald-50/50"));
            draggedIndex = null;
        });

        card.addEventListener("dragover", (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
            card.classList.add("border-primary", "ring-2", "ring-primary/20", "bg-emerald-50/50");
        });

        card.addEventListener("dragleave", () => {
            card.classList.remove("border-primary", "ring-2", "ring-primary/20", "bg-emerald-50/50");
        });

        card.addEventListener("drop", (e) => {
            e.preventDefault();
            card.classList.remove("border-primary", "ring-2", "ring-primary/20", "bg-emerald-50/50");
            const targetIndex = parseInt(card.getAttribute("data-index"), 10);
            if (draggedIndex !== null && draggedIndex !== targetIndex) {
                const [movedItem] = options.splice(draggedIndex, 1);
                options.splice(targetIndex, 0, movedItem);
                responsesMap[item.id].rankingOrder = options.map(o => o.optionKey);
                renderSjtRankingQuestion(item, container);
                renderQuizPagination();
            }
        });

        // --- Touch / Mobile Drag & Drop ---
        card.addEventListener("touchstart", () => {
            touchStartIndex = parseInt(card.getAttribute("data-index"), 10);
            card.classList.add("opacity-50", "border-primary", "bg-primary/5");
        }, { passive: true });

        card.addEventListener("touchmove", (e) => {
            const touch = e.touches[0];
            const elem = document.elementFromPoint(touch.clientX, touch.clientY);
            const targetCard = elem ? elem.closest(".sjt-option-card") : null;

            cards.forEach(c => {
                if (c === targetCard && c !== card) {
                    c.classList.add("border-primary", "ring-2", "ring-primary/20", "bg-emerald-50/50");
                } else if (c !== card) {
                    c.classList.remove("border-primary", "ring-2", "ring-primary/20", "bg-emerald-50/50");
                }
            });
            currentHoveredCard = targetCard;
        }, { passive: true });

        card.addEventListener("touchend", () => {
            card.classList.remove("opacity-50", "border-primary", "bg-primary/5");
            cards.forEach(c => c.classList.remove("border-primary", "ring-2", "ring-primary/20", "bg-emerald-50/50"));
            if (currentHoveredCard && touchStartIndex !== null) {
                const targetIndex = parseInt(currentHoveredCard.getAttribute("data-index"), 10);
                if (touchStartIndex !== targetIndex) {
                    const [movedItem] = options.splice(touchStartIndex, 1);
                    options.splice(targetIndex, 0, movedItem);
                    responsesMap[item.id].rankingOrder = options.map(o => o.optionKey);
                    renderSjtRankingQuestion(item, container);
                    renderQuizPagination();
                }
            }
            touchStartIndex = null;
            currentHoveredCard = null;
        });
    });
}

// 3. Cognitive MCQ Question Renderer (GCAT)
function renderGcatMcqQuestion(item, container) {
    const currentVal = responsesMap[item.id]?.selectedOption || null;
    const options = item.options || [];
    const isGlobalRtl = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
    const isAbstract = (item.itemCode && item.itemCode.startsWith("GCAT-ABS")) || 
                       (item.subtestCode === "ABSTRACT") || 
                       (item.subtest_dimension === "ABSTRACT");
    const isNumerical = (item.itemCode && item.itemCode.startsWith("GCAT-NUM")) || 
                        (item.subtestCode === "NUMERICAL") || 
                        (item.subtest_dimension === "NUMERICAL");

    let questionBodyHtml = "";

    if (isAbstract) {
        // Abstract: Hide generic pattern title, promote instruction prompt as primary bold heading
        const promptText = item.promptTextAr || "اختر الشكل الذي يكمل النمط وفق القاعدة الأكثر اتساقاً.";
        questionBodyHtml = `
            <h2 class="text-lg sm:text-xl font-bold text-on-surface leading-tight arabic-text" dir="rtl">${promptText}</h2>
            ${item.questionImageUrl ? `
                <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                    <img src="${item.questionImageUrl}" alt="Pattern Diagram" class="max-h-64 rounded-lg object-contain mx-auto">
                </div>
            ` : ''}
        `;
    } else if (isNumerical) {
        // Numerical: Hide generic title (e.g., "الطلب على الصلب وإنتاجه")
        if (item.questionImageUrl) {
            // Table/Chart based question:
            // Parse promptTextAr into Scenario Description and Specific Question (المطلوب)
            const rawPrompt = (item.promptTextAr || "").trim();
            const paragraphs = rawPrompt.split(/\n\s*\n|\n/).map(p => p.trim()).filter(Boolean);

            let scenarioText = "";
            let questionText = "";

            if (paragraphs.length >= 2) {
                scenarioText = paragraphs[0];
                questionText = paragraphs.slice(1).join(" ");
            } else if (paragraphs.length === 1) {
                if (paragraphs[0].includes("؟") || paragraphs[0].includes("?")) {
                    questionText = paragraphs[0];
                } else {
                    scenarioText = paragraphs[0];
                }
            }

            questionBodyHtml = `
                ${scenarioText ? `<p class="text-sm sm:text-base text-slate-700 arabic-text leading-relaxed text-right" dir="rtl">${scenarioText}</p>` : ''}
                
                <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                    <img src="${item.questionImageUrl}" alt="Data Table / Chart" class="max-h-64 rounded-lg object-contain mx-auto">
                </div>

                ${questionText ? `
                    <div class="p-4 bg-primary/5 rounded-xl border border-primary/20">
                        <p class="text-base sm:text-lg font-bold text-slate-900 arabic-text leading-snug text-right" dir="rtl">${questionText}</p>
                    </div>
                ` : ''}
            `;
        } else {
            // Text-based Numerical Question (e.g. sequences, arithmetic problems)
            questionBodyHtml = `
                <h2 class="text-lg sm:text-xl font-bold text-on-surface leading-snug arabic-text whitespace-pre-line text-right" dir="rtl">${item.promptTextAr || ""}</h2>
            `;
        }
    } else {
        // Verbal / General Questions:
        // CRITICAL FIX: Removed item.titleAr to hide generic titles (e.g., "الاستنتاج الكمي المباشر")
        questionBodyHtml = `
            ${item.promptTextAr ? `<p class="text-base text-slate-800 arabic-text leading-relaxed text-right font-medium whitespace-pre-line" dir="rtl">${item.promptTextAr}</p>` : ''}
            ${item.questionImageUrl ? `
                <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                    <img src="${item.questionImageUrl}" alt="Diagram" class="max-h-64 rounded-lg object-contain mx-auto">
                </div>
            ` : ''}
        `;
    }

    let html = `
        <div class="space-y-4 survey-content" dir="rtl" style="direction: rtl; text-align: right;">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">${isGlobalRtl ? 'السؤال' : 'Question'} ${currentItemIndex + 1}</span>
            ${questionBodyHtml}
        </div>

        <div class="space-y-2.5 pt-2 survey-options-container" dir="rtl" style="direction: rtl;">
    `;

    options.forEach(opt => {
        const isSelected = (currentVal === opt.optionKey);
        html += `
            <label class="gcat-option-label flex items-center justify-between p-3.5 border ${isSelected ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-slate-200 bg-white hover:border-slate-300'} rounded-xl cursor-pointer transition-all gap-3" dir="rtl">
                <div class="flex items-center gap-3">
                    <div class="w-6 h-6 rounded-full border-2 ${isSelected ? 'border-primary' : 'border-slate-400'} flex items-center justify-center shrink-0">
                        <div class="w-3 h-3 rounded-full bg-primary ${isSelected ? 'opacity-100' : 'opacity-0'}"></div>
                    </div>
                    <span class="w-6 h-6 rounded-md bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                        ${opt.optionKey}
                    </span>
                    <span class="text-xs sm:text-sm text-slate-800 arabic-text text-right">${opt.textAr || ""}</span>
                </div>
                ${opt.imageUrl ? `<img src="${opt.imageUrl}" class="h-10 object-contain rounded border border-slate-100">` : ''}
                <input type="radio" name="gcat_option" value="${opt.optionKey}" ${isSelected ? 'checked' : ''} class="sr-only">
            </label>
        `;
    });

    html += `</div>`;
    container.innerHTML = html;
    container.setAttribute("dir", "rtl");
    container.style.direction = "rtl";
    container.style.textAlign = "right";

    // Option change handlers
    container.querySelectorAll("input[name='gcat_option']").forEach(radio => {
        radio.addEventListener("change", (e) => {
            const val = e.target.value;
            if (!responsesMap[item.id]) responsesMap[item.id] = {};
            responsesMap[item.id].selectedOption = val;

            container.querySelectorAll(".gcat-option-label").forEach(l => {
                l.classList.remove("border-primary", "bg-primary/5", "ring-1", "ring-primary");
                l.classList.add("border-slate-200", "bg-white");
                const dot = l.querySelector(".bg-primary");
                if (dot) dot.classList.replace("opacity-100", "opacity-0");
                const ring = l.querySelector(".rounded-full.border-2");
                if (ring) { ring.classList.remove("border-primary"); ring.classList.add("border-slate-400"); }
            });

            const selectedLabel = e.target.closest("label");
            selectedLabel.classList.remove("border-slate-200", "bg-white");
            selectedLabel.classList.add("border-primary", "bg-primary/5", "ring-1", "ring-primary");
            const dot = selectedLabel.querySelector(".bg-primary");
            if (dot) dot.classList.replace("opacity-0", "opacity-100");
            const ring = selectedLabel.querySelector(".rounded-full.border-2");
            if (ring) { ring.classList.remove("border-slate-400"); ring.classList.add("border-primary"); }

            renderQuizPagination();
        });
    });
}

// Submit Active Battery
async function submitActiveBattery(isAutoTimeout = false) {
    if (countdownTimerInterval) clearInterval(countdownTimerInterval);
    if (heartbeatInterval) clearInterval(heartbeatInterval);

    // CRUCIAL: Immediately flush current responses before submit
    await sendHeartbeat();

    const autoAdvanceOverlay = document.getElementById("overlay-auto-advance");
    if (!isAutoTimeout && autoAdvanceOverlay) {
        autoAdvanceOverlay.classList.remove("hidden");
    }

    const payloadList = Object.keys(responsesMap).map(itemId => ({
        itemId: Number(itemId),
        selectedLikert: responsesMap[itemId].selectedLikert || null,
        rankingOrder: responsesMap[itemId].rankingOrder || null,
        selectedOption: responsesMap[itemId].selectedOption || null,
        responseTimeMs: responsesMap[itemId].responseTimeMs || 0
    }));

    try {
        const res = await fetch(`${API_BASE}/api/attempts/battery-sessions/${activeSession.id}/submit`, {
            method: "POST",
            headers: {
                ...getAuthHeader(),
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ responses: payloadList })
        });

        if (!res.ok) throw new Error("Failed to submit battery");

        const updatedAttempt = await res.json();
        currentAttempt = updatedAttempt;

        setTimeout(() => {
            if (autoAdvanceOverlay) autoAdvanceOverlay.classList.add("hidden");
            const timeoutOverlay = document.getElementById("overlay-timeout");
            if (updatedAttempt.state === "ALL_SUBMITTED" || updatedAttempt.state === "SCORED") {
                // Refresh page with attempt token to reload state and display full assessment results
                const token = updatedAttempt.attemptToken;
                const targetUrl = window.location.pathname + (token ? `?token=${encodeURIComponent(token)}` : "");
                window.location.href = targetUrl;
            } else {
                openPreBatteryInstructions(updatedAttempt.currentBatteryIndex, true);
            }
        }, 1500);

    } catch (err) {
        console.error("Error submitting battery session:", err);
        window.showCustomModal({title: 'Submission Failed', message: 'Failed to submit battery responses. Please check connection.', type: 'danger', icon: 'cloud_off'});
    }
}


async function showCompletedAssessmentView(attempt) {
    showView("view-complete");
    updateTestSidebar(attempt);
    
    try {
        const token = attempt.attemptToken;
        const res = await fetch(`${API_BASE}/api/attempts/${token}/score`, {
            headers: getAuthHeader()
        });
        if (res.ok) {
            const score = await res.json();
            populateCompletedScoreHero(score, attempt);
        }
    } catch (e) {
        console.error("Failed to load attempt score:", e);
    }
}

function populateCompletedScoreHero(score, attempt) {
    const isEmp = (attempt && attempt.examType === 'EMPLOYMENT') || (score && score.examType === 'EMPLOYMENT');
    const isArLang = document.documentElement.getAttribute("dir") === "rtl";

    const compVal = document.getElementById("completedCompositeVal");
    const percBadge = document.getElementById("completedPercentileBadge");
    const readBadge = document.getElementById("completedReadinessBadge");
    const readLabel = document.getElementById("completedReadinessLabel");
    
    const pqScore = document.getElementById("completedPqScore");
    const pqBar = document.getElementById("completedPqBar");
    const sjtScore = document.getElementById("completedSjtScore");
    const sjtBar = document.getElementById("completedSjtBar");
    const derailerScore = document.getElementById("completedDerailerScore");
    const derailerBar = document.getElementById("completedDerailerBar");
    const gcatScore = document.getElementById("completedGcatScore");
    const gcatBar = document.getElementById("completedGcatBar");

    // Update view-complete subtitle
    const completeSub = document.querySelector("#view-complete > div > p");
    if (completeSub) {
        completeSub.textContent = isArLang
            ? (isEmp ? "تم تقييم واحتساب درجات جميع الاختبارات الـ 3 بنجاح." : "تم تقييم واحتساب درجات جميع الاختبارات الأربعة بنجاح.")
            : (isEmp ? "All 3 batteries have been successfully evaluated and scored." : "All 4 batteries have been successfully evaluated and scored.");
    }

    if (compVal) compVal.textContent = `${score.compositeScore ?? 0}%`;
    if (percBadge) percBadge.textContent = `Percentile: P${score.percentile ?? 1}`;
    
    const penaltyNotice = document.getElementById("completedPenaltyNotice");
    const penaltyText = document.getElementById("completedPenaltyText");

    if (!isEmp && score.cappedPenaltyPct && score.cappedPenaltyPct > 0) {
        if (penaltyNotice) penaltyNotice.classList.remove("hidden");
        if (penaltyText) {
            penaltyText.textContent = isArLang
                ? `تم تطبيق خصم صدق الاستجابة: -${score.cappedPenaltyPct}% (الدرجة الأولية: ${score.rawCompositeScore}%)`
                : `Validity Deduction: -${score.cappedPenaltyPct}% (Raw Composite: ${score.rawCompositeScore}%)`;
        }
    } else if (penaltyNotice) {
        penaltyNotice.classList.add("hidden");
    }
    
    const readiness = getReadinessInfo(score.readinessBand, isEmp ? 'EMPLOYMENT' : 'PSYCHOMETRIC');
    if (readLabel) {
        readLabel.textContent = isArLang ? `${readiness.labelAr} (${readiness.labelEn})` : `${readiness.labelEn} (${readiness.labelAr})`;
    }
    if (readBadge) {
        readBadge.className = `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${readiness.badgeClass}`;
    }

    if (pqScore) pqScore.textContent = `${score.personalityScorePct ?? 0}%`;
    if (pqBar) pqBar.style.width = `${Math.min(100, Math.max(0, score.personalityScorePct ?? 0))}%`;

    if (sjtScore) sjtScore.textContent = `${score.sjtScorePct ?? 0}%`;
    if (sjtBar) sjtBar.style.width = `${Math.min(100, Math.max(0, score.sjtScorePct ?? 0))}%`;

    if (gcatScore) gcatScore.textContent = `${score.cognitiveScorePct ?? 0}%`;
    if (gcatBar) gcatBar.style.width = `${Math.min(100, Math.max(0, score.cognitiveScorePct ?? 0))}%`;

    // Derailer Card & Battery Grid layout
    const derailerCard = derailerScore ? derailerScore.closest(".bg-white") : null;
    const batteryGrid = derailerCard ? derailerCard.parentElement : null;

    const gcatCard = gcatScore ? gcatScore.closest(".bg-white") : null;
    const gcatTitleEl = gcatCard ? gcatCard.querySelector("span:first-child") : null;
    const gcatBadgeEl = gcatCard ? gcatCard.querySelector("span:last-child") : null;

    const pqCard = pqScore ? pqScore.closest(".bg-white") : null;
    const pqBadgeEl = pqCard ? pqCard.querySelector("span:last-child") : null;

    const sjtCard = sjtScore ? sjtScore.closest(".bg-white") : null;
    const sjtBadgeEl = sjtCard ? sjtCard.querySelector("span:last-child") : null;

    if (isEmp) {
        if (derailerCard) derailerCard.classList.add("hidden");
        if (batteryGrid) {
            batteryGrid.className = "grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1";
        }
        if (gcatTitleEl) gcatTitleEl.textContent = isArLang ? "03 • القدرات المعرفية" : "03 • Cognitive";
        if (pqBadgeEl) pqBadgeEl.textContent = isArLang ? "الكفاءات (30%)" : "PQ10 (30%)";
        if (sjtBadgeEl) sjtBadgeEl.textContent = isArLang ? "حكم المواقف (30%)" : "SJT (30%)";
        if (gcatBadgeEl) gcatBadgeEl.textContent = isArLang ? "المعرفية (40%)" : "GCAT (40%)";
    } else {
        if (derailerCard) derailerCard.classList.remove("hidden");
        if (derailerScore) derailerScore.textContent = `${score.derailersEffectiveScorePct ?? 0}%`;
        if (derailerBar) derailerBar.style.width = `${Math.min(100, Math.max(0, score.derailersEffectiveScorePct ?? 0))}%`;
        if (batteryGrid) {
            batteryGrid.className = "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1";
        }
        if (gcatTitleEl) gcatTitleEl.textContent = isArLang ? "04 • القدرات المعرفية" : "04 • Cognitive";
        if (pqBadgeEl) pqBadgeEl.textContent = "PQ10 (28%)";
        if (sjtBadgeEl) sjtBadgeEl.textContent = "SJT (22%)";
        if (gcatBadgeEl) gcatBadgeEl.textContent = "GCAT (30%)";
    }

    // Response Validity Indicators (مقياس التظاهر الاجتماعي ومؤشر الوسطية)
    const sdCardEl = document.getElementById("completedSdCard");
    const ctCardEl = document.getElementById("completedCtCard");
    const validityRow = sdCardEl ? sdCardEl.parentElement : null;

    if (validityRow) validityRow.classList.remove("hidden");
    if (sdCardEl) sdCardEl.classList.remove("hidden");
    if (ctCardEl) ctCardEl.classList.remove("hidden");

    const sdScoreEl = document.getElementById("completedSdScore");
    const sdLabelEl = document.getElementById("completedSdLabel");
    const sdBadgeEl = document.getElementById("completedSdBadge");
    const sdIconBgEl = document.getElementById("completedSdIconBg");

    const isSdElevated = !!score.elevatedImpressionManagement;
    const sdPct = score.socialDesirabilityRiskPct ?? 0;

    if (sdScoreEl) sdScoreEl.textContent = `${sdPct}%`;
    if (sdLabelEl) {
        sdLabelEl.textContent = isArLang
            ? (isSdElevated ? 'ميل مرتفع للتظاهر الاجتماعي (حذر بالتفسير)' : 'استجابة واقعية وصادقة وتلقائية')
            : (isSdElevated ? 'Elevated Impression Management' : 'Candid / Honest Profile');
    }
    if (sdBadgeEl) {
        sdBadgeEl.className = isSdElevated
            ? 'inline-block px-2.5 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-900 border border-amber-300'
            : 'inline-block px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
    }
    if (sdCardEl) {
        sdCardEl.className = isSdElevated
            ? 'bg-amber-50/70 p-3.5 rounded-lg border border-amber-300 shadow-2xs flex items-center justify-between'
            : 'bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs flex items-center justify-between';
    }
    if (sdIconBgEl) {
        sdIconBgEl.className = isSdElevated
            ? 'w-8 h-8 rounded-lg bg-amber-200 text-amber-800 flex items-center justify-center shrink-0'
            : 'w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0';
    }

    const ctScoreEl = document.getElementById("completedCtScore");
    const ctLabelEl = document.getElementById("completedCtLabel");
    const ctBadgeEl = document.getElementById("completedCtBadge");
    const ctIconBgEl = document.getElementById("completedCtIconBg");

    const isCtElevated = !!score.elevatedCentralTendency;
    const ctPct = score.centralTendencyRatePct ?? 0;

    if (ctScoreEl) ctScoreEl.textContent = `${ctPct}%`;
    if (ctLabelEl) {
        ctLabelEl.textContent = isArLang
            ? (isCtElevated ? 'نزعة مرتفعة نحو الخيار المحايد' : 'تنوع واستجابة متوازنة عبر المقياس')
            : (isCtElevated ? 'Elevated Midpoint Tendency' : 'Balanced Differentiation');
    }
    if (ctBadgeEl) {
        ctBadgeEl.className = isCtElevated
            ? 'inline-block px-2.5 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-900 border border-amber-300'
            : 'inline-block px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
    }
    if (ctCardEl) {
        ctCardEl.className = isCtElevated
            ? 'bg-amber-50/70 p-3.5 rounded-lg border border-amber-300 shadow-2xs flex items-center justify-between'
            : 'bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs flex items-center justify-between';
    }
    if (ctIconBgEl) {
        ctIconBgEl.className = isCtElevated
            ? 'w-8 h-8 rounded-lg bg-amber-200 text-amber-800 flex items-center justify-center shrink-0'
            : 'w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0';
    }

    const viewBtn = document.getElementById("completedViewScoresBtn");
    if (viewBtn) {
        viewBtn.onclick = () => window.viewScoreModal(attempt.attemptToken);
    }

    const downloadBtn = document.getElementById("completedDownloadBtn");
    if (downloadBtn) {
        downloadBtn.onclick = (e) => window.downloadReport(e, attempt.attemptToken);
    }

    applyCurrentTranslation();
}

function getReadinessInfo(band, examType = 'PSYCHOMETRIC') {
    if (examType === 'EMPLOYMENT') {
        switch (band) {
            case "EXCELLENT":
                return {
                    labelEn: "Excellent",
                    labelAr: "ممتاز",
                    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                    descEn: "Candidate demonstrates exceptional competence across cognitive, behavioral, and judgment dimensions (Score >= 85%).",
                    descAr: "يُظهر كفاءة استثنائية وجاهزية عالية ومستوى متقدماً جداً عبر جميع الكفاءات والقدرات المعرفية وحكم المواقف (درجة 85% فأعلى)."
                };
            case "STRONG":
                return {
                    labelEn: "Very Good",
                    labelAr: "جيد جداً",
                    badgeClass: "bg-teal-100 text-teal-800 border-teal-300",
                    descEn: "Candidate displays solid professional competencies, sound judgment, and dependable aptitude (Score >= 75%).",
                    descAr: "يمتلك المرشح قاعدة كفاءات مهنية صلبة وقدرات معرفية وحكم موقفي متين يؤهله للأداء الفعال (درجة 75% - 84%)."
                };
            case "ACCEPTABLE":
                return {
                    labelEn: "Good",
                    labelAr: "جيد",
                    badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-300",
                    descEn: "Candidate meets the baseline benchmarks with specific targeted development opportunities (Score >= 60%).",
                    descAr: "يستوفي الحد المقبول من متطلبات الوظيفة مع وجود بعض المجالات التي تتطلب التدريب الموجه (درجة 60% - 74%)."
                };
            case "FOUNDATIONAL":
            default:
                return {
                    labelEn: "Weak",
                    labelAr: "ضعيف",
                    badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
                    descEn: "Candidate is below threshold across key benchmarks; intensive onboarding and development required (Score < 60%).",
                    descAr: "دون المستوى المطلوب؛ يُوصى ببرامج تدريبية وتأهيلية مكثفة قبل إسناد مهام رئيسية (درجة أقل من 60%)."
                };
        }
    }

    switch (band) {
        case "EXCELLENT":
            return {
                labelEn: "Excellent",
                labelAr: "متميز",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                descEn: "Candidate exhibits exceptional leadership aptitude across cognitive, behavioral, and judgment dimensions.",
                descAr: "يُظهر المرشح كفاءة قيادية استثنائية عبر الأبعاد المعرفية والسلوكية والحكم الموقفي."
            };
        case "STRONG":
            return {
                labelEn: "Strong",
                labelAr: "متقدم",
                badgeClass: "bg-teal-100 text-teal-800 border-teal-300",
                descEn: "Candidate displays strong executive readiness and robust analytical problem-solving skills.",
                descAr: "يتمتع المرشح بجاهزية قيادية متقدمة ومهارات تحليلية قوية لحل المشكلات."
            };
        case "ACCEPTABLE":
            return {
                labelEn: "Acceptable",
                labelAr: "مقبول",
                badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-300",
                descEn: "Candidate meets the required benchmarks for leadership responsibilities with moderate development areas.",
                descAr: "يستوفي المرشح المعايير المطلوبة للمسؤوليات القيادية مع وجود مجالات تطوير متوسطة."
            };
        case "FOUNDATIONAL_ADVANCED":
            return {
                labelEn: "Foundational Advanced",
                labelAr: "تأسيسي متقدم",
                badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
                descEn: "Candidate shows foundational leadership competencies with specific skill development recommended.",
                descAr: "يُظهر المرشح كفاءات قيادية تأسيسية مع التوصية بتطوير مهارات محددة."
            };
        case "FOUNDATIONAL":
        default:
            return {
                labelEn: "Foundational",
                labelAr: "تأسيسي",
                badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
                descEn: "Candidate is currently at a foundational stage. Targeted executive coaching is advised.",
                descAr: "يمر المرشح حاليًا بمرحلة تأسيسية، ويُنصح ببرامج توجيه قيادي مستهدفة."
            };
    }
}

async function loadAssessmentHistory() {
    try {
        const res = await fetch(`${API_BASE}/api/attempts/me/history`, {
            headers: getAuthHeader()
        });
        if (res.ok) {
            const history = await res.json();
            renderHistoryList(history);
        }
    } catch (e) {
        console.error("Failed to load history", e);
    }
}

function renderHistoryList(history) {
    const container = document.getElementById("historyListContainer");
    if (!container) return;
    
    if (!history || history.length === 0) {
        container.innerHTML = `<p class="text-sm text-slate-500 italic p-4 text-center">No past assessments found.</p>`;
        applyCurrentTranslation();
        return;
    }
    
    const isArabic = (document.documentElement.getAttribute("dir") || "ltr") === "rtl";
    let html = "";
    history.forEach(attempt => {
        let isCompleted = (attempt.state === "SCORED" || attempt.state === "ALL_SUBMITTED");
        let dateObj = attempt.submitTime ? new Date(attempt.submitTime) : new Date(attempt.createdAt);
        let prefix = isCompleted ? "Completed" : "Started";
        
        const dateStr = dateObj.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
        const timeStr = dateObj.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
        const isEmp = attempt.examType === 'EMPLOYMENT';
        
        let actionHtml = "";
        if (isCompleted) {
            actionHtml = `
                <div class="flex items-center gap-1.5 shrink-0">
                    <button onclick="window.viewScoreModal('${attempt.attemptToken}')" class="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 py-1.5 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors whitespace-nowrap">
                        <span class="material-symbols-outlined text-[15px]">analytics</span>
                        <span>View Scores</span>
                    </button>
                    <button onclick="window.downloadReport(event, '${attempt.attemptToken}')" class="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 py-1.5 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors shadow-2xs whitespace-nowrap" title="${isArabic ? 'تحميل التقرير' : 'Download Report'}">
                        <span class="material-symbols-outlined text-[15px] text-primary">download</span>
                        <span>${isArabic ? 'تحميل التقرير' : 'Download Report'}</span>
                    </button>
                </div>
            `;
        } else {
            actionHtml = `
                <div class="flex items-center gap-2">
                    <span class="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1">
                        <span class="material-symbols-outlined text-[14px]">pending_actions</span>
                        <span>In Progress</span>
                    </button>
                    <button onclick="window.location.search = '?token=${attempt.attemptToken}'" class="text-xs text-primary font-bold hover:underline">
                        Resume &rarr;
                    </button>
                </div>
            `;
        }
        
        const titleStr = isEmp 
            ? (isArabic ? "اختبار التوظيف والجاهزية المهنية" : "Employment Assessment")
            : (isArabic ? "تقييم القيادة التنفيذية" : "Executive Leadership Assessment");

        html += `
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 p-3.5 bg-slate-50/70 hover:bg-slate-50 rounded-xl border border-slate-200/90 transition-all">
                <div class="space-y-0.5 min-w-0">
                    <div class="flex items-center gap-2">
                        <h3 class="text-xs sm:text-sm font-bold text-slate-800 truncate">${titleStr}</h3>
                        <span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${isEmp ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-blue-50 text-blue-700 border border-blue-200'}">
                            ${isEmp ? (isArabic ? 'توظيف' : 'Employment') : (isArabic ? 'سيكومتري' : 'Psychometric')}
                        </span>
                        ${isCompleted ? `<span class="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0">Scored</span>` : ''}
                    </div>
                    <p class="text-[11px] text-slate-500">${prefix} ${dateStr} at ${timeStr}</p>
                </div>
                ${actionHtml}
            </div>
        `;
    });
    
    container.innerHTML = html;
    applyCurrentTranslation();
}

window.viewScoreModal = async function(token) {
    const modal = document.getElementById("scoreReportModal");
    const modalBody = document.getElementById("scoreModalBody");
    const candidateInfo = document.getElementById("modalCandidateInfo");
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="flex flex-col items-center justify-center py-16 text-center space-y-3">
            <div class="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p class="text-xs text-slate-500 font-medium">Loading assessment score breakdown...</p>
        </div>
    `;
    modal.classList.remove("hidden");

    try {
        const res = await fetch(`${API_BASE}/api/attempts/${token}/score`, {
            headers: getAuthHeader()
        });
        if (!res.ok) {
            throw new Error("Score not available");
        }
        const score = await res.json();
        
        if (candidateInfo) {
            candidateInfo.textContent = `${score.candidateName || 'Candidate'} • Token: ${token.substring(0, 8)}...`;
        }

        renderScoreModalContent(score, token);

        // Set up print handler
        const printBtn = document.getElementById("modalPrintBtn");
        if (printBtn) {
            printBtn.onclick = () => generatePrintableReportWindow(score, token);
        }

    } catch (e) {
        modalBody.innerHTML = `
            <div class="p-8 text-center space-y-3">
                <span class="material-symbols-outlined text-4xl text-rose-500">error</span>
                <h4 class="text-base font-bold text-slate-800">Score Report Not Found</h4>
                <p class="text-xs text-slate-500">The assessment is still being processed or scores have not been generated.</p>
            </div>
        `;
    }

    const closeBtn = document.getElementById("closeScoreModalBtn");
    if (closeBtn) {
        closeBtn.onclick = () => modal.classList.add("hidden");
    }
};

function renderScoreModalContent(score, token) {
    const modalBody = document.getElementById("scoreModalBody");
    if (!modalBody) return;

    const isEmp = (score && score.examType === 'EMPLOYMENT') || (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
    const readiness = getReadinessInfo(score.readinessBand, isEmp ? 'EMPLOYMENT' : 'PSYCHOMETRIC');
    const isAr = document.documentElement.getAttribute("dir") === "rtl";

    let html = `
        <!-- Hero Summary -->
        <div class="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-700/80 pb-4">
                <div>
                    <div class="flex items-center gap-2 mb-1">
                        <span class="text-xs font-semibold text-teal-400 uppercase tracking-widest">
                            ${isEmp ? (isAr ? 'الدرجة الكلية لاختبار التوظيف' : 'Employment Composite Score') : (isAr ? 'الدرجة الكلية المركبة' : 'Composite Assessment Score')}
                        </span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${isEmp ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'}">
                            ${isEmp ? (isAr ? 'اختبار التوظيف' : 'Employment Test') : (isAr ? 'التقييم السيكومتري' : 'Psychometric Test')}
                        </span>
                    </div>
                    <div class="flex items-baseline gap-3 mt-1">
                        <span class="text-4xl font-black text-white">${score.compositeScore}%</span>
                        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                            Percentile: P${score.percentile}
                        </span>
                    </div>
                    ${!isEmp && score.cappedPenaltyPct && score.cappedPenaltyPct > 0 ? `
                        <div class="mt-2 flex flex-wrap items-center gap-2 text-xs">
                            <span class="text-slate-300">Raw Composite: <strong class="text-white">${score.rawCompositeScore}%</strong></span>
                            <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-semibold">Validity Deduction: -${score.cappedPenaltyPct}%</span>
                            <span class="text-teal-300">Final Adjusted: <strong class="text-white">${score.compositeScore}%</strong></span>
                        </div>
                    ` : ''}
                </div>
                <div class="sm:text-right">
                    <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                        ${isEmp ? (isAr ? 'مستوى الجاهزية المهنية' : 'Job Readiness') : (isAr ? 'جاهزية الترقية' : 'Promotion Readiness')}
                    </span>
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${readiness.badgeClass}">
                        <span class="material-symbols-outlined text-[14px]">verified</span>
                        <span>${isAr ? readiness.labelAr : readiness.labelEn}</span>
                    </span>
                </div>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed font-medium">
                ${isAr ? readiness.descAr : readiness.descEn}
            </p>
        </div>

        <!-- Batteries Overview Grid -->
        <div class="grid ${isEmp ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'} gap-3">
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span class="text-[10px] font-bold text-slate-400 uppercase">${isEmp ? 'Competencies (PQ10)' : 'Personality (PQ10)'}</span>
                <div class="text-lg font-black text-slate-800 mt-0.5">${score.personalityScorePct}%</div>
                <span class="text-[10px] text-slate-500">${isEmp ? '40 items (Weight 30%)' : '140 items (Weight 28%)'}</span>
            </div>
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span class="text-[10px] font-bold text-slate-400 uppercase">Judgment (SJT)</span>
                <div class="text-lg font-black text-slate-800 mt-0.5">${score.sjtScorePct}%</div>
                <span class="text-[10px] text-slate-500">${isEmp ? '10 scenarios (Weight 30%)' : '16 scenarios (Weight 22%)'}</span>
            </div>
            ${isEmp ? '' : `
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span class="text-[10px] font-bold text-slate-400 uppercase">Derailers</span>
                <div class="text-lg font-black text-slate-800 mt-0.5">${score.derailersEffectiveScorePct}%</div>
                <span class="text-[10px] text-slate-500">60 items (Weight 20%)</span>
            </div>
            `}
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span class="text-[10px] font-bold text-slate-400 uppercase">Cognitive (GCAT)</span>
                <div class="text-lg font-black text-slate-800 mt-0.5">${score.cognitiveScorePct}%</div>
                <span class="text-[10px] text-slate-500">${isEmp ? '30 items (Weight 40%)' : '42 items (Weight 30%)'}</span>
            </div>
        </div>

        ${isEmp ? '' : `
        <!-- Validity & Response Style Panel (Psychometric only) -->
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/80 space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200/80">
                <div class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[18px] text-teal-600">verified_user</span>
                    <span class="text-xs font-bold text-slate-800">${isAr ? 'مؤشرات صدق الاستجابة ونمط الإجابة' : 'Response Validity & Response Style'}</span>
                </div>
                <span class="text-[10px] text-slate-500">${isAr ? 'فحص جودة وموثوقية الإجابات' : 'Data Integrity & Validity Checks'}</span>
            </div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <!-- 1. Social Desirability -->
                <div class="p-3 rounded-lg border ${score.elevatedImpressionManagement ? 'bg-amber-50/90 border-amber-300' : 'bg-emerald-50/90 border-emerald-300'} flex items-start justify-between">
                    <div class="flex items-start gap-2.5">
                        <div class="w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${score.elevatedImpressionManagement ? 'bg-amber-200 text-amber-800' : 'bg-emerald-200 text-emerald-800'}">
                            <span class="material-symbols-outlined text-[17px]">${score.elevatedImpressionManagement ? 'warning' : 'thumb_up'}</span>
                        </div>
                        <div>
                            <div class="text-xs font-bold ${score.elevatedImpressionManagement ? 'text-amber-950' : 'text-emerald-950'}">
                                ${isAr ? (score.elevatedImpressionManagement ? 'ميل للتظاهر الاجتماعي' : 'نزاهة وتلقائية عالية') : (score.elevatedImpressionManagement ? 'Elevated Impression Mgmt' : 'Candid / Honest Profile')}
                            </div>
                            <div class="text-[11px] ${score.elevatedImpressionManagement ? 'text-amber-800' : 'text-emerald-800'} mt-0.5">
                                ${isAr ? (score.elevatedImpressionManagement ? 'مؤشر التظاهر: ' + (score.socialDesirabilityRiskPct || 0) + '% (حذر بالتفسير)' : 'مؤشر التظاهر: ' + (score.socialDesirabilityRiskPct || 0) + '% (استجابات واقعية)') : (score.elevatedImpressionManagement ? 'SD Risk: ' + (score.socialDesirabilityRiskPct || 0) + '% (Caution)' : 'SD Risk: ' + (score.socialDesirabilityRiskPct || 0) + '% (Normal)')}
                            </div>
                        </div>
                    </div>
                    <span class="px-2 py-0.5 text-[11px] font-bold rounded-md shrink-0 ${score.elevatedImpressionManagement ? 'bg-amber-200 text-amber-900 border border-amber-300' : 'bg-emerald-200 text-emerald-900 border border-emerald-300'}">
                        ${score.socialDesirabilityRiskPct || 0}%
                    </span>
                </div>

                <!-- 2. Central Tendency Index -->
                <div class="p-3 rounded-lg border ${score.elevatedCentralTendency ? 'bg-amber-50/90 border-amber-300' : 'bg-emerald-50/90 border-emerald-300'} flex items-start justify-between">
                    <div class="flex items-start gap-2.5">
                        <div class="w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${score.elevatedCentralTendency ? 'bg-amber-200 text-amber-800' : 'bg-emerald-200 text-emerald-800'}">
                            <span class="material-symbols-outlined text-[17px]">${score.elevatedCentralTendency ? 'flaky' : 'balance'}</span>
                        </div>
                        <div>
                            <div class="text-xs font-bold ${score.elevatedCentralTendency ? 'text-amber-950' : 'text-emerald-950'}">
                                ${isAr ? (score.elevatedCentralTendency ? 'نزعة مرتفعة للوسطية' : 'تنوع واستجابة متوازنة') : (score.elevatedCentralTendency ? 'Elevated Midpoint Bias' : 'Balanced Differentiation')}
                            </div>
                            <div class="text-[11px] ${score.elevatedCentralTendency ? 'text-amber-800' : 'text-emerald-800'} mt-0.5">
                                ${isAr ? (score.elevatedCentralTendency ? 'مؤشر الوسطية: ' + (score.centralTendencyRatePct || 0) + '% (تردد بالإجابات)' : 'مؤشر الوسطية: ' + (score.centralTendencyRatePct || 0) + '% (تمايز واضح)') : (score.elevatedCentralTendency ? 'Midpoint: ' + (score.centralTendencyRatePct || 0) + '% (High Neutral)' : 'Midpoint: ' + (score.centralTendencyRatePct || 0) + '% (Balanced)')}
                            </div>
                        </div>
                    </div>
                    <span class="px-2 py-0.5 text-[11px] font-bold rounded-md shrink-0 ${score.elevatedCentralTendency ? 'bg-amber-200 text-amber-900 border border-amber-300' : 'bg-emerald-200 text-emerald-900 border border-emerald-300'}">
                        ${score.centralTendencyRatePct || 0}%
                    </span>
                </div>
            </div>
        </div>
        `}

        <!-- Section 1: Competencies -->
        <div class="space-y-3 pt-2">
            <div class="flex justify-between items-center pb-2 border-b border-slate-200">
                <h4 class="font-bold text-sm text-slate-800 flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-teal-500"></span>
                    <span>${isEmp ? (isAr ? 'الكفاءات المهنية (12 كفاءة)' : 'Employment Competencies (12 Competencies)') : (isAr ? '8 سمات كفاءة (PQ10)' : '8 Competency Traits (PQ10)')}</span>
                </h4>
                <span class="text-[11px] text-slate-500">${isEmp ? (isAr ? '40 سؤالاً موزعة بالتساوي' : '40 items distributed evenly') : '17 items per trait (Max 68.0 pts)'}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
    `;

    (score.traitScores || []).forEach(ts => {
        const rawLabel = isEmp ? `Raw: ${ts.rawScore}` : `Raw: ${ts.rawScore} / 68.0`;
        html += `
            <div class="p-3 bg-white rounded-lg border border-slate-200/90 shadow-2xs space-y-1.5">
                <div class="flex justify-between items-start text-xs">
                    <span class="font-bold text-slate-800">${ts.nameAr || ts.traitCode}</span>
                    <span class="font-bold text-teal-700">${ts.scorePct}%</span>
                </div>
                <div class="flex justify-between items-center text-[10px] text-slate-400">
                    <span class="font-mono text-[9px]">${ts.traitCode}</span>
                    <span>${rawLabel}</span>
                </div>
                <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div class="bg-teal-600 h-full rounded-full" style="width: ${Math.min(100, Math.max(0, ts.scorePct))}%;"></div>
                </div>
            </div>
        `;
    });

    if (!isEmp) {
        // 9th Card in Grid: Social Desirability
        html += `
            <div class="p-3 ${score.elevatedImpressionManagement ? 'bg-amber-50/90 border-amber-300' : 'bg-slate-50 border-slate-200'} rounded-lg border shadow-2xs space-y-1.5 col-span-1 sm:col-span-2">
                <div class="flex justify-between items-start text-xs">
                    <div class="flex items-center gap-2">
                        <span class="font-bold ${score.elevatedImpressionManagement ? 'text-amber-950' : 'text-slate-800'}">التظاهر الاجتماعي (مقياس التظاهر الاجتماعي)</span>
                        <span class="px-1.5 py-0.5 text-[9px] font-bold rounded ${score.elevatedImpressionManagement ? 'bg-amber-200 text-amber-900' : 'bg-slate-200 text-slate-700'}">مقياس الصدق • 4 أسئلة</span>
                    </div>
                    <span class="font-bold ${score.elevatedImpressionManagement ? 'text-amber-800' : 'text-emerald-700'}">${score.socialDesirabilityRiskPct || 0}% ${isAr ? 'مخاطرة' : 'Risk'}</span>
                </div>
                <div class="flex justify-between items-center text-[10px] text-slate-500">
                    <span class="font-mono text-[9px]">SOCIAL_DESIRABILITY</span>
                    <span>${isAr ? (score.elevatedImpressionManagement ? 'ميل مرتفع لإظهار صورة مثالية مبالغ فيها (حذر بالتفسير)' : 'استجابات واقعية وتلقائية تعكس الصدق والصراحة') : (score.elevatedImpressionManagement ? 'Elevated Impression Management (Interpret with caution)' : 'Candid and honest responses')}</span>
                </div>
                <div class="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden">
                    <div class="${score.elevatedImpressionManagement ? 'bg-amber-500' : 'bg-emerald-500'} h-full rounded-full" style="width: ${Math.min(100, Math.max(0, score.socialDesirabilityRiskPct || 0))}%;"></div>
                </div>
            </div>
        `;
    }

    html += `
            </div>
        </div>
    `;

    if (!isEmp) {
        html += `
        <!-- Section 2: 6 Derailer Risk Categories -->
        <div class="space-y-3 pt-2">
            <div class="flex justify-between items-center pb-2 border-b border-slate-200">
                <h4 class="font-bold text-sm text-slate-800 flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                    <span>6 Derailer Risk Categories</span>
                </h4>
                <span class="text-[11px] text-slate-500">10 items per category &bull; Max 40.0 pts</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        `;

        (score.derailerCategoryScores || []).forEach(ds => {
            html += `
                <div class="p-3 bg-white rounded-lg border border-slate-200/90 shadow-2xs space-y-1.5">
                    <div class="flex justify-between items-center text-xs">
                        <span class="font-bold text-slate-800">${ds.nameAr || ds.categoryCode || 'Category'}</span>
                        <span class="font-bold text-amber-700">${ds.scorePct}%</span>
                    </div>
                    <div class="text-[10px] text-slate-400">Raw: ${ds.rawScore} / 40.0</div>
                    <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div class="bg-amber-500 h-full rounded-full" style="width: ${Math.min(100, Math.max(0, ds.scorePct))}%;"></div>
                    </div>
                </div>
            `;
        });

        html += `
            </div>
        </div>
        `;
    }

    html += `
        <!-- Section: GCAT Cognitive Subtests -->
        <div class="space-y-3 pt-2">
            <div class="flex justify-between items-center pb-2 border-b border-slate-200">
                <h4 class="font-bold text-sm text-slate-800 flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
                    <span>${isEmp ? (isAr ? '3 اختبارات فرعية معرفية (GCAT) - 30% لفظي، 30% عددي، 40% مجرد' : '3 Cognitive Aptitude Subtests (30% V, 30% N, 40% A)') : '3 Cognitive Aptitude Subtests (GCAT)'}</span>
                </h4>
                <span class="text-[11px] text-slate-500">${isEmp ? '10 questions per subtest' : '14 questions per subtest'}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
    `;

    (score.gcatSubtestScores || []).forEach(gs => {
        const totalSubItems = gs.totalCount || (isEmp ? 10 : 14);
        html += `
            <div class="p-3 bg-white rounded-lg border border-slate-200/90 shadow-2xs space-y-1.5">
                <div class="flex justify-between items-center text-xs">
                    <span class="font-bold text-slate-800">${gs.subtest}</span>
                    <span class="font-bold text-cyan-700">${gs.scorePct}%</span>
                </div>
                <div class="text-[10px] text-slate-400">Correct: ${gs.correctCount} / ${totalSubItems}</div>
                <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div class="bg-cyan-600 h-full rounded-full" style="width: ${Math.min(100, Math.max(0, gs.scorePct))}%;"></div>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    modalBody.innerHTML = html;
    applyCurrentTranslation();
}

window.downloadReport = function(event, token) {
    if (!token) return;
    if (window._isDownloadingReport) {
        return;
    }
    window._isDownloadingReport = true;

    const btn = event ? event.currentTarget : null;
    const originalHtml = btn ? btn.innerHTML : "";
    if (btn) {
        btn.style.pointerEvents = "none";
        btn.innerHTML = `<span class="material-symbols-outlined text-[14px] animate-spin">refresh</span><span>Downloading...</span>`;
    }

    setTimeout(() => {
        window._isDownloadingReport = false;
        if (btn) {
            btn.style.pointerEvents = "auto";
            btn.innerHTML = originalHtml;
        }
    }, 3500);

    const isEmp = (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
    const filenamePrefix = isEmp ? 'Employment_Assessment_Report_' : 'Leadership_Assessment_Report_';
    // Direct binary stream endpoint - fully compatible with IDM and standard browsers
    const downloadUrl = `${API_BASE}/api/assessments/${encodeURIComponent(token)}/report/pdf`;
    
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `${filenamePrefix}${token.substring(0, 8)}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};

function downloadScoreJson(score, token) {
    const jsonStr = JSON.stringify(score, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Executive_Assessment_Report_${token.substring(0, 8)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function generatePrintableReportWindow(score, token) {
    const isEmp = (score && score.examType === 'EMPLOYMENT') || (currentAttempt && currentAttempt.examType === 'EMPLOYMENT');
    const readiness = getReadinessInfo(score.readinessBand, isEmp ? 'EMPLOYMENT' : 'PSYCHOMETRIC');
    const candidateName = score.candidateName || currentUser.name || "Candidate";
    const dateStr = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const logoUrl = new URL("../auth/assets/images/logo.png", window.location.href).href;

    let traitRows = (score.traitScores || []).map(t => {
        const rawPts = isEmp ? `${t.rawScore}` : `${t.rawScore} / 68.0`;
        return `<tr>
            <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${t.nameAr || t.traitCode}</td>
            <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-family: monospace; font-size: 11px;">${t.traitCode}</td>
            <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${rawPts}</td>
            <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: #2A3686;">${t.scorePct}%</td>
        </tr>`;
    }).join("");

    if (!isEmp) {
        const isSdElevatedRow = !!score.elevatedImpressionManagement;
        const sdRiskVal = score.socialDesirabilityRiskPct || 0;
        traitRows += `
            <tr style="background: ${isSdElevatedRow ? '#fef3c7' : '#f8fafc'}; font-style: italic;">
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold; color: ${isSdElevatedRow ? '#92400e' : '#2A3686'};">
                    مقياس التظاهر الاجتماعي (التظاهر الاجتماعي)
                </td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-family: monospace; font-size: 11px;">SOCIAL_DESIRABILITY</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">4 items (مقياس صدق)</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: ${isSdElevatedRow ? '#b45309' : '#059669'};">
                    ${sdRiskVal}% ${isSdElevatedRow ? '(مرتفع)' : '(طبيعي)'}
                </td>
            </tr>
        `;
    }

    let derailerRows = "";
    if (!isEmp) {
        derailerRows = (score.derailerCategoryScores || []).map(d => {
            return `<tr>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${d.nameAr || d.categoryCode}</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${d.rawScore} / 40.0</td>
                <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: #b45309;">${d.scorePct}%</td>
            </tr>`;
        }).join("");
    }

    let gcatRows = (score.gcatSubtestScores || []).map(g => {
        const totalItems = g.totalCount || (isEmp ? 10 : 14);
        return `<tr>
            <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${g.subtest}</td>
            <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${g.correctCount} / ${totalItems}</td>
            <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: #0891b2;">${g.scorePct}%</td>
        </tr>`;
    }).join("");

    const sdRisk = score.socialDesirabilityRiskPct || 0;
    const isSdElevated = !!score.elevatedImpressionManagement;
    const ctRate = score.centralTendencyRatePct || 0;
    const isCtElevated = !!score.elevatedCentralTendency;
    const hasAnyValidityWarning = isSdElevated || isCtElevated;

    const validityBanner = `
        <div style="background: ${hasAnyValidityWarning ? '#fffbeb' : '#f0fdf4'}; border: 1px solid ${hasAnyValidityWarning ? '#fde68a' : '#bbf7d0'}; border-radius: 10px; padding: 14px 18px; margin-bottom: 25px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid ${hasAnyValidityWarning ? '#fef3c7' : '#dcfce7'}; padding-bottom: 8px;">
                <div style="font-size: 13px; font-weight: bold; color: ${hasAnyValidityWarning ? '#92400e' : '#166534'};">
                    ${hasAnyValidityWarning ? '⚠️ Response Validity & Quality Indicators (Attention Required)' : '✅ Response Validity & Quality Indicators (High Reliability Profile)'}
                </div>
                <div style="font-size: 11px; color: #64748b;">
                    Substantive Items: ${isEmp ? 36 : 196} | Validity Scales: 2
                </div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <!-- Social Desirability Box -->
                <div style="background: #fff; border: 1px solid ${isSdElevated ? '#fcd34d' : '#e2e8f0'}; border-radius: 6px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div style="font-size: 12px; font-weight: bold; color: ${isSdElevated ? '#92400e' : '#404041'};">
                            ${isSdElevated ? 'Social Desirability: Elevated' : 'Social Desirability: Normal'}
                        </div>
                        <div style="font-size: 10px; color: ${isSdElevated ? '#b45309' : '#64748b'}; margin-top: 2px;">
                            ${isSdElevated ? 'Endorsed unrealistic virtues — interpret self-report with caution.' : 'Candid and realistic self-description.'}
                        </div>
                    </div>
                    <div style="font-size: 12px; font-weight: bold; padding: 3px 10px; border-radius: 9999px; background: ${isSdElevated ? '#fef3c7' : '#ecfdf5'}; color: ${isSdElevated ? '#92400e' : '#166534'}; border: 1px solid ${isSdElevated ? '#fde68a' : '#bbf7d0'};">
                        ${sdRisk}%
                    </div>
                </div>

                <!-- Central Tendency Box -->
                <div style="background: #fff; border: 1px solid ${isCtElevated ? '#fcd34d' : '#e2e8f0'}; border-radius: 6px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div style="font-size: 12px; font-weight: bold; color: ${isCtElevated ? '#92400e' : '#404041'};">
                            ${isCtElevated ? 'Central Tendency: Elevated' : 'Central Tendency: Balanced'}
                        </div>
                        <div style="font-size: 10px; color: ${isCtElevated ? '#b45309' : '#64748b'}; margin-top: 2px;">
                            ${isCtElevated ? 'High rate of midpoint answers across substantive items.' : 'Well-differentiated response distribution.'}
                        </div>
                    </div>
                    <div style="font-size: 12px; font-weight: bold; padding: 3px 10px; border-radius: 9999px; background: ${isCtElevated ? '#fef3c7' : '#ecfdf5'}; color: ${isCtElevated ? '#92400e' : '#166534'}; border: 1px solid ${isCtElevated ? '#fde68a' : '#bbf7d0'};">
                        ${ctRate}%
                    </div>
                </div>
            </div>
        </div>
    `;

    const reportTitle = isEmp ? "Employment Assessment Report" : "Executive Leadership Assessment Dossier";

    const reportHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>${reportTitle} - ${candidateName}</title>
    <style>
        @page { margin: 25px; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #404041;
            margin: 0;
            padding: 60px 25px 70px 25px;
            background: #fff;
            line-height: 1.5;
            box-sizing: border-box;
        }
        .print-header-bar {
            position: fixed; top: 0; left: 0; right: 0; height: 35px;
            background-color: #2A3686; color: #ffffff; display: flex;
            justify-content: space-between; align-items: center; padding: 0 20px;
            font-size: 11px; font-weight: bold; z-index: 1000; box-sizing: border-box;
        }
        .print-footer-bar {
            position: fixed; bottom: 0; left: 0; right: 0; height: 50px;
            border-top: 3px solid #2A3686; background-color: #ffffff;
            display: flex; justify-content: space-between; align-items: center;
            padding: 0 20px; font-size: 11px; color: #64748b; z-index: 1000; box-sizing: border-box;
        }
        .print-footer-bar img { height: 30px; object-fit: contain; }
        .header { border-bottom: 2px solid #2A3686; padding-bottom: 15px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: flex-end; }
        .title { font-size: 22px; font-weight: bold; color: #2A3686; }
        .subtitle { font-size: 12px; color: #64748b; margin-top: 4px; }
        .hero { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 25px; }
        .score-val { font-size: 36px; font-weight: 800; color: #2A3686; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: bold; }
        .battery-grid { display: grid; grid-template-columns: repeat(${isEmp ? 3 : 4}, 1fr); gap: 12px; margin-bottom: 25px; }
        .battery-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; text-align: center; }
        .battery-score { font-size: 20px; font-weight: bold; color: #404041; margin-top: 4px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 25px; font-size: 12px; }
        th { background: #f1f5f9; padding: 8px; text-align: left; font-weight: bold; color: #404041; border-bottom: 2px solid #cbd5e1; }
        h3 { font-size: 15px; color: #2A3686; margin-top: 20px; margin-bottom: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
        @media print {
            body { padding-top: 60px; padding-bottom: 70px; padding-left: 0; padding-right: 0; }
            .no-print { display: none !important; }
            .hero, table, tr, h3, .battery-grid { page-break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="no-print" style="margin-bottom: 20px; display: flex; justify-content: flex-end; gap: 10px;">
        <button onclick="window.print()" style="background: #2A3686; color: white; border: none; padding: 8px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">Print / Save as PDF</button>
        <button onclick="window.close()" style="background: #e2e8f0; color: #404041; border: none; padding: 8px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">Close</button>
    </div>

    <!-- REPEATING TOP BAR -->
    <div class="print-header-bar">
        <span>${reportTitle}</span>
        <span>Candidate ID / Token: ${token}</span>
    </div>

    <!-- REPEATING BOTTOM BAR -->
    <div class="print-footer-bar">
        <span>Generated on: ${dateStr}</span>
        <img src="${logoUrl}" alt="Arab Experts Institute Logo" onerror="this.style.display='none'" />
    </div>

    <!-- MAIN CONTENT WRAPPER -->
    <div class="report-content">
        <div class="header">
            <div>
                <div class="title">${reportTitle}</div>
                <div class="subtitle">Candidate: <strong>${candidateName}</strong> &bull; Evaluation Date: ${dateStr} &bull; Token: ${token}</div>
            </div>
            <div style="text-align: right; font-size: 11px; color: #64748b;">${isEmp ? 'Employment Evaluation System' : 'Psychometric Evaluation Platform'}</div>
        </div>

        <div class="hero">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <div style="font-size: 11px; text-transform: uppercase; font-weight: bold; color: #64748b;">Overall Composite Score</div>
                    <div class="score-val">${score.compositeScore}% <span style="font-size: 13px; font-weight: normal; color: #64748b;">(Percentile: P${score.percentile})</span></div>
                    ${!isEmp && score.cappedPenaltyPct && score.cappedPenaltyPct > 0 ? `
                        <div style="margin-top: 5px; font-size: 11px; color: #b45309; font-weight: bold;">
                            ⚠️ Validity Adjustment: -${score.cappedPenaltyPct}% (Raw Composite: ${score.rawCompositeScore}% &bull; Final: ${score.compositeScore}%)
                        </div>
                    ` : ''}
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 11px; text-transform: uppercase; font-weight: bold; color: #64748b; margin-bottom: 4px;">Readiness Level</div>
                    <span class="badge" style="background: #dcfce7; color: #166534; border: 1px solid #86efac;">${readiness.labelEn} / ${readiness.labelAr}</span>
                </div>
            </div>
            <div style="margin-top: 12px; font-size: 12px; color: #404041;">${readiness.descEn}</div>
        </div>

        ${validityBanner}

        <div class="battery-grid">
            <div class="battery-card">
                <div style="font-size: 10px; font-weight: bold; color: #64748b; text-transform: uppercase;">01 &bull; Competencies (PQ10)</div>
                <div class="battery-score">${score.personalityScorePct}%</div>
                <div style="font-size: 10px; color: #94a3b8;">${isEmp ? '40 Items (30%)' : '140 Items (28%)'}</div>
            </div>
            <div class="battery-card">
                <div style="font-size: 10px; font-weight: bold; color: #64748b; text-transform: uppercase;">02 &bull; Judgment (SJT)</div>
                <div class="battery-score">${score.sjtScorePct}%</div>
                <div style="font-size: 10px; color: #94a3b8;">${isEmp ? '10 Scenarios (30%)' : '16 Scenarios (22%)'}</div>
            </div>
            ${isEmp ? '' : `
            <div class="battery-card">
                <div style="font-size: 10px; font-weight: bold; color: #64748b; text-transform: uppercase;">03 &bull; Derailers</div>
                <div class="battery-score">${score.derailersEffectiveScorePct}%</div>
                <div style="font-size: 10px; color: #94a3b8;">60 Items (20%)</div>
            </div>
            `}
            <div class="battery-card">
                <div style="font-size: 10px; font-weight: bold; color: #64748b; text-transform: uppercase;">${isEmp ? '03 &bull; Cognitive (GCAT)' : '04 &bull; Cognitive (GCAT)'}</div>
                <div class="battery-score">${score.cognitiveScorePct}%</div>
                <div style="font-size: 10px; color: #94a3b8;">${isEmp ? '30 Items (40%)' : '42 Items (30%)'}</div>
            </div>
        </div>

        <h3>1. ${isEmp ? 'Employment Competencies (12 Competencies)' : 'Personality Dimensions (PQ10 8 Core Competency Traits)'}</h3>
        <table>
            <thead>
                <tr>
                    <th>Competency / Trait</th>
                    <th>Code</th>
                    <th style="text-align: center;">Raw Points</th>
                    <th style="text-align: right;">Score %</th>
                </tr>
            </thead>
            <tbody>
                ${traitRows}
            </tbody>
        </table>

        ${isEmp ? '' : `
        <h3>2. Behavioral Risk Factors (6 Derailer Categories)</h3>
        <table>
            <thead>
                <tr>
                    <th>Category</th>
                    <th style="text-align: center;">Raw Points (Max 40)</th>
                    <th style="text-align: right;">Score %</th>
                </tr>
            </thead>
            <tbody>
                ${derailerRows}
            </tbody>
        </table>
        `}

        <h3>${isEmp ? '2. Cognitive Aptitude Breakdown (GCAT - 30% Verbal, 30% Numerical, 40% Abstract)' : '3. Cognitive Aptitude Breakdown (GCAT Subtests)'}</h3>
        <table>
            <thead>
                <tr>
                    <th>Subtest Dimension</th>
                    <th style="text-align: center;">Questions Correct (${isEmp ? 'Out of 10' : 'Out of 14'})</th>
                    <th style="text-align: right;">Accuracy %</th>
                </tr>
            </thead>
            <tbody>
                ${gcatRows}
            </tbody>
        </table>
    </div>
</body>
</html>`;

    const printWindow = window.open("", "_blank");
    if (printWindow) {
        printWindow.document.write(reportHtml);
        printWindow.document.close();
    } else {
        const blob = new Blob([reportHtml], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${isEmp ? 'Employment_Assessment_Report_' : 'Executive_Assessment_Report_'}${token.substring(0, 8)}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}


function updateTestSidebar(attempt) {
    const sidebarEl = document.getElementById("testSidebar");
    if (!sidebarEl) return;

    const isArabic = document.documentElement.getAttribute("dir") === "rtl";
    const isEmp = attempt && attempt.examType === 'EMPLOYMENT';

    // 1. EMPTY / PENDING DASHBOARD STATE: Show General Instructions
    if (!attempt || attempt.state === "EMPTY" || attempt.state === "INIT" || attempt.state === "ALL_SUBMITTED" || attempt.state === "SCORED") {
        sidebarEl.innerHTML = `
            <div class="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                <div class="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                    <span class="material-symbols-outlined text-2xl">info</span>
                </div>
                <div>
                    <h3 class="font-bold text-sm text-on-surface">${isArabic ? "تعليمات وإرشادات الاختبار" : "General Exam Instructions"}</h3>
                    <p class="text-[11px] text-on-surface-variant">${isArabic ? "إرشادات هامة للمرشحين" : "Key guidelines for candidates"}</p>
                </div>
            </div>
            <div class="flex flex-col gap-3.5">
                <div class="space-y-1.5">
                    <h4 class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-[16px] text-primary">timer</span> 
                        ${isArabic ? "جلسة متواصلة واحدة" : "Continuous Session"}
                    </h4>
                    <p class="text-[11px] text-slate-500 leading-relaxed">
                        ${isArabic 
                            ? (isEmp ? "خصّص حوالي 65 دقيقة من الوقت الهادئ دون انقطاع. المؤقت يعمل بشكل مستمر بمجرد البدء." : "خصّص حوالي 90 دقيقة من الوقت الهادئ دون انقطاع. المؤقت يعمل بشكل مستمر بمجرد البدء.") 
                            : (isEmp ? "Allocate approx. 65 minutes of quiet, uninterrupted time. Timers run continuously once started." : "Allocate approx. 90 minutes of quiet, uninterrupted time. Timers run continuously once started.")}
                    </p>
                </div>
                <div class="space-y-1.5 border-t border-slate-100 pt-3">
                    <h4 class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-[16px] text-primary">psychology</span> 
                        ${isArabic ? "الإجابة العفوية والصادقة" : "Spontaneous Responses"}
                    </h4>
                    <p class="text-[11px] text-slate-500 leading-relaxed">
                        ${isArabic 
                            ? (isEmp ? "في اختبار الكفاءات المهنية، اختر الاستجابة التلقائية التي تمثلك في بيئة العمل اليومية." : "في اختبارات الشخصية والمخاطر، اختر الاستجابة التلقائية التي تمثلك في بيئة العمل اليومية.") 
                            : (isEmp ? "In workplace competency items, choose the first response that naturally represents your behavior." : "In personality & derailer batteries, choose the first response that naturally represents your behavior.")}
                    </p>
                </div>
                <div class="space-y-1.5 border-t border-slate-100 pt-3">
                    <h4 class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-[16px] text-primary">wifi</span> 
                        ${isArabic ? "استقرار النظام والاتصال" : "System & Stability"}
                    </h4>
                    <p class="text-[11px] text-slate-500 leading-relaxed">
                        ${isArabic ? "استخدم اتصال إنترنت مستقر ومتصفح Chrome أو Edge على الحاسوب وتجنب تحديث الصفحة." : "Use a stable internet connection on desktop Chrome or Edge. Avoid refreshing the page during tests."}
                    </p>
                </div>
            </div>
        `;
        return;
    }

    // 2. ACTIVE TEST STATE: Show Progress Tracker
    const currentIndex = (typeof attempt.currentBatteryIndex === 'number') ? attempt.currentBatteryIndex : 0;
    const totalParts = isEmp ? 3 : 4;
    
    sidebarEl.innerHTML = `
        <div class="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
            <div class="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <span class="material-symbols-outlined text-2xl">psychology</span>
            </div>
            <div>
                <h3 class="font-bold text-sm text-on-surface">${isArabic ? "نظرة عامة على التقدم" : "Progress Overview"}</h3>
                <p id="sidebarProgressText" class="text-xs text-on-surface-variant">${isArabic ? `الجزء ${currentIndex + 1} من ${totalParts}` : `Part ${currentIndex + 1} of ${totalParts}`}</p>
            </div>
        </div>
        <nav id="batteryNavList" class="flex flex-col gap-1.5"></nav>
    `;

    const navList = document.getElementById("batteryNavList");
    const batteryTitlesPsychometric = [
        { en: "Personality Assessment", ar: "اختبار الشخصية" },
        { en: "Situational Judgment Test (SJT)", ar: "اختبار الحكم على المواقف" },
        { en: "Derailers Assessment", ar: "اختبار السلوكيات المعطلة" },
        { en: "Cognitive Abilities Test", ar: "اختبار القدرات المعرفية" }
    ];

    const batteryTitlesEmployment = [
        { en: "Workplace Competencies (PQ10)", ar: "اختبار الكفاءات المهنية" },
        { en: "Situational Judgment Test (SJT)", ar: "اختبار حكم المواقف" },
        { en: "Cognitive Abilities Test (GCAT)", ar: "اختبار القدرات المعرفية" }
    ];

    const batteryTitles = isEmp ? batteryTitlesEmployment : batteryTitlesPsychometric;

    let html = "";
    for (let i = 0; i < totalParts; i++) {
        let icon = "radio_button_unchecked";
        let colorClass = "text-slate-400 bg-slate-50";
        let textClass = "text-slate-500";
        let borderClass = "border-transparent bg-transparent";

        if (i < currentIndex) {
            icon = "check_circle";
            colorClass = "text-emerald-600 bg-emerald-50";
            textClass = "text-slate-700 font-semibold";
        } else if (i === currentIndex) {
            icon = "radio_button_checked";
            colorClass = "text-primary bg-primary/10";
            textClass = "text-primary font-bold";
            borderClass = "border-primary/20 bg-primary/5";
        }

        const titleText = isArabic ? batteryTitles[i].ar : batteryTitles[i].en;

        html += `
            <div class="flex items-center gap-3 p-2.5 rounded-lg border ${borderClass} transition-colors">
                <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${colorClass}">
                    <span class="material-symbols-outlined text-[18px]">${icon}</span>
                </div>
                <span class="text-sm ${textClass}">${titleText}</span>
            </div>
        `;
    }
    navList.innerHTML = html;
}

Object.assign(window, {
    openPreBatteryInstructions,
    startActiveBatterySession,
    renderCurrentQuestion,
    loadAssessmentState,
    loadAssessmentHistory
});
