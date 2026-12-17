
"use strict";

/* =========================================
   DAYFLOW — MAIN APPLICATION
========================================= */

const STORAGE_KEY = "dayflow_data_v1";

const DEFAULT_SETTINGS = {
  language: "uz",
  studyDuration: 60,
  schoolStart: "11:00",
  city: "Tashkent",
  country: "Uzbekistan"
};

const PRAYERS = [
  { key: "Fajr", uz: "Bomdod", en: "Fajr", ru: "Фаджр" },
  { key: "Dhuhr", uz: "Peshin", en: "Dhuhr", ru: "Зухр" },
  { key: "Asr", uz: "Asr", en: "Asr", ru: "Аср" },
  { key: "Maghrib", uz: "Shom", en: "Maghrib", ru: "Магриб" },
  { key: "Isha", uz: "Xufton", en: "Isha", ru: "Иша" }
];

const dailyPrayers = PRAYERS;

const TRANSLATIONS = {
  uz: {
    menu: "MENYU",
    dashboard: "Bosh sahifa",
    routine: "Kunlik reja",
    prayer: "Namoz vaqtlari",
    learning: "O‘quv markazi",
    progress: "Mening natijalarim",
    settings: "Sozlamalar",
    tipTitle: "Oldinga harakat qil.",
    tipText: "Har kungi kichik qadamlar katta natija beradi.",
    student: "O‘quvchi profili",
    profile: "O‘quvchi profili", profileLocalMember: "MAHALLIY O‘QUVCHI", profileLocalTag: "MAHALLIY PROFIL", profileTitle: "O‘quvchi profili", profileDescription: "O‘quv maqsadlaring va shaxsiy rivojlanish yo‘lingni boshqar.", studentWorkspace: "O‘QUVCHI MAYDONI", studentAccount: "O‘QUVCHI PROFILI", profileDefaultBio: "Maqsad sari har kuni kichik qadam.", profileComplete: "Profil to‘liqligi", personalDetails: "SHAXSIY MA’LUMOTLAR", editProfile: "Profilni tahrirlash", displayName: "Ko‘rinadigan ism", displayNameHint: "Faqat ilova ichida ko‘rsatiladi.", profileBio: "Qisqa tanishtiruv", profileBioHint: "Shaxsiy yoki aloqa ma’lumotlarini kiritma.", mainGoal: "Asosiy maqsad", goalConsistency: "Har kuni izchil o‘qish", goalKorean: "Koreys tilini o‘rganish", goalJapanese: "Yapon tilini o‘rganish", goalProgramming: "Dasturlashni o‘rganish", goalDongseo: "Dongseo Game Development tayyorgarligi", dailyStudyTarget: "Kunlik o‘qish maqsadi", dailyStudyTargetHint: "Haqiqiy va bajarish mumkin bo‘lgan maqsad tanla.", saveProfile: "Profilni saqlash", learningSnapshot: "O‘QISH KO‘RSATKICHLARI", yourLearning: "O‘qish natijalaring", lessonsCompleted: "Bajarilgan darslar", quizzesPassed: "Muvaffaqiyatli testlar", studyTime: "O‘qish vaqti", courseProgress: "KURS PROGRESSI", progressByAcademy: "Academy bo‘yicha progress", localProfileTitle: "Mahalliy profil", localProfileText: "Profil ma’lumotlari faqat shu brauzer qurilmasida saqlanadi. Hozircha login, email yoki bulutli sinxronlash mavjud emas.", profileSaved: "Profil saqlandi!", learningOverview: "O‘QISH UMUMIY KO‘RSATKICHI", totalStudyTime: "Jami o‘qish vaqti", quizAverage: "TEST NATIJALARI", averageQuizScore: "Testlarning o‘rtacha bali", structuredCourse: "TARTIBLANGAN KURS",
    savedLessonsEyebrow: "KEYIN UCHUN SAQLANGAN", savedLessonsTitle: "Saqlangan darslar", savedLessonsDescription: "Keyin davom ettirmoqchi bo‘lgan mavzularing.", savedLessonsEmpty: "Hozircha saqlangan dars yo‘q.", saveLesson: "Darsni saqlash", removeSavedLesson: "Saqlanganlardan olib tashlash", askTeacherLesson: "AI Teacher’dan so‘rash", courseStructure: "KURS TUZILISHI", courseStructureHint: "Bosqichni tanla, modulni och va darsni ketma-ket bajar.", modulesLabel: "modul", availableLessonsLabel: "mavjud dars", courseNextStep: "Keyingi tavsiya", moduleOpen: "Modulni ochish", moduleLocked: "Keyingi bosqichda", lessonDurationShort: "taxm. 20 daqiqa", savedNow: "Dars saqlandi.", removedSaved: "Saqlanganlardan olib tashlandi.",
    welcomeBack: "XUSH KELIBSAN",
    hello: "Salom,",
    welcomeText: "Bugungi kuningni mazmunli o‘tkaz. Bir qadamdan boshlagin.",
    todayFocus: "BUGUNGI MAQSAD",
    completedTasks: "Bajarilgan vazifalar",
    dailyProgress: "Kunlik progress",
    currentStreak: "Ketma-ket kunlar",
    days: "kun",
    tasksDoneToday: "Bugun bajarilgan vazifalar",
    keepConsistency: "Izchillikni davom ettir",
    yourPlan: "SENING REJANG",
    todaysTasks: "Bugungi vazifalar",
    viewAll: "Barchasi →",
    dailyWorship: "KUNDALIK IBODAT",
    prayerTimes: "Namoz vaqtlari",
    nextPrayer: "KEYINGI NAMOZ",
    loadingPrayer: "Namoz vaqtlari yuklanmoqda...",
    allPrayerTimes: "Barcha namoz vaqtlari",
    quote: "Buyuk ishlar kichik ishlarning birlashishidan yuzaga keladi.",
    quickAccess: "TEZKOR KIRISH",
    continueLearning: "O‘qishni davom ettir",
    startLearning: "O‘rganishni boshlash",
    dailyPlanner: "KUNLIK REJALASHTIRISH",
    routineTitle: "Kunlik rejang",
    routineDescription: "Kuningni muvozanatli rejalashtir va maqsadlaringga erish.",
    addTask: "Vazifa qo‘shish",
    todaysProgress: "BUGUNGI NATIJA",
    routineNote: "Yangi kun boshlanganda kundalik vazifalar yangilanadi. Bajarilgan vazifalar ushbu qurilmada saqlanadi.",
    prayerTitle: "Namoz vaqtlari",
    prayerDescription: "Kundalik namoz jadvalini kuzatib bor.",
    refresh: "Yangilash",
    prayerLocationLabel: "SENING JOYLASHUVING",
    prayerReminderTitle: "Namoz eslatmalari",
    prayerReminderText: "DAYFLOW ochiq turganida eslatmalar olish uchun brauzer bildirishnomalarini yoq.",
    enableNotifications: "Bildirishnomalarni yoqish",
    prayerAccuracy: "Vaqtlar Imom Buxoriy masjidining ochiq Telegram kanalidan olinadi.",
    learningSpace: "SENING O‘QUV MAYDONING",
    backToLearning: "Learning Hub'ga qaytish",
    learningTitle: "Learning Hub",
    learningDescription: "Yangi ko‘nikmalarni o‘rgan va har kuni rivojlan.",
    keepGrowing: "RIVOJLANISHDA DAVOM ET",
    learningFeatureTitle: "Kelajaging bugun o‘rgangan bilimlaringdan boshlanadi.",
    learningFeatureText: "Fanni tanla, yangi bilim ol va natijangni kuzat.",
    subjects: "O‘quv fanlaring",
    chooseSubject: "O‘rganish uchun fan tanla",
    koreanDesc: "Hangul, so‘z boyligi va kundalik koreys tilini o‘rgan.",
    japaneseDesc: "Hiragana, Katakana va oddiy so‘zlardan boshlagin.",
    englishDesc: "Grammatika, tinglab tushunish va so‘z boyligini rivojlantir.",
    programmingDesc: "HTML, CSS va JavaScript bilan dasturlashni o‘rgan.",
    schoolDesc: "Maktab fanlarini takrorla va bilimingni mustahkamla.",
    explore: "O‘rganish →",
    internalLessons: "DAYFLOW DARSLARI",
    chooseLesson: "Darsni tanla",
    lessonHint: "Mavjud darslarni ko‘rish uchun yuqoridagi fanlardan birini tanla.",
    externalResources: "TASHQI MANBALAR",
    learnMore: "Ishonchli platformalardan o‘rgan",
    yourJourney: "SENING RIVOJLANISHING",
    progressTitle: "Mening natijalarim",
    progressDescription: "Har bir bajarilgan vazifa seni maqsadingga yaqinlashtiradi.",
    totalCompleted: "Jami bajarilgan",
    allTimeTasks: "Umumiy bajarilgan vazifalar",
    bestStreak: "Eng yaxshi seriya",
    daysInRow: "Ketma-ket kunlar",
    todayCompleted: "Bugun bajarildi",
    dailyAchievement: "Bugungi natijang",
    milestones: "YUTUQLAR",
    achievements: "Sening yutuqlaring",
    personalize: "SOZLASH",
    settingsTitle: "Sozlamalar",
    settingsDescription: "DAYFLOW’ni o‘zingga moslashtir.",
    generalSettings: "Umumiy sozlamalar",
    appLanguage: "Ilova tili",
    appLanguageDesc: "O‘zingga qulay tilni tanla.",
    schoolStart: "Maktab boshlanish vaqti",
    schoolStartDesc: "Maktabning odatiy boshlanish vaqtini belgilagin.",
    schoolDays: "Maktab kunlari",
    schoolDaysDesc: "Dushanbadan shanbagacha.",
    prayerCity: "Namoz shahri",
    prayerCityDesc: "Namoz vaqtlarini hisoblash uchun shahar.",
    country: "Davlat",
    countryDesc: "Namoz hisob-kitobi uchun davlat.",
    saveSettings: "Sozlamalarni saqlash",
    notificationsSettings: "Bildirishnomalar",
    notificationsDescription: "DAYFLOW ochiq turganida eslatmalar olish uchun bildirishnomalarga ruxsat ber.",
    dataSettings: "Ma’lumotlaring",
    dataDescription: "Vazifalaring va sozlamalaring ushbu brauzerda saqlanadi.",
    exportData: "Zaxira nusxa olish",
    resetData: "Barcha ma’lumotlarni tozalash",
    footerText: "Har kuningni yaxshiroq qil.",
    newTask: "Yangi vazifa",
    taskName: "Vazifa nomi",
    taskTime: "Vaqti",
    taskCategory: "Kategoriya",
    createTask: "Vazifa yaratish",
    schoolTask: "Maktab darslari",
    koreanTask: "Koreys tilini o‘rganish",
    japaneseTask: "Yapon tilini o‘rganish",
    englishTask: "Universitet uchun ingliz tili",
    codingTask: "Dasturlashni o‘rganish",
    reviewTask: "Bugungi bilimlarni takrorlash",
    morningTask: "Kunlik rejangni ko‘rib chiqish",
    personalTask: "Shaxsiy vaqt",
    study: "O‘qish",
    school: "Maktab",
    prayerCategory: "Namoz",
    personal: "Shaxsiy",
    completed: "Bajarildi",
    remaining: "Kutilmoqda",
    noTasks: "Hozircha vazifalar yo‘q.",
    taskAdded: "Vazifa qo‘shildi!",
    settingsSaved: "Sozlamalar saqlandi!",
    notificationGranted: "Bildirishnomalar yoqildi!",
    notificationDenied: "Brauzer bildirishnomalariga ruxsat berilmadi.",
    notificationUnsupported: "Bu brauzer bildirishnomalarni qo‘llab-quvvatlamaydi.",
    prayerError: "Namoz vaqtlarini olib bo‘lmadi. Internetni tekshir.",
    prayerLoading: "Namoz vaqtlari yuklanmoqda...",
    dataExported: "Zaxira nusxa tayyor!",
    resetConfirm: "Barcha DAYFLOW ma’lumotlarini o‘chirmoqchimisiz?",
    resetDone: "Ma’lumotlar tozalandi.",
    taskReminder: "Vazifa vaqti!",
    prayerReminder: "Namoz vaqti!",
    streakAchievement: "Izchil foydalanuvchi",
    taskAchievement: "Birinchi qadam",
    weekAchievement: "Bir haftalik izchillik",
    locked: "Hali ochilmagan",
    unlocked: "Ochildi",
    lessonCompleted: "Dars bajarildi!",
    markLesson: "Darsni tugatdim ✓",
    lessonComplete: "Bajarildi",
    lessonStart: "Boshlash",
    noPrayerData: "Namoz ma’lumotlari mavjud emas.",
    academicEnglishTask: "Universitet uchun ingliz tili",
    timerEyebrow: "DIQQAT BILAN O‘QISH",
    timerTitle: "Dars taymeri",
    selectedDuration: "Tanlangan davomiylik",
    pauseSession: "Pauza",
    startSession: "Boshlash",
    restartSession: "Qayta boshlash",
    resetSession: "Qayta sozlash",
    sessionRunning: "Dars davom etmoqda",
    sessionReady: "Boshlashga tayyor",
    sessionFinished: "Dars yakunlandi",
    listenPronunciation: "Talaffuzni tinglash",
    repeatPhrase: "Tingla, ovoz chiqarib takrorla va iborani yoddan yoz.",
    studyCoach: "OFFLINE DARS YO‘RIQNOMASI",
    thinkItThrough: "Mavzuni mustahkamla",
    coachDescription: "Bu internetga ulanmaydigan mustaqil o‘quv yo‘riqnomasi. Haqiqiy AI suhbat uchun yuqoridagi AI Teacher panelidan foydalan.",
    myNotes: "Mening qaydlarim",
    notesPlaceholder: "Qisqa xulosa yoki savolingni yoz...",
    saveNotes: "Qaydlarni saqlash",
    askPlaceholder: "Nimani tushunmoqchisan? Masalan: misol keltir",
    askCoach: "Offline mashqdan yordam olish",
    notesSaved: "Qaydlaring ushbu qurilmada saqlandi.",
    emptyCoachQuestion: "Avval savol yoki mavzu yoz.",
    weeklyFocus: "Haftalik maktab rejasi",
    weeklyFocusDescription: "Dushanbadan shanbagacha muvozanatli takrorlash rejasi.",
    durationLabel: "Dars davomiyligi",
    durationHint: "30 daqiqadan 3 soatgacha fokuslangan mashg‘ulot tanla.",
    startQuiz: "Testni boshlash",
    markLessonComplete: "Darsni tugatdim",
    completedMark: "Bajarildi ✓",
    revisionRecommended: "Takrorlash tavsiya etiladi",
    quickCheck: "Bilimni tekshirish",
    quizInstruction: "Tushunganingni tekshirish uchun savollarga javob ber.",
    checkAnswers: "Javoblarni tekshirish",
    resultSaved: "Natija saqlandi",
    quizCorrect: "To‘g‘ri",
    quizReview: "Takrorla",
    goodWork: "Barakalla!",
    reviseTopic: "Mavzuni yana takrorlaymiz.",
    revisionToast: "Takrorlash tavsiya qilindi: darsni qayta ko‘rib chiq.",
    quizSavedToast: "Test natijasi saqlandi!"
  },

  en: {
    menu: "MENU",
    dashboard: "Dashboard",
    routine: "Daily Routine",
    prayer: "Prayer Times",
    learning: "Learning Hub",
    progress: "My Progress",
    settings: "Settings",
    tipTitle: "Keep moving forward.",
    tipText: "Small steps every day create big results.",
    student: "Student profile",
    profile: "Student profile", profileLocalMember: "LOCAL STUDENT", profileLocalTag: "LOCAL PROFILE", profileTitle: "Student profile", profileDescription: "Manage your learning goals and personal development journey.", studentWorkspace: "STUDENT WORKSPACE", studentAccount: "STUDENT PROFILE", profileDefaultBio: "Small steps every day, closer to your goal.", profileComplete: "Profile completion", personalDetails: "PERSONAL DETAILS", editProfile: "Edit profile", displayName: "Display name", displayNameHint: "Shown only inside this app.", profileBio: "Short introduction", profileBioHint: "Do not enter private or contact information.", mainGoal: "Main goal", goalConsistency: "Study consistently every day", goalKorean: "Learn Korean", goalJapanese: "Learn Japanese", goalProgramming: "Learn programming", goalDongseo: "Prepare for Dongseo Game Development", dailyStudyTarget: "Daily study target", dailyStudyTargetHint: "Choose a realistic and manageable target.", saveProfile: "Save profile", learningSnapshot: "LEARNING SNAPSHOT", yourLearning: "Your learning results", lessonsCompleted: "Lessons completed", quizzesPassed: "Quizzes passed", studyTime: "Study time", courseProgress: "COURSE PROGRESS", progressByAcademy: "Progress by Academy", localProfileTitle: "Local profile", localProfileText: "Profile details are stored only in this browser on this device. Login, email and cloud sync are not available yet.", profileSaved: "Profile saved!", learningOverview: "LEARNING OVERVIEW", totalStudyTime: "Total study time", quizAverage: "QUIZ RESULTS", averageQuizScore: "Average quiz score", structuredCourse: "STRUCTURED COURSE",
    savedLessonsEyebrow: "SAVED FOR LATER", savedLessonsTitle: "Saved lessons", savedLessonsDescription: "Topics you want to return to later.", savedLessonsEmpty: "You have not saved any lessons yet.", saveLesson: "Save lesson", removeSavedLesson: "Remove saved lesson", askTeacherLesson: "Ask AI Teacher", courseStructure: "COURSE STRUCTURE", courseStructureHint: "Choose a level, open a module and work through lessons in order.", modulesLabel: "modules", availableLessonsLabel: "available lessons", courseNextStep: "Recommended next", moduleOpen: "Open module", moduleLocked: "Coming next", lessonDurationShort: "about 20 min", savedNow: "Lesson saved.", removedSaved: "Removed from saved lessons.",
    welcomeBack: "WELCOME BACK",
    hello: "Hello,",
    welcomeText: "Make today count. One step at a time.",
    todayFocus: "TODAY'S FOCUS",
    completedTasks: "Completed tasks",
    dailyProgress: "Daily progress",
    currentStreak: "Current streak",
    days: "days",
    tasksDoneToday: "Tasks completed today",
    keepConsistency: "Keep your consistency going",
    yourPlan: "YOUR PLAN",
    todaysTasks: "Today's tasks",
    viewAll: "View all →",
    dailyWorship: "DAILY WORSHIP",
    prayerTimes: "Prayer times",
    nextPrayer: "NEXT PRAYER",
    loadingPrayer: "Loading prayer times...",
    allPrayerTimes: "View all prayer times",
    quote: "Great things are done by a series of small things brought together.",
    quickAccess: "QUICK ACCESS",
    continueLearning: "Continue learning",
    startLearning: "Start learning",
    dailyPlanner: "DAILY PLANNER",
    routineTitle: "Your daily routine",
    routineDescription: "Build a balanced day and complete your goals.",
    addTask: "Add task",
    todaysProgress: "TODAY'S PROGRESS",
    routineNote: "Daily tasks refresh automatically when a new day begins. Completed tasks are saved on this device.",
    prayerTitle: "Prayer times",
    prayerDescription: "Keep track of your daily prayer schedule.",
    refresh: "Refresh",
    prayerLocationLabel: "YOUR LOCATION",
    prayerReminderTitle: "Prayer reminders",
    prayerReminderText: "Enable browser notifications to receive reminders while DAYFLOW is open.",
    enableNotifications: "Enable notifications",
    prayerAccuracy: "Times are retrieved from the public Imom Bukhari Mosque Telegram channel.",
    learningSpace: "YOUR LEARNING SPACE",
    backToLearning: "Back to Learning Hub",
    learningTitle: "Learning Hub",
    learningDescription: "Explore new skills and keep growing every day.",
    keepGrowing: "KEEP GROWING",
    learningFeatureTitle: "Your future starts with what you learn today.",
    learningFeatureText: "Choose a subject, learn something new, and track your progress.",
    subjects: "Your subjects",
    chooseSubject: "Choose a subject to explore",
    koreanDesc: "Learn Hangul, vocabulary and everyday Korean.",
    japaneseDesc: "Start with Hiragana, Katakana and basic words.",
    englishDesc: "Improve grammar, listening and vocabulary.",
    programmingDesc: "Build your skills with HTML, CSS and JavaScript.",
    schoolDesc: "Review school subjects and strengthen your knowledge.",
    explore: "Explore →",
    internalLessons: "DAYFLOW LESSONS",
    chooseLesson: "Choose a subject",
    lessonHint: "Select one of the subjects above to see available lessons.",
    externalResources: "EXTERNAL RESOURCES",
    learnMore: "Learn from trusted platforms",
    yourJourney: "YOUR JOURNEY",
    progressTitle: "My progress",
    progressDescription: "Every completed task is a step forward.",
    totalCompleted: "Total completed",
    allTimeTasks: "Tasks completed overall",
    bestStreak: "Best streak",
    daysInRow: "Days in a row",
    todayCompleted: "Today completed",
    dailyAchievement: "Your daily achievement",
    milestones: "MILESTONES",
    achievements: "Your achievements",
    personalize: "PERSONALIZE",
    settingsTitle: "Settings",
    settingsDescription: "Make DAYFLOW work the way you want.",
    generalSettings: "General settings",
    appLanguage: "App language",
    appLanguageDesc: "Choose your preferred language.",
    schoolStart: "School start time",
    schoolStartDesc: "Set your usual school start time.",
    schoolDays: "School days",
    schoolDaysDesc: "Monday through Saturday.",
    prayerCity: "Prayer city",
    prayerCityDesc: "City used to calculate prayer times.",
    country: "Country",
    countryDesc: "Country used for prayer calculations.",
    saveSettings: "Save settings",
    notificationsSettings: "Notifications",
    notificationsDescription: "Allow notifications to receive reminders while DAYFLOW is open.",
    dataSettings: "Your data",
    dataDescription: "Your tasks and preferences are saved in this browser.",
    exportData: "Export backup",
    resetData: "Reset all data",
    footerText: "Designed for a better everyday.",
    newTask: "New task",
    taskName: "Task name",
    taskTime: "Time",
    taskCategory: "Category",
    createTask: "Create task",
    schoolTask: "School lessons",
    koreanTask: "Study Korean",
    japaneseTask: "Study Japanese",
    englishTask: "Academic English for university",
    codingTask: "Study programming",
    reviewTask: "Review today's learning",
    morningTask: "Review your daily plan",
    personalTask: "Personal time",
    study: "Study",
    school: "School",
    prayerCategory: "Prayer",
    personal: "Personal",
    completed: "Completed",
    remaining: "Remaining",
    noTasks: "No tasks yet.",
    taskAdded: "Task added!",
    settingsSaved: "Settings saved!",
    notificationGranted: "Notifications enabled!",
    notificationDenied: "Browser notification permission was not granted.",
    notificationUnsupported: "This browser does not support notifications.",
    prayerError: "Could not load prayer times. Check your internet connection.",
    prayerLoading: "Loading prayer times...",
    dataExported: "Backup is ready!",
    resetConfirm: "Delete all DAYFLOW data?",
    resetDone: "Data has been cleared.",
    taskReminder: "Task reminder!",
    prayerReminder: "Prayer time!",
    streakAchievement: "Consistent learner",
    taskAchievement: "First step",
    weekAchievement: "One-week consistency",
    locked: "Not unlocked yet",
    unlocked: "Unlocked",
    lessonCompleted: "Lesson completed!",
    markLesson: "Mark as completed ✓",
    lessonComplete: "Completed",
    lessonStart: "Start",
    noPrayerData: "Prayer information is unavailable.",
    academicEnglishTask: "Academic English for university",
    timerEyebrow: "FOCUSED STUDY",
    timerTitle: "Lesson timer",
    selectedDuration: "Selected duration",
    pauseSession: "Pause",
    startSession: "Start session",
    restartSession: "Start again",
    resetSession: "Reset",
    sessionRunning: "Session in progress",
    sessionReady: "Ready when you are",
    sessionFinished: "Session complete",
    listenPronunciation: "Listen to pronunciation",
    repeatPhrase: "Listen, repeat aloud, then write the phrase from memory.",
    studyCoach: "OFFLINE LESSON GUIDE",
    thinkItThrough: "Think it through",
    coachDescription: "This is a separate offline study guide. Use the AI Teacher panel above for a live AI conversation when its server is connected.",
    myNotes: "My notes",
    notesPlaceholder: "Write a short summary or a question...",
    saveNotes: "Save notes",
    askPlaceholder: "What would you like to understand? Try: give me an example",
    askCoach: "Ask the offline guide",
    notesSaved: "Your notes are saved on this device.",
    emptyCoachQuestion: "Write a question or topic to review first.",
    weeklyFocus: "Weekly school focus",
    weeklyFocusDescription: "A balanced Monday–Saturday revision rotation.",
    durationLabel: "Lesson duration",
    durationHint: "Choose a focused session from 30 minutes to 3 hours.",
    startQuiz: "Start lesson quiz",
    markLessonComplete: "Mark lesson complete",
    completedMark: "Completed ✓",
    revisionRecommended: "Revision recommended",
    quickCheck: "Quick knowledge check",
    quizInstruction: "Answer the questions to check your understanding.",
    checkAnswers: "Check answers",
    resultSaved: "Result saved",
    quizCorrect: "Correct",
    quizReview: "Review",
    goodWork: "Good work!",
    reviseTopic: "Let's revise this topic.",
    revisionToast: "Revision suggested: review this lesson and try again.",
    quizSavedToast: "Quiz result saved to your progress!"
  },

  ru: {
    menu: "МЕНЮ",
    dashboard: "Главная",
    routine: "Распорядок дня",
    prayer: "Время намаза",
    learning: "Обучение",
    progress: "Мой прогресс",
    settings: "Настройки",
    tipTitle: "Продолжай двигаться вперёд.",
    tipText: "Маленькие шаги каждый день приводят к большим результатам.",
    student: "Профиль ученика",
    welcomeBack: "С ВОЗВРАЩЕНИЕМ",
    hello: "Привет,",
    welcomeText: "Сделай сегодняшний день полезным. Шаг за шагом.",
    todayFocus: "ЦЕЛЬ НА СЕГОДНЯ",
    completedTasks: "Выполненные задачи",
    dailyProgress: "Дневной прогресс",
    currentStreak: "Дней подряд",
    days: "дней",
    tasksDoneToday: "Задачи, выполненные сегодня",
    keepConsistency: "Продолжай быть последовательным",
    yourPlan: "ТВОЙ ПЛАН",
    todaysTasks: "Задачи на сегодня",
    viewAll: "Все →",
    dailyWorship: "ЕЖЕДНЕВНАЯ МОЛИТВА",
    prayerTimes: "Время намаза",
    nextPrayer: "СЛЕДУЮЩИЙ НАМАЗ",
    loadingPrayer: "Загрузка времени намаза...",
    allPrayerTimes: "Все времена намаза",
    quote: "Великие дела складываются из множества маленьких дел.",
    quickAccess: "БЫСТРЫЙ ДОСТУП",
    continueLearning: "Продолжить обучение",
    startLearning: "Начать обучение",
    dailyPlanner: "ПЛАНИРОВАНИЕ ДНЯ",
    routineTitle: "Твой распорядок дня",
    routineDescription: "Планируй день и достигай своих целей.",
    addTask: "Добавить задачу",
    todaysProgress: "ПРОГРЕСС ЗА СЕГОДНЯ",
    routineNote: "Задачи обновляются с наступлением нового дня. Выполненные задачи сохраняются на этом устройстве.",
    prayerTitle: "Время намаза",
    prayerDescription: "Следи за ежедневным расписанием намаза.",
    refresh: "Обновить",
    prayerLocationLabel: "ТВОЁ МЕСТОПОЛОЖЕНИЕ",
    prayerReminderTitle: "Напоминания о намазе",
    prayerReminderText: "Включи уведомления браузера, чтобы получать напоминания, пока DAYFLOW открыт.",
    enableNotifications: "Включить уведомления",
    prayerAccuracy: "Время загружается из открытого Telegram-канала мечети Имама Бухари.",
    learningSpace: "ТВОЁ ПРОСТРАНСТВО ОБУЧЕНИЯ",
    learningTitle: "Learning Hub",
    learningDescription: "Изучай новые навыки и развивайся каждый день.",
    keepGrowing: "ПРОДОЛЖАЙ РАСТИ",
    learningFeatureTitle: "Твоё будущее начинается с того, что ты изучаешь сегодня.",
    learningFeatureText: "Выбери предмет, узнай что-то новое и следи за прогрессом.",
    subjects: "Твои предметы",
    chooseSubject: "Выбери предмет для изучения",
    koreanDesc: "Изучай хангыль, лексику и повседневный корейский.",
    japaneseDesc: "Начни с хираганы, катаканы и простых слов.",
    englishDesc: "Улучшай грамматику, аудирование и словарный запас.",
    programmingDesc: "Изучай HTML, CSS и JavaScript.",
    schoolDesc: "Повторяй школьные предметы и укрепляй знания.",
    explore: "Открыть →",
    internalLessons: "УРОКИ DAYFLOW",
    chooseLesson: "Выбери предмет",
    lessonHint: "Выбери один из предметов выше, чтобы увидеть уроки.",
    externalResources: "ВНЕШНИЕ РЕСУРСЫ",
    learnMore: "Учись на проверенных платформах",
    yourJourney: "ТВОЁ РАЗВИТИЕ",
    progressTitle: "Мой прогресс",
    progressDescription: "Каждая выполненная задача приближает тебя к цели.",
    totalCompleted: "Всего выполнено",
    allTimeTasks: "Все выполненные задачи",
    bestStreak: "Лучшая серия",
    daysInRow: "Дней подряд",
    todayCompleted: "Сегодня выполнено",
    dailyAchievement: "Твой результат за сегодня",
    milestones: "ДОСТИЖЕНИЯ",
    achievements: "Твои достижения",
    personalize: "ПЕРСОНАЛИЗАЦИЯ",
    settingsTitle: "Настройки",
    settingsDescription: "Настрой DAYFLOW под себя.",
    generalSettings: "Общие настройки",
    appLanguage: "Язык приложения",
    appLanguageDesc: "Выбери удобный язык.",
    schoolStart: "Начало занятий",
    schoolStartDesc: "Укажи обычное время начала занятий.",
    schoolDays: "Учебные дни",
    schoolDaysDesc: "С понедельника по субботу.",
    prayerCity: "Город для намаза",
    prayerCityDesc: "Город для расчёта времени намаза.",
    country: "Страна",
    countryDesc: "Страна для расчёта времени.",
    saveSettings: "Сохранить настройки",
    notificationsSettings: "Уведомления",
    notificationsDescription: "Разреши уведомления, чтобы получать напоминания, пока DAYFLOW открыт.",
    dataSettings: "Твои данные",
    dataDescription: "Задачи и настройки сохраняются в этом браузере.",
    exportData: "Экспортировать копию",
    resetData: "Сбросить все данные",
    footerText: "Каждый день — лучше.",
    newTask: "Новая задача",
    taskName: "Название задачи",
    taskTime: "Время",
    taskCategory: "Категория",
    createTask: "Создать задачу",
    schoolTask: "Школьные занятия",
    koreanTask: "Изучать корейский",
    japaneseTask: "Изучать японский",
    englishTask: "Изучать английский",
    codingTask: "Изучать программирование",
    reviewTask: "Повторить сегодняшние уроки",
    morningTask: "Посмотреть план на день",
    personalTask: "Личное время",
    study: "Учёба",
    school: "Школа",
    prayerCategory: "Намаз",
    personal: "Личное",
    completed: "Выполнено",
    remaining: "Ожидает",
    noTasks: "Пока нет задач.",
    taskAdded: "Задача добавлена!",
    settingsSaved: "Настройки сохранены!",
    notificationGranted: "Уведомления включены!",
    notificationDenied: "Разрешение на уведомления не получено.",
    notificationUnsupported: "Этот браузер не поддерживает уведомления.",
    prayerError: "Не удалось загрузить время намаза. Проверь интернет.",
    prayerLoading: "Загрузка времени намаза...",
    dataExported: "Резервная копия готова!",
    resetConfirm: "Удалить все данные DAYFLOW?",
    resetDone: "Данные очищены.",
    taskReminder: "Напоминание о задаче!",
    prayerReminder: "Время намаза!",
    streakAchievement: "Постоянство",
    taskAchievement: "Первый шаг",
    weekAchievement: "Неделя постоянства",
    locked: "Пока не открыто",
    unlocked: "Открыто",
    lessonCompleted: "Урок завершён!",
    markLesson: "Отметить выполненным ✓",
    lessonComplete: "Выполнено",
    lessonStart: "Начать",
    noPrayerData: "Информация о намазе недоступна."
  }
};

const LESSONS = {
  korean: [
    {
      title: "Hangul — Korean alphabet",
      description: "Learn the basic Korean writing system.",
      content: `
        <h3>What is Hangul?</h3>
        <p>Hangul is the Korean writing system. It uses consonants and vowels to build syllable blocks.</p>
        <h3>Basic vowels</h3>
        <p><code>ㅏ</code> = a &nbsp; <code>ㅓ</code> = eo &nbsp; <code>ㅗ</code> = o &nbsp; <code>ㅜ</code> = u</p>
        <h3>Basic consonants</h3>
        <p><code>ㄱ</code> = g/k &nbsp; <code>ㄴ</code> = n &nbsp; <code>ㄷ</code> = d/t &nbsp; <code>ㅁ</code> = m</p>
        <h3>Try it</h3>
        <p>Combine ㄱ + ㅏ to make 가 (ga).</p>
      `
    },
    {
      title: "Korean greetings",
      description: "Learn some useful everyday expressions.",
      content: `
        <h3>Useful expressions</h3>
        <p><code>안녕하세요</code> — Hello</p>
        <p><code>감사합니다</code> — Thank you</p>
        <p><code>네</code> — Yes</p>
        <p><code>아니요</code> — No</p>
        <p><code>안녕히 가세요</code> — Goodbye (to someone leaving)</p>
      `
    }
  ],

  japanese: [
    {
      title: "Hiragana — あいうえお",
      description: "Start learning the Japanese writing system.",
      content: `
        <h3>What is Hiragana?</h3>
        <p>Hiragana is one of the basic Japanese writing systems.</p>
        <h3>Five basic vowels</h3>
        <p><code>あ</code> = a &nbsp; <code>い</code> = i &nbsp; <code>う</code> = u &nbsp; <code>え</code> = e &nbsp; <code>お</code> = o</p>
        <h3>Practice</h3>
        <p>Read the five characters aloud and write each one several times in your notebook.</p>
      `
    },
    {
      title: "Basic Japanese greetings",
      description: "Learn simple everyday expressions.",
      content: `
        <h3>Useful expressions</h3>
        <p><code>こんにちは</code> — Hello</p>
        <p><code>ありがとう</code> — Thank you</p>
        <p><code>はい</code> — Yes</p>
        <p><code>いいえ</code> — No</p>
        <p><code>さようなら</code> — Goodbye</p>
      `
    }
  ],

  programming: [
    {
      title: "HTML — page structure",
      description: "Understand the basic structure of an HTML document.",
      content: `
        <h3>What is HTML?</h3>
        <p>HTML describes the structure and content of a web page.</p>
        <h3>Basic elements</h3>
        <p><code>&lt;h1&gt;</code> creates a main heading.</p>
        <p><code>&lt;p&gt;</code> creates a paragraph.</p>
        <p><code>&lt;a&gt;</code> creates a link.</p>
        <p><code>&lt;img&gt;</code> displays an image.</p>
        <h3>Practice</h3>
        <p>Create a simple page with a heading and two paragraphs.</p>
      `
    },
    {
      title: "CSS — styling",
      description: "Learn how to change the appearance of a page.",
      content: `
        <h3>What is CSS?</h3>
        <p>CSS controls the appearance and layout of HTML elements.</p>
        <h3>Example</h3>
        <p><code>color: red;</code> changes text color.</p>
        <p><code>font-size: 20px;</code> changes text size.</p>
        <p><code>margin: 10px;</code> adds outer spacing.</p>
        <p><code>padding: 10px;</code> adds inner spacing.</p>
      `
    },
    {
      title: "JavaScript — first steps",
      description: "Learn about variables and simple output.",
      content: `
        <h3>What is JavaScript?</h3>
        <p>JavaScript adds interaction and behavior to websites.</p>
        <h3>Variables</h3>
        <p><code>const name = "Alex";</code></p>
        <p><code>let score = 10;</code></p>
        <h3>Output</h3>
        <p><code>console.log("Hello!");</code></p>
      `
    }
  ],

  school: [
    {
      title: "Mathematics — algebra basics",
      description: "Review variables and simple equations.",
      content: `
        <h3>What is a variable?</h3>
        <p>A variable represents a number or another value. We often use letters such as x and y.</p>
        <h3>Example</h3>
        <p><code>x + 5 = 12</code></p>
        <p>Subtract 5 from both sides: x = 7.</p>
        <h3>Practice</h3>
        <p>Try solving: x + 8 = 15.</p>
      `
    },
    {
      title: "Physics — motion and speed",
      description: "Understand distance, time, speed and basic motion.",
      content: `
        <h3>Core idea</h3>
        <p>Physics describes how objects move and interact.</p>
        <h3>Speed formula</h3>
        <p><code>speed = distance / time</code></p>
        <p>If an object travels 100 metres in 20 seconds, its average speed is 5 m/s.</p>
        <h3>Practice</h3>
        <p>Calculate the speed of an object that travels 60 metres in 10 seconds.</p>
      `
    },
    {
      title: "Computer Science — algorithms",
      description: "Learn how algorithms and data representation work.",
      content: `
        <h3>What is an algorithm?</h3>
        <p>An algorithm is a clear sequence of steps used to solve a problem.</p>
        <h3>Important ideas</h3>
        <p>Input → Processing → Output</p>
        <p>Computers represent information using binary digits: 0 and 1.</p>
        <h3>Practice</h3>
        <p>Write three clear steps for finding the largest number in a list.</p>
      `
    },
    {
      title: "Game Development Fundamentals",
      description: "Explore game loops, input, physics and game objects.",
      content: `
        <h3>What is game development?</h3>
        <p>Game development combines programming, design, art, sound and testing.</p>
        <h3>Core systems</h3>
        <p>Game loop: read input, update the world, then render a frame.</p>
        <p>Game objects represent characters, props, cameras and other entities.</p>
        <h3>Practice</h3>
        <p>Plan a simple game character and list three actions the player can control.</p>
      `
    },
    {
      title: "Academic English for University",
      description: "Build reading and technical vocabulary for university study.",
      content: `
        <h3>Why academic English?</h3>
        <p>English helps students understand documentation, lectures and international learning resources.</p>
        <h3>Useful study skills</h3>
        <p>Identify the main idea, underline key terms and summarize a paragraph in your own words.</p>
        <h3>Practice</h3>
        <p>Choose a short technology article and write a three-sentence summary.</p>
      `
    }
  ]
};


// Expanded structured curriculum: pronunciation, reading, writing, listening and grammar.
LESSONS.korean.push(
  { title: "Hangul — syllable blocks", description: "Build and read simple Korean syllables.", speak: "가 나 다 라 마 바 사 아 자 차", content: `<h3>How syllable blocks work</h3><p>Korean letters are arranged into syllable blocks. A basic block often combines a consonant and a vowel.</p><p><code>ㄱ + ㅏ = 가</code> · <code>ㄴ + ㅏ = 나</code> · <code>ㅁ + ㅏ = 마</code></p><h3>Reading practice</h3><p>Read 가, 나, 다, 마 slowly, then write each block in your notebook.</p><h3>Writing practice</h3><p>Write each block five times and notice the stroke order.</p>` },
  { title: "Korean vocabulary and particles", description: "Learn useful words and simple sentence structure.", speak: "저는 학생입니다. 물을 마셔요.", content: `<h3>Useful words</h3><p><code>학생</code> student · <code>학교</code> school · <code>물</code> water · <code>책</code> book</p><h3>Particles</h3><p><code>은/는</code> marks a topic. <code>을/를</code> marks an object.</p><h3>Example</h3><p><code>저는 책을 읽어요.</code> — I read a book.</p><h3>Writing task</h3><p>Write one short sentence using 저는 and one using 을/를.</p>` },
  { title: "Korean grammar — polite present", description: "Understand common polite present-tense endings.", speak: "저는 한국어를 공부해요. 매일 연습해요.", content: `<h3>Polite present tense</h3><p>Many everyday verbs use the polite ending <code>-아요 / -어요</code>. The exact form depends on the verb stem.</p><p><code>가다 → 가요</code> (go) · <code>먹다 → 먹어요</code> (eat) · <code>공부하다 → 공부해요</code> (study)</p><h3>Speaking</h3><p>Say each example aloud, then make a sentence about something you do every day.</p>` },
  { title: "Korean listening and speaking", description: "Practise listening, shadowing and short introductions.", speak: "안녕하세요. 저는 학생입니다. 한국어를 공부해요.", content: `<h3>Listen and repeat</h3><p>Use the Listen button to hear the sample sentence. Repeat it slowly, then at a natural pace.</p><h3>Short introduction</h3><p><code>안녕하세요. 저는 학생입니다.</code> — Hello. I am a student.</p><p><code>한국어를 공부해요.</code> — I study Korean.</p><h3>Reading</h3><p>Read the two sentences without looking at the translation, then explain their meaning in your own words.</p>` }
);
LESSONS.japanese.push(
  { title: "Hiragana — full basic chart", description: "Read the five vowel rows and build kana recognition.", speak: "あ い う え お か き く け こ", content: `<h3>Vowel row</h3><p><code>あ a · い i · う u · え e · お o</code></p><h3>K row</h3><p><code>か ka · き ki · く ku · け ke · こ ko</code></p><h3>Practice</h3><p>Read each character aloud, cover the romaji, and write the kana from memory.</p>` },
  { title: "Katakana — loanwords", description: "Recognise Katakana and common borrowed words.", speak: "コーヒー テレビ バス", content: `<h3>What is Katakana?</h3><p>Katakana is commonly used for foreign loanwords, names and emphasis.</p><p><code>コーヒー</code> coffee · <code>テレビ</code> television · <code>バス</code> bus</p><h3>Writing</h3><p>Copy the three words and identify the long-vowel mark <code>ー</code>.</p>` },
  { title: "Japanese vocabulary and particles", description: "Build simple sentences with は and を.", speak: "私は学生です。本を読みます。", content: `<h3>Useful words</h3><p><code>学生</code> student · <code>学校</code> school · <code>本</code> book · <code>水</code> water</p><h3>Particles</h3><p><code>は</code> marks the topic. <code>を</code> marks the direct object.</p><p><code>私は本を読みます。</code> — I read a book.</p><h3>Writing</h3><p>Write one sentence about yourself using <code>私は</code>.</p>` },
  { title: "Japanese grammar — polite forms", description: "Learn basic です and ます sentence patterns.", speak: "私は学生です。毎日日本語を勉強します。", content: `<h3>Polite sentences</h3><p><code>です</code> is commonly used in polite noun and adjective sentences. <code>ます</code> is a polite verb ending.</p><p><code>私は学生です。</code> — I am a student.</p><p><code>勉強します。</code> — I study.</p><h3>Practice</h3><p>Make a short introduction and read it aloud.</p>` },
  { title: "Japanese listening and reading", description: "Practise short everyday phrases and reading for meaning.", speak: "おはようございます。ありがとうございます。", content: `<h3>Listening</h3><p>Play the sample audio, listen for familiar sounds, and repeat each phrase.</p><h3>Reading</h3><p><code>おはようございます。</code> — Good morning.</p><p><code>ありがとうございます。</code> — Thank you very much.</p><h3>Speaking</h3><p>Say each phrase clearly, paying attention to rhythm rather than speed.</p>` }
);
LESSONS.korean.push(
  { title: "Intermediate — past tense and connectors", description: "Talk about completed actions and connect ideas.", speak: "어제 학교에 갔어요. 그리고 친구를 만났어요.", content: `<h3>Past tense</h3><p>A common polite past ending is <code>-았어요 / -었어요</code>. For example, <code>가다 → 갔어요</code> and <code>먹다 → 먹었어요</code>.</p><h3>Connect ideas</h3><p><code>그리고</code> means “and / then”. <code>하지만</code> means “but”.</p><h3>Reading practice</h3><p><code>어제 학교에 갔어요. 그리고 친구를 만났어요.</code> — Yesterday I went to school. Then I met a friend.</p>` },
  { title: "Intermediate — describing plans", description: "Express intentions and future plans politely.", speak: "주말에 한국어를 공부할 거예요.", content: `<h3>Future intention</h3><p><code>-(으)ㄹ 거예요</code> is commonly used to talk about a future plan.</p><p><code>공부하다 → 공부할 거예요</code> — I will study.</p><h3>Speaking task</h3><p>Say one sentence about what you plan to do tomorrow and one about the weekend.</p>` },
  { title: "Advanced — honorific language", description: "Recognise respectful expressions in formal situations.", speak: "선생님께서 오십니다. 말씀해 주세요.", content: `<h3>Respectful language</h3><p>Korean uses honorific forms to show respect. The subject honorific marker <code>-(으)시-</code> appears in many respectful verb forms.</p><p><code>오다 → 오시다</code> and a polite formal form can be <code>오십니다</code>.</p><h3>Usage</h3><p>Choose expressions based on the relationship and situation. Listen to how speakers address teachers, elders and customers.</p>` }
);
LESSONS.japanese.push(
  { title: "Intermediate — past tense", description: "Use polite past forms to describe what happened.", speak: "昨日、本を読みました。", content: `<h3>Polite past tense</h3><p>Many polite verbs ending in <code>ます</code> change to <code>ました</code> for the past.</p><p><code>読みます → 読みました</code> — read.</p><h3>Example</h3><p><code>昨日、本を読みました。</code> — I read a book yesterday.</p><h3>Practice</h3><p>Make one sentence about something you did yesterday.</p>` },
  { title: "Intermediate — adjectives and descriptions", description: "Describe people and objects with basic adjective patterns.", speak: "この本はおもしろいです。", content: `<h3>い-adjectives</h3><p><code>おもしろい</code> means interesting. A polite sentence is <code>おもしろいです</code>.</p><h3>な-adjectives</h3><p><code>しずか</code> means quiet; before a noun it becomes <code>しずかな</code>.</p><h3>Practice</h3><p>Describe a book, a place and a person using one adjective each.</p>` },
  { title: "Advanced — respectful expressions", description: "Recognise common polite and respectful language choices.", speak: "こちらへどうぞ。少々お待ちください。", content: `<h3>Polite service expressions</h3><p><code>こちらへどうぞ</code> — This way, please.</p><p><code>少々お待ちください</code> — Please wait a moment.</p><h3>Context matters</h3><p>Japanese uses different levels of politeness depending on the setting. Learn common phrases as complete expressions and notice who is speaking to whom.</p>` },
  { title: "Advanced — longer reading and summaries", description: "Find the main idea and summarise a short passage.", speak: "毎日少しずつ勉強すると、新しい言葉を覚えやすくなります。", content: `<h3>Reading strategy</h3><p>Read once for the main idea. Read again and mark key words. Then summarise the passage in one or two sentences.</p><p><code>毎日少しずつ勉強すると、新しい言葉を覚えやすくなります。</code></p><p>Meaning: If you study a little every day, it becomes easier to remember new words.</p><h3>Writing task</h3><p>Write a short summary in your own words.</p>` }
);

LESSONS.programming.push(
  { title: "JavaScript — conditions and functions", description: "Use decisions and reusable blocks of code.", content: `<h3>Conditions</h3><p><code>if</code> runs code when a condition is true.</p><pre><code>if (score >= 70) {\n  console.log("Passed");\n}</code></pre><h3>Functions</h3><p>Functions package reusable instructions.</p><pre><code>function greet(name) {\n  return "Hello " + name;\n}</code></pre><h3>Practice</h3><p>Write a function that adds two numbers and returns the result.</p>` },
  { title: "Web problem solving", description: "Break a small feature into clear implementation steps.", content: `<h3>Problem-solving workflow</h3><p>1. Describe the expected behavior. 2. Identify inputs and outputs. 3. Split the work into small steps. 4. Test normal and edge cases.</p><h3>Practice</h3><p>Plan a task-list feature: add a task, mark it complete, and remove it. Write the steps before coding.</p>` }
,
  { title: "Intermediate — CSS Flexbox", description: "Arrange interface elements with flexible layouts.", content: `<h3>Flex container</h3><p><code>display: flex</code> turns an element into a flex container.</p><p><code>justify-content</code> controls the main axis; <code>align-items</code> controls the cross axis.</p><h3>Practice</h3><p>Create a navigation row with a logo on the left and links on the right. Test <code>gap</code> and <code>flex-wrap</code>.</p>` },
  { title: "Intermediate — DOM and events", description: "Connect JavaScript to buttons and page elements.", content: `<h3>Select an element</h3><p><code>document.querySelector()</code> selects the first matching element.</p><h3>Listen for an event</h3><pre><code>button.addEventListener("click", () => {
  message.textContent = "Hello!";
});</code></pre><h3>Practice</h3><p>Build a button that changes a paragraph when clicked.</p>` },
  { title: "Advanced — debugging and clean code", description: "Find errors and make code easier to maintain.", content: `<h3>Debugging steps</h3><p>Read the exact error, find the relevant line, inspect values, isolate the smallest failing case, and test the fix.</p><h3>Clean code</h3><p>Use clear names, small functions, consistent formatting and comments for non-obvious decisions.</p><h3>Practice</h3><p>Take a small script and split it into functions with one clear responsibility each.</p>` }
);


// Expanded School / Dongseo pathway: two structured lessons for each core subject.
LESSONS.school.push(
  { title: "Mathematics — multi-step linear equations", description: "Solve equations with brackets and variables on both sides.", content: `<h3>Keep both sides balanced</h3><p>An equation stays equal when you perform the same operation on both sides. First simplify brackets, then collect variable terms and constants.</p><h3>Worked example</h3><p><code>2(x + 3) = 14</code></p><p>Expand: <code>2x + 6 = 14</code>. Subtract 6: <code>2x = 8</code>. Divide by 2: <code>x = 4</code>.</p><h3>Check your answer</h3><p>Substitute x = 4: 2(4 + 3) = 14, so the result is correct.</p><h3>Practice</h3><p>Solve <code>3(x - 2) = 15</code> and verify your answer by substitution.</p>` },
  { title: "Mathematics — coordinates and gradients", description: "Read coordinate pairs and understand the slope of a straight line.", content: `<h3>The coordinate plane</h3><p>A point is written as (x, y). Move horizontally along x first, then vertically along y. The origin is (0, 0).</p><h3>Gradient</h3><p>For two points, gradient <code>m = (y₂ - y₁) / (x₂ - x₁)</code>. It describes how much y changes for each unit of x.</p><h3>Worked example</h3><p>From (1, 2) to (3, 6): m = (6 - 2) / (3 - 1) = 2.</p><h3>Practice</h3><p>Plot (0, 1) and (2, 5), then calculate the gradient.</p>` },
  { title: "Physics — Newton’s laws and forces", description: "Connect forces, mass and acceleration with Newton’s second law.", content: `<h3>What is a force?</h3><p>A force is a push or pull. Forces can change an object's motion, direction or shape.</p><h3>Newton’s second law</h3><p><code>F = m × a</code>. Force is measured in newtons (N), mass in kilograms (kg), and acceleration in metres per second squared (m/s²).</p><h3>Worked example</h3><p>A 2 kg object accelerates at 3 m/s². F = 2 × 3 = 6 N.</p><h3>Practice</h3><p>Find the force needed to accelerate a 4 kg object at 2 m/s². State the unit.</p>` },
  { title: "Physics — work, energy and power", description: "Understand how work transfers energy and how power measures its rate.", content: `<h3>Work</h3><p>When a force moves an object in the force direction, work is <code>W = F × d</code>, measured in joules (J).</p><h3>Power</h3><p>Power is the rate of doing work: <code>P = W / t</code>, measured in watts (W).</p><h3>Worked example</h3><p>A 10 N force moves a box 3 m. Work = 10 × 3 = 30 J. If this takes 5 s, power = 30 / 5 = 6 W.</p><h3>Practice</h3><p>A 20 N force moves an object 2 m in 4 s. Calculate work and average power.</p>` },
  { title: "Computer Science — binary numbers", description: "Convert small binary numbers and understand place values.", content: `<h3>Binary place values</h3><p>Binary uses only 0 and 1. From right to left, the place values are 1, 2, 4, 8, 16 and so on.</p><h3>Worked example</h3><p><code>1011₂ = 8 + 0 + 2 + 1 = 11₁₀</code>.</p><h3>Why computers use binary</h3><p>Digital circuits can represent two stable states, which map naturally to 0 and 1.</p><h3>Practice</h3><p>Convert <code>1101₂</code> to decimal by adding the place values where a 1 appears.</p>` },
  { title: "Computer Science — variables, conditions and loops", description: "Model simple program logic with sequence, selection and repetition.", content: `<h3>Three basic control structures</h3><p><strong>Sequence</strong> runs steps in order. <strong>Selection</strong> chooses a path using a condition. <strong>Iteration</strong> repeats a block.</p><h3>Pseudocode example</h3><pre><code>score = 0
FOR each answer
  IF answer is correct
    score = score + 1
  ENDIF
ENDFOR</code></pre><h3>Practice</h3><p>Write pseudocode that checks whether a number is positive, negative or zero.</p>` },
  { title: "Game Development — design and prototyping", description: "Turn a simple game idea into a small, testable prototype plan.", content: `<h3>Start with a clear player goal</h3><p>A useful game concept describes the player's goal, the main action, the challenge and the feedback.</p><h3>Prototype before polishing</h3><p>A prototype tests the core mechanic with simple shapes and placeholder visuals. It helps answer: is the action understandable and enjoyable?</p><h3>Mini design brief</h3><p>Write: player goal, controls, obstacle, success condition and one failure condition.</p><h3>Practice</h3><p>Plan a tiny 2D collecting game with one player, three objects and one clear win condition.</p>` },
  { title: "Game Development — 2D coordinates and vectors", description: "Use positions, directions and simple vectors to describe game movement.", content: `<h3>Position and direction</h3><p>A 2D position can be represented as (x, y). A movement vector describes a change: (Δx, Δy).</p><h3>Worked example</h3><p>A character at (2, 3) moves by (1, -2). New position = (2 + 1, 3 - 2) = (3, 1).</p><h3>Speed and frame time</h3><p>For consistent movement, game code commonly multiplies velocity by elapsed frame time (delta time).</p><h3>Practice</h3><p>Start at (4, 1), apply vector (-2, 3), and calculate the new position.</p>` },
  { title: "Academic English — technical vocabulary in context", description: "Infer the meaning of unfamiliar technical words using context and word parts.", content: `<h3>Read around the word</h3><p>Look at the sentence before and after an unfamiliar term. Examples, contrast words and definitions often reveal its meaning.</p><h3>Use word parts</h3><p>Prefixes, roots and suffixes can provide clues. For example, <em>re-</em> often means again, while <em>pre-</em> means before.</p><h3>Build a glossary</h3><p>Record the term, a short definition in your own words and one original example sentence.</p><h3>Practice</h3><p>Choose five terms from a programming or game-development article and create a mini glossary.</p>` },
  { title: "Academic English — structured paragraphs and summaries", description: "Write a focused paragraph with a clear claim, support and conclusion.", content: `<h3>Paragraph structure</h3><p>A strong academic paragraph usually has a topic sentence, supporting explanation or evidence, and a closing sentence.</p><h3>Summarise accurately</h3><p>Keep the central idea, remove minor details and use your own wording. Do not add opinions that were not in the source.</p><h3>Simple structure</h3><p>Claim → explanation → example → concluding sentence.</p><h3>Practice</h3><p>Write a 5–6 sentence paragraph explaining why testing is important in game development.</p>` }
);


const CURRICULUM = {
  korean: {
    outcomes: { uz: "Hangulni o‘qish, kundalik suhbat qurish va grammatikani bosqichma-bosqich o‘zlashtirish.", en: "Read Hangul, build everyday conversations and develop grammar step by step." },
    levels: [
      { id:"beginner", name:{uz:"Beginner",en:"Beginner"}, subtitle:{uz:"Poydevor",en:"Foundations"}, modules:[
        { title:{uz:"Hangul va yozuv tizimi",en:"Hangul & writing system"}, description:{uz:"Unlilar, undoshlar va bo‘g‘in bloklari.",en:"Vowels, consonants and syllable blocks."}, lessons:[0,2] },
        { title:{uz:"Birinchi suhbatlar",en:"First conversations"}, description:{uz:"Salomlashish va kundalik iboralar.",en:"Greetings and everyday expressions."}, lessons:[1] },
        { title:{uz:"Lug‘at va gap tuzilishi",en:"Vocabulary & sentence building"}, description:{uz:"Asosiy so‘zlar, 은/는 va 을/를.",en:"Core vocabulary and the 은/는 and 을/를 particles."}, lessons:[3,4] },
        { title:{uz:"Tinglash va gapirish",en:"Listening & speaking"}, description:{uz:"Qisqa tanishtiruv va talaffuz mashqlari.",en:"Short introductions and pronunciation practice."}, lessons:[5] }
      ]},
      { id:"intermediate", name:{uz:"Intermediate",en:"Intermediate"}, subtitle:{uz:"Mustahkamlash",en:"Build fluency"}, modules:[
        { title:{uz:"O‘tgan zamon va bog‘lovchilar",en:"Past tense & connectors"}, description:{uz:"Voqealarni ketma-ket aytish.",en:"Describe completed actions and connect ideas."}, lessons:[6] },
        { title:{uz:"Rejalar va kelajak",en:"Plans & future intentions"}, description:{uz:"Reja va niyatlarni ifodalash.",en:"Talk about plans and intentions."}, lessons:[7] }
      ]},
      { id:"advanced", name:{uz:"Advanced",en:"Advanced"}, subtitle:{uz:"Yuqori bosqich",en:"Advanced use"}, modules:[
        { title:{uz:"Hurmat shakllari",en:"Honorific language"}, description:{uz:"Rasmiy va hurmatli nutq.",en:"Respectful language in formal situations."}, lessons:[8] },
        { title:{uz:"TOPIK o‘qish va tinglash",en:"TOPIK reading & listening"}, description:{uz:"Imtihon formatidagi matnlar va audio mashqlar.",en:"Exam-style reading passages and listening practice."}, planned:true }
      ]}
    ]
  },
  japanese: {
    outcomes: { uz:"Hiragana va Katakanani o‘qish, sodda gaplar tuzish hamda JLPT yo‘nalishida rivojlanish.", en:"Read Hiragana and Katakana, build simple sentences and progress toward JLPT skills." },
    levels: [
      { id:"beginner", name:{uz:"Beginner",en:"Beginner"}, subtitle:{uz:"Yozuv va asoslar",en:"Scripts & basics"}, modules:[
        { title:{uz:"Hiragana asoslari",en:"Hiragana foundations"}, description:{uz:"Asosiy belgilar, tovushlar va jadval.",en:"Core characters, sounds and the kana chart."}, lessons:[0,2] },
        { title:{uz:"Katakana va o‘zlashma so‘zlar",en:"Katakana & loanwords"}, description:{uz:"Katakana belgilarini tanish va o‘qish.",en:"Recognise and read Katakana loanwords."}, lessons:[3] },
        { title:{uz:"Salomlashish va kundalik iboralar",en:"Greetings & everyday phrases"}, description:{uz:"Oddiy muloqot uchun kerakli iboralar.",en:"Useful phrases for simple conversations."}, lessons:[1] },
        { title:{uz:"Lug‘at va grammatika",en:"Vocabulary & grammar"}, description:{uz:"は va を bilan sodda gaplar, です va ます.",en:"Simple sentences with は and を, plus です and ます."}, lessons:[4,5] },
        { title:{uz:"Tinglash va o‘qish",en:"Listening & reading"}, description:{uz:"Qisqa iboralarni tinglash va tushunish.",en:"Listen to and understand short everyday phrases."}, lessons:[6] }
      ]},
      { id:"intermediate", name:{uz:"Intermediate",en:"Intermediate"}, subtitle:{uz:"Gap tuzish",en:"Sentence building"}, modules:[
        { title:{uz:"O‘tgan zamon",en:"Past tense"}, description:{uz:"Kecha va avval sodir bo‘lgan voqealar.",en:"Talk about events that happened in the past."}, lessons:[7] },
        { title:{uz:"Sifatlar va tasvirlash",en:"Adjectives & descriptions"}, description:{uz:"Narsa, joy va odamlarni tasvirlash.",en:"Describe objects, places and people."}, lessons:[8] }
      ]},
      { id:"advanced", name:{uz:"Advanced",en:"Advanced"}, subtitle:{uz:"Aniqlik va ravonlik",en:"Accuracy & fluency"}, modules:[
        { title:{uz:"Hurmatli ifodalar",en:"Respectful expressions"}, description:{uz:"Vaziyatga mos muloyim nutq.",en:"Choose polite expressions for different situations."}, lessons:[9] },
        { title:{uz:"Uzunroq matnlar va xulosa",en:"Longer reading & summaries"}, description:{uz:"Asosiy fikrni topish va qisqa xulosa yozish.",en:"Identify the main idea and write a concise summary."}, lessons:[10] },
        { title:{uz:"JLPT tayyorgarligi",en:"JLPT preparation"}, description:{uz:"Darajaga mos lug‘at, grammatika va sinovlar.",en:"Level-based vocabulary, grammar and mock practice."}, planned:true }
      ]}
    ]
  },
  programming: {
    outcomes: { uz:"HTML, CSS va JavaScript asoslaridan mustaqil web loyihalar yaratish va kodni xatolardan tozalashgacha.", en:"Progress from HTML, CSS and JavaScript basics to building web projects and debugging code." },
    levels: [
      { id:"beginner", name:{uz:"Beginner",en:"Beginner"}, subtitle:{uz:"Web poydevori",en:"Web foundations"}, modules:[
        { title:{uz:"HTML — sahifa tuzilishi",en:"HTML — page structure"}, description:{uz:"Semantik teglar, sarlavha, matn va havolalar.",en:"Semantic tags, headings, text and links."}, lessons:[0] },
        { title:{uz:"CSS — dizayn va stillar",en:"CSS — styling & design"}, description:{uz:"Rang, shrift, margin va padding.",en:"Colour, typography, margin and padding."}, lessons:[1] },
        { title:{uz:"JavaScript — ilk qadamlar",en:"JavaScript — first steps"}, description:{uz:"O‘zgaruvchilar va dastlabki buyruqlar.",en:"Variables and your first instructions."}, lessons:[2] },
        { title:{uz:"Muammoni bosqichlarga ajratish",en:"Breaking down problems"}, description:{uz:"Vazifani rejalash va yechimni tekshirish.",en:"Plan a feature and test its behaviour."}, lessons:[4] }
      ]},
      { id:"intermediate", name:{uz:"Intermediate",en:"Intermediate"}, subtitle:{uz:"Interfeys va mantiq",en:"Layouts & interaction"}, modules:[
        { title:{uz:"JavaScript shartlari va funksiyalar",en:"JavaScript conditions & functions"}, description:{uz:"if, qayta ishlatiladigan funksiyalar va return.",en:"if statements, reusable functions and return values."}, lessons:[3] },
        { title:{uz:"CSS Flexbox",en:"CSS Flexbox"}, description:{uz:"Main axis, cross axis, gap va flex-wrap.",en:"Main axis, cross axis, gap and flex-wrap."}, lessons:[5] },
        { title:{uz:"DOM va hodisalar",en:"DOM & events"}, description:{uz:"Element tanlash va click hodisalarini boshqarish.",en:"Select elements and respond to click events."}, lessons:[6] }
      ]},
      { id:"advanced", name:{uz:"Advanced",en:"Advanced"}, subtitle:{uz:"Sifatli kod",en:"Code quality"}, modules:[
        { title:{uz:"Debugging va toza kod",en:"Debugging & clean code"}, description:{uz:"Xatoni topish, tekshirish va kodni tartiblash.",en:"Find errors, verify fixes and organise code."}, lessons:[7] },
        { title:{uz:"Portfolio loyihasi",en:"Portfolio project"}, description:{uz:"Bir nechta mavzuni birlashtiradigan yakuniy web loyiha.",en:"A final web project combining several skills."}, planned:true }
      ]}
    ]
  },
  school: {
    outcomes: { uz:"Maktab fanlarini mustahkamlash va Dongseo University Game Development yo‘nalishiga kerak bo‘ladigan poydevorni qurish.", en:"Strengthen school subjects and build foundations for the Game Development pathway at Dongseo University." },
    levels: [
      { id:"foundation", name:{uz:"Core Foundations",en:"Core Foundations"}, subtitle:{uz:"Maktab fanlari",en:"School subjects"}, modules:[
        { title:{uz:"Matematika",en:"Mathematics"}, description:{uz:"Algebra, o‘zgaruvchilar va tenglamalar.",en:"Algebra, variables and equations."}, lessons:[0,5,6] },
        { title:{uz:"Fizika",en:"Physics"}, description:{uz:"Harakat, kuch, energiya va quvvat.",en:"Motion, forces, energy and power."}, lessons:[1,7,8] },
        { title:{uz:"Computer Science",en:"Computer Science"}, description:{uz:"Algoritmlar, ikkilik sanoq tizimi va boshqaruv mantiqi.",en:"Algorithms, binary numbers and control logic."}, lessons:[2,9,10] },
        { title:{uz:"Game Development Fundamentals",en:"Game Development Fundamentals"}, description:{uz:"Game loop, prototiplash, koordinatalar va vektorlar.",en:"Game loops, prototyping, coordinates and vectors."}, lessons:[3,11,12] },
        { title:{uz:"Academic English",en:"Academic English"}, description:{uz:"Texnik lug‘at, akademik paragraf va xulosa yozish.",en:"Technical vocabulary, academic paragraphs and summaries."}, lessons:[4,13,14] }
      ]},
      { id:"applied", name:{uz:"Applied Skills",en:"Applied Skills"}, subtitle:{uz:"Amaliy tayyorgarlik",en:"Applied preparation"}, modules:[
        { title:{uz:"Game uchun matematika va fizika",en:"Math & physics for games"}, description:{uz:"Vektorlar, koordinatalar, tezlik va oddiy harakat modellari.",en:"Vectors, coordinates, speed and simple motion models."}, planned:true },
        { title:{uz:"Dasturlash asoslari",en:"Programming foundations"}, description:{uz:"Algoritmni kodga aylantirish va kichik mashqlar.",en:"Turn algorithms into code and complete small exercises."}, planned:true }
      ]},
      { id:"pathway", name:{uz:"Game Development Pathway",en:"Game Development Pathway"}, subtitle:{uz:"Universitetga tayyorgarlik",en:"University preparation"}, modules:[
        { title:{uz:"3D va game engine asoslari",en:"3D & game engine foundations"}, description:{uz:"3D koordinatalar, sahna, kamera va o‘yin obyektlari.",en:"3D coordinates, scenes, cameras and game objects."}, planned:true },
        { title:{uz:"Yakuniy Game Development loyihasi",en:"Final Game Development project"}, description:{uz:"Rejalash, prototip, test va portfolio taqdimoti.",en:"Plan, prototype, test and present a portfolio project."}, planned:true }
      ]}
    ]
  }
};

const RESOURCES = [
  { name: "King Sejong Institute", subject: "Korean", url: "https://www.iksi.or.kr/" },
  { name: "Naver Dictionary", subject: "Korean", url: "https://dict.naver.com/" },
  { name: "IRODORI", subject: "Japanese", url: "https://www.irodori.jpf.go.jp/en/" },
  { name: "Renshuu", subject: "Japanese", url: "https://www.renshuu.org/" },
  { name: "freeCodeCamp", subject: "Programming", url: "https://www.freecodecamp.org/" },
  { name: "MDN Web Docs", subject: "Programming", url: "https://developer.mozilla.org/" },
  { name: "Khan Academy", subject: "Mathematics", url: "https://www.khanacademy.org/" },
  { name: "British Council LearnEnglish", subject: "Academic English", url: "https://learnenglish.britishcouncil.org/" },
  { name: "PhET Simulations", subject: "Physics", url: "https://phet.colorado.edu/" },
  { name: "CS50", subject: "Computer Science", url: "https://cs50.harvard.edu/x/" },
  { name: "Dongseo University", subject: "Game Development pathway", url: "https://www.dongseo.ac.kr/eng/" }
];

/* =========================================
   STATE AND STORAGE
========================================= */

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!saved || typeof saved !== "object") {
      return {
        settings: { ...DEFAULT_SETTINGS },
        date: getDateKey(),
        tasks: [],
        history: {},
        bestStreak: 0,
        lessonDone: [],
        lessonQuizResults: {},
        learningMinutes: 0,
        lastLessonBySubject: {},
        studySessions: {},
        learningSeconds: 0,
        lessonNotes: {},
        lessonSteps: {},
        profile: { name: "", bio: "", goal: "consistency", dailyTarget: 60 },
        learningByDate: {},
        savedLessons: [],
        reviewSchedule: {},
        quizAttempts: [],
        assignmentSubmissions: {},
        lessonChallenges: {}
      };
    }

    return {
      settings: { ...DEFAULT_SETTINGS, ...(saved.settings || {}) },
      date: saved.date || getDateKey(),
      tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
      history: saved.history && typeof saved.history === "object" ? saved.history : {},
      bestStreak: Number(saved.bestStreak) || 0,
      lessonDone: Array.isArray(saved.lessonDone) ? saved.lessonDone : [],
      lessonQuizResults: saved.lessonQuizResults && typeof saved.lessonQuizResults === "object" ? saved.lessonQuizResults : {},
      learningMinutes: Number(saved.learningMinutes) || 0,
      lastLessonBySubject: saved.lastLessonBySubject && typeof saved.lastLessonBySubject === "object" ? saved.lastLessonBySubject : {},
      studySessions: saved.studySessions && typeof saved.studySessions === "object" ? saved.studySessions : {},
      learningSeconds: Number(saved.learningSeconds) || (Number(saved.learningMinutes) || 0) * 60,
      lessonNotes: saved.lessonNotes && typeof saved.lessonNotes === "object" ? saved.lessonNotes : {},
      lessonSteps: saved.lessonSteps && typeof saved.lessonSteps === "object" ? saved.lessonSteps : {},
      profile: { name: "", bio: "", goal: "consistency", dailyTarget: 60, ...(saved.profile && typeof saved.profile === "object" ? saved.profile : {}) },
      learningByDate: saved.learningByDate && typeof saved.learningByDate === "object" ? saved.learningByDate : {},
      savedLessons: Array.isArray(saved.savedLessons) ? saved.savedLessons.filter(id => typeof id === "string" && /^[a-z]+_\d+$/.test(id)) : [],
      reviewSchedule: saved.reviewSchedule && typeof saved.reviewSchedule === "object" ? saved.reviewSchedule : {},
      quizAttempts: Array.isArray(saved.quizAttempts) ? saved.quizAttempts.slice(-100) : [],
      assignmentSubmissions: saved.assignmentSubmissions && typeof saved.assignmentSubmissions === "object" ? saved.assignmentSubmissions : {},
      lessonChallenges: saved.lessonChallenges && typeof saved.lessonChallenges === "object" ? saved.lessonChallenges : {}
    };
  } catch (error) {
    console.warn("Could not read saved DAYFLOW data:", error);

    return {
      settings: { ...DEFAULT_SETTINGS },
      date: getDateKey(),
      tasks: [],
      history: {},
      bestStreak: 0,
      lessonDone: [],
      lessonQuizResults: {},
      learningMinutes: 0,
      lastLessonBySubject: {},
      studySessions: {},
      learningSeconds: 0,
      lessonNotes: {},
      lessonSteps: {},
      profile: { name: "", bio: "", goal: "consistency", dailyTarget: 60 },
      learningByDate: {},
      savedLessons: [],
      reviewSchedule: {},
      quizAttempts: [],
      assignmentSubmissions: {},
      lessonChallenges: {}
    };
  }
}

let appData = loadData();
let prayerData = null;
let prayerDateISO = null;
let currentSubject = null;
let lastReminderMinute = "";
let toastTimeout = null;

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (error) {
    console.error("Could not save DAYFLOW data:", error);
    showToast("Could not save data. Check browser storage.");
  }
}

function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLanguage() {
  return appData.settings.language === "en" ? "en" : "uz";
}

function t(key) {
  const language = getLanguage();
  return TRANSLATIONS[language][key] || TRANSLATIONS.en[key] || key;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

/* =========================================
   DAILY TASK GENERATION
========================================= */

function makeId() {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function getDefaultTasks() {
  const day = new Date().getDay();
  const isSchoolDay = day >= 1 && day <= 6;
  const tasks = [
    {
      id: makeId(),
      titleKey: "morningTask",
      title: "",
      time: "08:00",
      category: "personal",
      done: false,
      custom: false
    }
  ];

  if (isSchoolDay) {
    tasks.push({
      id: makeId(),
      titleKey: "schoolTask",
      title: "",
      time: appData.settings.schoolStart || "11:00",
      category: "school",
      done: false,
      custom: false
    });
  }

  const studyPlans = [
    { titleKey: "koreanTask", time: "16:00", category: "study" },
    { titleKey: "englishTask", time: "17:00", category: "study" },
    { titleKey: "codingTask", time: "18:00", category: "study" },
    { titleKey: "reviewTask", time: "19:00", category: "personal" }
  ];

  // Rotate the language focus to keep the week varied.
  const languageTask = {
    titleKey: day % 2 === 0 ? "japaneseTask" : "koreanTask",
    time: "16:00",
    category: "study"
  };

  const selectedPlans = [
    languageTask,
    { titleKey: "englishTask", time: "17:00", category: "study" },
    { titleKey: "codingTask", time: "18:00", category: "study" }
  ];

  if (day === 0) {
    selectedPlans.splice(0, selectedPlans.length,
      { titleKey: "japaneseTask", time: "16:00", category: "study" },
      { titleKey: "reviewTask", time: "17:00", category: "personal" }
    );
  } else if (day === 6) {
    selectedPlans.push({ titleKey: "reviewTask", time: "19:00", category: "personal" });
  }

  selectedPlans.forEach(plan => {
    tasks.push({
      id: makeId(),
      titleKey: plan.titleKey,
      title: "",
      time: plan.time,
      category: plan.category,
      done: false,
      custom: false
    });
  });

  tasks.push({
    id: makeId(),
    titleKey: "personalTask",
    title: "",
    time: "20:00",
    category: "personal",
    done: false,
    custom: false
  });

  return tasks;
}

function ensureToday() {
  const today = getDateKey();

  if (appData.date !== today) {
    appData.date = today;
    appData.tasks = getDefaultTasks();
    saveData();
  }

  if (!Array.isArray(appData.tasks) || appData.tasks.length === 0) {
    appData.tasks = getDefaultTasks();
    saveData();
  }
}

function getTaskTitle(task) {
  return task.titleKey ? t(task.titleKey) : task.title;
}

function sortTasks() {
  appData.tasks.sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));
}

/* =========================================
   TASK RENDERING AND PROGRESS
========================================= */

function getTaskCounts() {
  const completed = appData.tasks.filter(task => task.done).length;
  const total = appData.tasks.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  return { completed, total, percent };
}

function renderTask(task, compact = false) {
  const categoryLabel = t(task.category === "school"
    ? "school"
    : task.category === "prayer"
      ? "prayerCategory"
      : task.category === "personal"
        ? "personal"
        : "study");

  return `
    <div class="task-item ${task.done ? "completed" : ""}">
      <input
        class="task-check"
        type="checkbox"
        data-task-id="${escapeHTML(task.id)}"
        ${task.done ? "checked" : ""}
        aria-label="${task.done ? t("completed") : t("remaining")}"
      >

      <div class="task-info">
        <strong>${escapeHTML(getTaskTitle(task))}</strong>
        <small>${task.done ? t("completed") : t("remaining")}</small>
      </div>

      <span class="task-category">${escapeHTML(categoryLabel)}</span>
      <span class="task-time">${escapeHTML(task.time || "--:--")}</span>

      ${!compact && task.custom ? `
        <button class="delete-task" data-delete-task="${escapeHTML(task.id)}" aria-label="Delete task">×</button>
      ` : ""}
    </div>
  `;
}

function renderTasks() {
  sortTasks();

  const dashboardTasks = document.getElementById("dashboardTasks");
  const allTasks = document.getElementById("allTasks");

  const preview = appData.tasks.slice(0, 5);

  dashboardTasks.innerHTML = preview.length
    ? preview.map(task => renderTask(task, true)).join("")
    : `<div class="empty-state">${t("noTasks")}</div>`;

  allTasks.innerHTML = appData.tasks.length
    ? appData.tasks.map(task => renderTask(task, false)).join("")
    : `<div class="empty-state">${t("noTasks")}</div>`;

  const counts = getTaskCounts();

  document.getElementById("completedCount").textContent = counts.completed;
  document.getElementById("progressPercent").textContent = `${counts.percent}%`;
  document.getElementById("miniProgressBar").style.width = `${counts.percent}%`;

  document.getElementById("routineProgressText").textContent =
    `${counts.percent}% ${getLanguage() === "uz" ? "bajarildi" : getLanguage() === "ru" ? "выполнено" : "completed"}`;

  document.getElementById("routineProgressBar").style.width = `${counts.percent}%`;
  document.getElementById("progressToday").textContent = `${counts.percent}%`;

  document.querySelectorAll("[data-task-id]").forEach(input => {
    input.addEventListener("change", () => {
      toggleTask(input.dataset.taskId, input.checked);
    });
  });

  document.querySelectorAll("[data-delete-task]").forEach(button => {
    button.addEventListener("click", () => {
      deleteTask(button.dataset.deleteTask);
    });
  });
}

function toggleTask(id, done) {
  const task = appData.tasks.find(item => item.id === id);
  if (!task) return;

  task.done = done;

  const today = getDateKey();
  if (!appData.history[today]) {
    appData.history[today] = { completed: 0 };
  }

  appData.history[today].completed = appData.tasks.filter(item => item.done).length;

  saveData();
  renderTasks();
  renderProgress();
}

function deleteTask(id) {
  appData.tasks = appData.tasks.filter(task => task.id !== id);
  saveData();
  renderTasks();
  renderProgress();
}

function addTask(title, time, category) {
  appData.tasks.push({
    id: makeId(),
    title: title.trim(),
    time,
    category,
    done: false,
    custom: true
  });

  saveData();
  renderTasks();
  showToast(t("taskAdded"));
}

/* =========================================
   STREAK AND ACHIEVEMENTS
========================================= */

function getStreak() {
  let streak = 0;
  const date = new Date();

  const todayKey = getDateKey(date);
  const todayDone = appData.history[todayKey]?.completed || 0;

  // If today is not completed yet, allow yesterday's streak to remain visible.
  if (todayDone === 0) {
    date.setDate(date.getDate() - 1);
  }

  while (true) {
    const key = getDateKey(date);
    const record = appData.history[key];

    if (!record || record.completed < 1) break;

    streak++;
    date.setDate(date.getDate() - 1);
  }

  return streak;
}

function getTotalCompleted() {
  return Object.values(appData.history).reduce((sum, record) => {
    return sum + (Number(record.completed) || 0);
  }, 0);
}

function renderProgress() {
  const streak = getStreak();
  const total = getTotalCompleted();

  appData.bestStreak = Math.max(appData.bestStreak, streak);
  saveData();

  document.getElementById("streakCount").textContent = streak;
  document.getElementById("totalCompleted").textContent = total;
  document.getElementById("bestStreak").textContent = appData.bestStreak;
  if (document.getElementById("profilePage")) renderStudentProfile();
  renderLearningOverview();

  const completedLessons = appData.lessonDone.length;
  const passedQuizzes = Object.values(appData.lessonQuizResults).filter(result => Number(result.score) >= 70).length;

  const achievements = [
    {
      icon: "📚",
      title: "Learning path progress",
      description: `${completedLessons} lessons completed · ${passedQuizzes} quizzes passed · ${Math.floor((appData.learningSeconds || 0) / 3600)}h ${Math.floor(((appData.learningSeconds || 0) % 3600) / 60)}m studied`,
      unlocked: completedLessons > 0
    },
    {
      icon: "🚀",
      title: t("taskAchievement"),
      description: total >= 1 ? t("unlocked") : t("locked"),
      unlocked: total >= 1
    },
    {
      icon: "🔥",
      title: t("streakAchievement"),
      description: streak >= 3 ? t("unlocked") : t("locked"),
      unlocked: streak >= 3
    },
    {
      icon: "🏆",
      title: t("weekAchievement"),
      description: streak >= 7 ? t("unlocked") : t("locked"),
      unlocked: streak >= 7
    }
  ];

  document.getElementById("achievementsList").innerHTML = achievements.map(item => `
    <div class="achievement ${item.unlocked ? "" : "locked"}">
      <div class="achievement-icon">${item.icon}</div>
      <div>
        <strong>${escapeHTML(item.title)}</strong>
        <small>${escapeHTML(item.description)}</small>
      </div>
    </div>
  `).join("");
}

/* =========================================
   PRAYER TIMES
========================================= */

function cleanPrayerTime(value) {
  if (!value) return "--:--";
  return String(value).split(" ")[0].trim();
}

function prayerName(prayer) {
  return prayer[getLanguage()] || prayer.en;
}

async function loadPrayerTimes() {
  const workerURL = "https://dayflow-prayer.zohitovabubakr.workers.dev/";
  const sourceName = {
    uz: "Imom Buxoriy masjidi jadvali",
    en: "Imom Bukhari Mosque timetable",
    ru: "Расписание мечети Имама Бухари"
  };

  const locationText = sourceName[getLanguage()] || sourceName.uz;
  document.getElementById("prayerLocation").textContent = locationText;
  document.getElementById("prayerCityHeading").textContent = locationText;

  document.getElementById("dashboardPrayerList").innerHTML =
    `<p class="muted">${t("prayerLoading")}</p>`;
  document.getElementById("allPrayerTimes").innerHTML =
    `<div class="panel loading-card">${t("prayerLoading")}</div>`;

  try {
    const response = await fetch(workerURL, {
      method: "GET",
      headers: { "Accept": "application/json" },
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Prayer Worker returned ${response.status}`);
    }

    const result = await response.json();
    const requiredKeys = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

    if (!result || !result.times || !result.dateISO ||
        !requiredKeys.every(key => /^\d{2}:\d{2}$/.test(String(result.times[key] || "")))) {
      throw new Error("Worker response is missing valid prayer times or date.");
    }

    prayerData = result.times;
    prayerDateISO = String(result.dateISO);

    const dateParts = prayerDateISO.split("-").map(Number);
    const validDate = dateParts.length === 3 &&
      dateParts[0] > 2000 && dateParts[1] >= 1 && dateParts[1] <= 12 &&
      dateParts[2] >= 1 && dateParts[2] <= 31;

    if (!validDate) {
      throw new Error("Worker returned an invalid date.");
    }

    const scheduleDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
    document.getElementById("prayerDate").textContent =
      new Intl.DateTimeFormat(getLanguage(), {
        day: "numeric", month: "long", year: "numeric"
      }).format(scheduleDate);

    renderPrayerTimes();
  } catch (error) {
    console.error("Prayer time error:", error);
    prayerData = null;
    prayerDateISO = null;

    document.getElementById("dashboardPrayerList").innerHTML =
      `<p class="muted">${t("prayerError")}</p>`;
    document.getElementById("allPrayerTimes").innerHTML =
      `<div class="panel loading-card">${t("prayerError")}</div>`;
    document.getElementById("nextPrayerName").textContent = t("noPrayerData");
    document.getElementById("nextPrayerTime").textContent = "--:--";
  }
}

function getNextPrayer() {
  if (!prayerData) return null;

  const now = new Date();
  const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  if (prayerDateISO && prayerDateISO !== todayISO) {
    const scheduleDate = new Date(`${prayerDateISO}T00:00:00`);
    const todayDate = new Date(`${todayISO}T00:00:00`);
    if (scheduleDate > todayDate) {
      const fajr = cleanPrayerTime(prayerData.Fajr);
      return { ...PRAYERS[0], time: fajr, tomorrow: true };
    }
    return null;
  }

  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  for (const prayer of dailyPrayers) {
    const time = cleanPrayerTime(prayerData[prayer.key]);
    if (!/^\d{2}:\d{2}$/.test(time)) continue;

    const [hours, minutes] = time.split(":").map(Number);
    const prayerMinutes = hours * 60 + minutes;

    if (prayerMinutes > currentMinutes) {
      return { ...prayer, time };
    }
  }

  // If all prayers for today have passed, the next Fajr is tomorrow.
  const fajr = cleanPrayerTime(prayerData.Fajr);
  return { ...PRAYERS[0], time: fajr, tomorrow: true };
}

function renderPrayerTimes() {
  if (!prayerData) return;

  const next = getNextPrayer();

  document.getElementById("nextPrayerName").textContent =
    next ? prayerName(next) : t("noPrayerData");

  document.getElementById("nextPrayerTime").textContent =
    next ? next.time : "--:--";

  const miniKeys = ["Fajr", "Dhuhr", "Asr"];

  document.getElementById("dashboardPrayerList").innerHTML = miniKeys.map(key => {
    const prayer = PRAYERS.find(item => item.key === key);
    return `
      <div class="prayer-mini-item">
        <span>${escapeHTML(prayerName(prayer))}</span>
        <strong>${escapeHTML(cleanPrayerTime(prayerData[key]))}</strong>
      </div>
    `;
  }).join("");

  const nextKey = next?.key;

  document.getElementById("allPrayerTimes").innerHTML = PRAYERS.map(prayer => {
    const time = cleanPrayerTime(prayerData[prayer.key]);
    const isNext = prayer.key === nextKey && !next?.tomorrow;

    return `
      <article class="prayer-card ${isNext ? "active-prayer" : ""}">
        <div class="prayer-symbol">☾</div>
        <h3>${escapeHTML(prayerName(prayer))}</h3>
        <strong>${escapeHTML(time)}</strong>
        <small>${isNext ? t("nextPrayer") : escapeHTML(prayer.key)}</small>
      </article>
    `;
  }).join("");
}

/* =========================================
   NOTIFICATIONS AND REMINDERS
========================================= */

async function enableNotifications() {
  if (!("Notification" in window)) {
    showToast(t("notificationUnsupported"));
    return;
  }

  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      showToast(t("notificationGranted"));
      new Notification("DAYFLOW", {
        body: t("notificationGranted"),
        icon: "icon.svg"
      });
    } else {
      showToast(t("notificationDenied"));
    }
  } catch (error) {
    console.error("Notification permission error:", error);
    showToast(t("notificationDenied"));
  }
}

function sendNotification(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return;
  }

  try {
    const notification = new Notification(title, {
      body,
      icon: "icon.svg",
      tag: `dayflow-${Date.now()}`
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };
  } catch (error) {
    console.warn("Could not send notification:", error);
  }
}

function checkReminders() {
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const today = getDateKey();
  const minuteKey = `${today}_${currentTime}`;

  if (lastReminderMinute === minuteKey) return;
  lastReminderMinute = minuteKey;

  // Task reminders
  appData.tasks.forEach(task => {
    if (task.time === currentTime && !task.done) {
      sendNotification(t("taskReminder"), getTaskTitle(task));
    }
  });

  // Only trigger prayer reminders when the fetched timetable is for today.
  if (prayerData && prayerDateISO === today) {
    PRAYERS.forEach(prayer => {
      const time = cleanPrayerTime(prayerData[prayer.key]);

      if (time === currentTime) {
        sendNotification(t("prayerReminder"), prayerName(prayer));
      }
    });
  }
}

/* =========================================
   STUDENT PROFILE
========================================= */

const PROFILE_GOALS = {
  consistency: { uz: "Izchil o‘quvchi", en: "Consistent learner" },
  korean: { uz: "Koreys tili", en: "Korean language" },
  japanese: { uz: "Yapon tili", en: "Japanese language" },
  programming: { uz: "Dasturlash", en: "Programming" },
  dongseo: { uz: "Dongseo Game Development", en: "Dongseo Game Development" }
};

function getProfileInitials(name) {
  const clean = String(name || "").trim();
  if (!clean) return "S";
  return clean.split(/\s+/).slice(0, 2).map(part => Array.from(part)[0]).join("").toUpperCase();
}

function getDailyStudySeconds() {
  return Math.max(0, Number(appData.learningByDate?.[getDateKey()]) || 0);
}

function getStudyTimeLabel() {
  const total = Math.max(0, Number(appData.learningSeconds) || 0);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return `${hours}h ${minutes}m`;
}

function renderStudentProfile() {
  const profile = appData.profile || (appData.profile = { name: "", bio: "", goal: "consistency", dailyTarget: 60 });
  const name = String(profile.name || "").trim() || (getLanguage() === "en" ? "DAYFLOW Student" : "DAYFLOW o‘quvchisi");
  const bio = String(profile.bio || "").trim() || t("profileDefaultBio");
  const initials = getProfileInitials(profile.name);
  const goal = PROFILE_GOALS[profile.goal] || PROFILE_GOALS.consistency;
  const lang = getLanguage();
  const goalLabel = goal[lang];
  ["profileHeroAvatar", "sidebarProfileAvatar"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = initials; });
  const heroName = document.getElementById("profileHeroName"); if (heroName) heroName.textContent = name;
  const welcomeName = document.getElementById("welcomeName"); if (welcomeName) welcomeName.textContent = profile.name ? `${profile.name}.` : (lang === "en" ? "there." : "o‘quvchi.");
  const heroBio = document.getElementById("profileHeroBio"); if (heroBio) heroBio.textContent = bio;
  const goalTag = document.getElementById("profileGoalTag"); if (goalTag) goalTag.textContent = goalLabel;
  const sidebarName = document.getElementById("sidebarProfileName"); if (sidebarName) sidebarName.textContent = name;

  const lessons = Object.values(LESSONS).reduce((sum, list) => sum + list.length, 0);
  const completed = appData.lessonDone.length;
  const passed = Object.values(appData.lessonQuizResults).filter(result => Number(result.score) >= 70).length;
  const profileFields = [profile.name, profile.bio, profile.goal && profile.goal !== "consistency", Number(profile.dailyTarget) > 0].filter(Boolean).length;
  const completion = Math.round(profileFields / 4 * 100);
  const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  setText("profileCompletion", `${completion}%`);
  setText("profileLessonsDone", String(completed));
  setText("profileQuizzesPassed", String(passed));
  setText("profileStudyTime", getStudyTimeLabel());
  setText("profileStreak", String(getStreak()));
  renderProfileDailyTarget();

  const progressHost = document.getElementById("profileAcademyProgress");
  if (progressHost) {
    const names = {
      korean: { uz: "Korean Academy", en: "Korean Academy", icon: "🇰🇷" },
      japanese: { uz: "Japanese Academy", en: "Japanese Academy", icon: "🇯🇵" },
      programming: { uz: "Programming Lab", en: "Programming Lab", icon: "⌘" },
      school: { uz: "School / Dongseo Pathway", en: "School / Dongseo Pathway", icon: "🎓" }
    };
    progressHost.innerHTML = Object.entries(LESSONS).map(([key, list]) => {
      const done = list.filter((_, index) => appData.lessonDone.includes(`${key}_${index}`)).length;
      const pct = Math.round(done / Math.max(1, list.length) * 100);
      return `<button class="profile-academy-row" type="button" data-profile-subject="${key}"><span class="profile-academy-icon">${names[key].icon}</span><span class="profile-academy-copy"><strong>${names[key][lang]}</strong><span>${done} / ${list.length} ${lang === "en" ? "lessons" : "dars"}</span><i><b style="width:${pct}%"></b></i></span><strong class="profile-academy-percent">${pct}%</strong></button>`;
    }).join("");
    progressHost.querySelectorAll("[data-profile-subject]").forEach(button => button.addEventListener("click", () => { openPage("learning"); renderSubject(button.dataset.profileSubject); }));
  }
}

function renderProfileDailyTarget() {
  const target = Math.max(1, Number(appData.profile?.dailyTarget) || 60);
  const minutes = Math.floor(getDailyStudySeconds() / 60);
  const label = document.getElementById("profileDailyStudy");
  if (label) label.textContent = `${minutes} / ${target} min`;
  const bar = document.getElementById("profileDailyStudyBar");
  if (bar) bar.style.width = `${Math.min(100, Math.round(minutes / target * 100))}%`;
}

function loadStudentProfileForm() {
  const profile = appData.profile || {};
  document.getElementById("profileNameInput").value = profile.name || "";
  document.getElementById("profileBioInput").value = profile.bio || "";
  document.getElementById("profileGoalInput").value = PROFILE_GOALS[profile.goal] ? profile.goal : "consistency";
  document.getElementById("profileTargetInput").value = String([30,45,60,90,120].includes(Number(profile.dailyTarget)) ? Number(profile.dailyTarget) : 60);
}

function saveStudentProfile(event) {
  event.preventDefault();
  const name = document.getElementById("profileNameInput").value.trim().replace(/\s+/g, " ");
  const bio = document.getElementById("profileBioInput").value.trim();
  appData.profile = {
    name: name.slice(0, 32),
    bio: bio.slice(0, 120),
    goal: document.getElementById("profileGoalInput").value,
    dailyTarget: Number(document.getElementById("profileTargetInput").value) || 60
  };
  saveData();
  renderStudentProfile();
  showToast(t("profileSaved"));
}

/* =========================================
   NAVIGATION
========================================= */

const PAGE_TITLES = {
  dashboard: "dashboard",
  routine: "routine",
  prayer: "prayer",
  learning: "learning",
  progress: "progress",
  profile: "profileTitle",
  settings: "settings"
};

function openPage(pageName) {
  const page = document.getElementById(`${pageName}Page`);
  if (!page) return;

  document.querySelectorAll(".page").forEach(item => item.classList.remove("active"));
  page.classList.add("active");
  if (pageName === "learning") showLearningHub();

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.dataset.page === pageName);
  });

  document.getElementById("pageTitle").textContent = t(PAGE_TITLES[pageName] || "dashboard");
  document.getElementById("sidebar").classList.remove("open");

  if (pageName === "prayer" && !prayerData) {
    loadPrayerTimes();
  }

  if (pageName === "progress") {
    renderProgress();
  }
  if (pageName === "profile") {
    renderStudentProfile();
    loadStudentProfileForm();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================
   LANGUAGE
========================================= */

function applyLanguage() {
  document.documentElement.lang = getLanguage();

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const translated = t(key);

    if (translated) {
      element.textContent = translated;
    }
  });

  const activePage = document.querySelector(".page.active");
  if (activePage) {
    const pageName = activePage.id.replace("Page", "");
    document.getElementById("pageTitle").textContent = t(PAGE_TITLES[pageName] || "dashboard");
  }

  document.getElementById("languageSelect").value = getLanguage();
  document.getElementById("settingsLanguage").value = getLanguage();

  renderTasks();
  renderProgress();
  renderStudentProfile();
  renderLearningOverview();

  if (prayerData) {
    renderPrayerTimes();
  }

  if (currentSubject) {
    renderSubject(currentSubject);
  }
}

/* =========================================
   LEARNING HUB
========================================= */

function renderResources(subject = null) {
  const list = document.getElementById("resourceList");
  if (!list) return;
  const subjectMap = {
    korean: ["Korean"], japanese: ["Japanese"], programming: ["Programming"],
    school: ["Mathematics", "Physics", "Academic English", "Computer Science", "Game Development pathway"]
  };
  const allowed = subject ? (subjectMap[subject] || []) : RESOURCES.map(item => item.subject);
  list.innerHTML = RESOURCES.filter(resource => allowed.includes(resource.subject)).map(resource => `
    <a class="resource-item"
       href="${resource.url}"
       target="_blank"
       rel="noopener noreferrer">
      <span>
        <strong>${escapeHTML(resource.name)}</strong>
        <small>${escapeHTML(resource.subject)}</small>
      </span>
      <span>↗</span>
    </a>
  `).join("");
}

const LEARNING_PATHS = {
  korean: { name: "Korean 🇰🇷", description: "Hangul, vocabulary, grammar and practical Korean" },
  japanese: { name: "Japanese 🇯🇵", description: "Hiragana, Katakana, vocabulary and basic grammar" },
  programming: { name: "Programming 💻", description: "HTML, CSS, JavaScript and problem solving" },
  school: { name: "School / Dongseo 🎓", description: "Academic preparation for Game Development" }
};

const LEARNING_QUIZZES = {
  korean: [
    [{ q: "Which character represents the sound 'a'?", options: ["ㅏ", "ㅓ", "ㅗ"], answer: 0, explain: "ㅏ is pronounced 'a'." }, { q: "What is Hangul?", options: ["A Korean writing system", "A Japanese alphabet", "A Korean city"], answer: 0, explain: "Hangul is the Korean writing system." }],
    [{ q: "What does 감사합니다 mean?", options: ["Hello", "Thank you", "Goodbye"], answer: 1, explain: "감사합니다 means thank you." }, { q: "Which expression means hello politely?", options: ["안녕하세요", "아니요", "네"], answer: 0, explain: "안녕하세요 is a polite greeting." }]
  ],
  japanese: [
    [{ q: "Which Hiragana character is 'a'?", options: ["あ", "い", "う"], answer: 0, explain: "あ is read as 'a'." }, { q: "How many basic vowel sounds are introduced here?", options: ["3", "5", "7"], answer: 1, explain: "Japanese has five basic vowel sounds: a, i, u, e, o." }],
    [{ q: "What does ありがとう mean?", options: ["Thank you", "Good morning", "Goodbye"], answer: 0, explain: "ありがとう means thank you." }, { q: "Which means yes?", options: ["いいえ", "はい", "さようなら"], answer: 1, explain: "はい means yes." }]
  ],
  programming: [
    [{ q: "What does HTML mainly describe?", options: ["Page structure", "Database storage", "Internet speed"], answer: 0, explain: "HTML describes web page structure and content." }, { q: "Which element is a main heading?", options: ["<p>", "<h1>", "<a>"], answer: 1, explain: "<h1> represents the main heading." }],
    [{ q: "Which CSS property changes text color?", options: ["margin", "color", "display"], answer: 1, explain: "The color property sets text color." }, { q: "What does padding control?", options: ["Inner spacing", "Outer spacing", "Font family"], answer: 0, explain: "Padding is the space inside an element's border." }],
    [{ q: "Which keyword declares a block-scoped variable that can be reassigned?", options: ["const", "let", "<var>"], answer: 1, explain: "let declares a block-scoped variable that can be reassigned." }, { q: "Which command writes a message to the console?", options: ["console.log()", "print.page()", "html.show()"], answer: 0, explain: "console.log() writes output to the browser console." }]
  ],
  school: [
    [{ q: "Solve: x + 8 = 15.", options: ["x = 7", "x = 8", "x = 23"], answer: 0, explain: "Subtract 8 from both sides: x = 7." }, { q: "Which operation reverses addition?", options: ["Multiplication", "Subtraction", "Division"], answer: 1, explain: "Subtraction is the inverse operation of addition." }],
    [{ q: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton"], answer: 2, explain: "Force is measured in newtons (N)." }, { q: "Which formula represents speed?", options: ["distance ÷ time", "mass × volume", "force ÷ area"], answer: 0, explain: "Speed equals distance divided by time." }],
    [{ q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Power Utility", "Core Program Upload"], answer: 0, explain: "CPU stands for Central Processing Unit." }, { q: "Which is an example of an algorithm?", options: ["A step-by-step procedure", "A computer monitor", "A file extension"], answer: 0, explain: "An algorithm is a defined sequence of steps to solve a problem." }],
    [{ q: "Which language is commonly used to create gameplay logic in Unity?", options: ["C#", "HTML", "SQL"], answer: 0, explain: "C# is commonly used for scripting in Unity." }, { q: "What is a game loop responsible for?", options: ["Updating and rendering the game repeatedly", "Installing the operating system", "Compressing images only"], answer: 0, explain: "A game loop repeatedly processes input, updates game state and renders frames." }],
    [{ q: "Why is English useful for university study?", options: ["It replaces mathematics", "It helps access academic material and communicate", "It is a programming language"], answer: 1, explain: "English supports reading documentation, academic resources and communication." }, { q: "Which skill is important when reading a technical text?", options: ["Identifying key terms and the main idea", "Skipping every unfamiliar word", "Memorizing punctuation only"], answer: 0, explain: "Finding key terms and the main idea supports technical reading." }]
  ]
};

const EXTRA_QUIZZES = {
  korean: [
    [{q:"Which block is ㄴ + ㅏ?",options:["나","가","마"],answer:0,explain:"ㄴ + ㅏ forms 나."},{q:"What should you practise to improve Hangul reading?",options:["Only memorise translations","Read syllable blocks aloud","Skip consonants"],answer:1,explain:"Reading syllable blocks aloud builds recognition."}],
    [{q:"What does 학생 mean?",options:["Teacher","Student","School"],answer:1,explain:"학생 means student."},{q:"Which particle marks a common direct object?",options:["을/를","은/는","에만"],answer:0,explain:"을/를 commonly marks the object."}],
    [{q:"Which is a polite present form of 먹다?",options:["먹어요","먹다요","먹습니다다"],answer:0,explain:"먹다 becomes 먹어요 in a common polite present form."},{q:"What does 공부해요 mean?",options:["I study / study","I sleep","I leave"],answer:0,explain:"공부하다 becomes 공부해요."}],
    [{q:"What is shadowing?",options:["Repeating after audio","Writing silently","Translating every word"],answer:0,explain:"Shadowing means listening and repeating spoken language."},{q:"Which phrase introduces a student politely?",options:["저는 학생입니다","물 주세요","안녕히 가세요"],answer:0,explain:"저는 학생입니다 means I am a student."}]
  ],
  japanese: [
    [{q:"Which character belongs to the K row?",options:["か","あ","お"],answer:0,explain:"か is the ka character."},{q:"What is a good way to practise kana?",options:["Read and write from memory","Only look at romaji","Avoid speaking"],answer:0,explain:"Active recall through reading and writing improves recognition."}],
    [{q:"What is Katakana often used for?",options:["Loanwords","Only verb endings","Numbers only"],answer:0,explain:"Katakana is often used for foreign loanwords."},{q:"What does コーヒー mean?",options:["Coffee","Water","Book"],answer:0,explain:"コーヒー means coffee."}],
    [{q:"What does 学生 mean?",options:["Student","Book","Water"],answer:0,explain:"学生 means student."},{q:"Which particle marks a common direct object?",options:["を","は","で only"],answer:0,explain:"を marks the direct object in many sentences."}],
    [{q:"Which expression means 'I am a student'?",options:["私は学生です","本を読みます","おはよう"],answer:0,explain:"私は学生です means I am a student."},{q:"What is ます commonly used for?",options:["Polite verb forms","Plural nouns only","Past tense only"],answer:0,explain:"ます is a common polite verb ending."}],
    [{q:"What is a useful listening practice?",options:["Listen, then repeat","Ignore rhythm","Read only translations"],answer:0,explain:"Listening and repeating supports pronunciation and comprehension."},{q:"ありがとうございます means…",options:["Thank you very much","Good night","Goodbye"],answer:0,explain:"ありがとうございます is a polite thank-you expression."}]
  ],
  programming: [
    [{q:"What does an if statement do?",options:["Runs code when a condition is true","Styles a heading","Creates a database"],answer:0,explain:"An if statement controls code based on a condition."},{q:"What does return do in a function?",options:["Sends a result back","Reloads the page","Changes CSS"],answer:0,explain:"return provides the function's result."}],
    [{q:"What is the first step in problem solving?",options:["Understand the expected behavior","Write random code","Skip testing"],answer:0,explain:"Define the problem and expected behavior first."},{q:"Why test edge cases?",options:["To find failures in unusual inputs","To change the design only","To avoid planning"],answer:0,explain:"Edge cases reveal behavior at boundaries and unusual inputs."}]
  ]
};
EXTRA_QUIZZES.korean.push(
  [{q:"Which ending is a common polite past form?",options:["-았어요 / -었어요","-고만","-입니다다"],answer:0,explain:"-았어요 and -었어요 are common polite past endings."},{q:"What does 그리고 mean?",options:["But","And / then","Because"],answer:1,explain:"그리고 connects ideas and can mean and or then."}],
  [{q:"Which ending can express a future plan?",options:["-(으)ㄹ 거예요","-았어요","-지 마세요 only"],answer:0,explain:"-(으)ㄹ 거예요 commonly expresses an intention or future plan."},{q:"공부할 거예요 means…",options:["I studied","I will study","I am sleeping"],answer:1,explain:"공부할 거예요 means I will study."}],
  [{q:"What does -(으)시- commonly express?",options:["Respect toward the subject","Past time only","A question"],answer:0,explain:"-(으)시- is an honorific marker."},{q:"When should respectful language be chosen?",options:["According to context and relationship","Only with friends","Never"],answer:0,explain:"Korean speech levels depend on situation and relationship."}]
);
EXTRA_QUIZZES.japanese.push(
  [{q:"Which is a polite past form?",options:["読みました","読みますかでした","読むます"],answer:0,explain:"読みました is a polite past form."},{q:"昨日 means…",options:["Tomorrow","Yesterday","Today"],answer:1,explain:"昨日 means yesterday."}],
  [{q:"おもしろい is which type?",options:["い-adjective","な-adjective","Particle"],answer:0,explain:"おもしろい is an い-adjective."},{q:"What does しずかな show before a noun?",options:["A な-adjective form","A verb","A question particle"],answer:0,explain:"しずか is a な-adjective and uses な before a noun."}],
  [{q:"What does 少々お待ちください mean?",options:["Please wait a moment","Good morning","I am a student"],answer:0,explain:"It is a polite request to wait a moment."},{q:"Why does context matter in polite Japanese?",options:["Language choice changes by setting and relationship","All phrases are identical","Politeness is never used"],answer:0,explain:"Japanese uses different levels of politeness depending on context."}],
  [{q:"What should you identify on the first reading?",options:["The main idea","Every grammar detail","Only punctuation"],answer:0,explain:"First identify the overall meaning, then inspect details."},{q:"What is a useful final reading step?",options:["Summarise the passage","Ignore key words","Copy without understanding"],answer:0,explain:"Summarising checks whether you understood the text."}]
);
EXTRA_QUIZZES.programming.push(
  [{q:"What does justify-content control in Flexbox?",options:["Main-axis alignment","Text spelling","Database access"],answer:0,explain:"justify-content aligns items along the main axis."},{q:"What does flex-wrap do?",options:["Allows items to wrap onto new lines","Makes text bold","Adds an event listener"],answer:0,explain:"flex-wrap allows flex items to wrap."}],
  [{q:"Which method listens for a click?",options:["addEventListener()","queryColor()","innerCSS()"],answer:0,explain:"addEventListener attaches an event handler."},{q:"What does querySelector() return?",options:["The first matching element","All network requests","A CSS file"],answer:0,explain:"querySelector returns the first matching element."}],
  [{q:"What is a good first debugging step?",options:["Read the exact error message","Rewrite everything immediately","Ignore the console"],answer:0,explain:"The error message often points to the failing code."},{q:"Why use small functions?",options:["To separate responsibilities and improve clarity","To make files larger","To avoid testing"],answer:0,explain:"Small focused functions are easier to understand and test."}]
);

EXTRA_QUIZZES.school = [
  [{q:"Solve 2(x + 3) = 14.",options:["x = 4","x = 5","x = 7"],answer:0,explain:"Expand to 2x + 6 = 14, subtract 6, then divide by 2."},{q:"Why substitute the result back into the equation?",options:["To verify it satisfies the original equation","To change the question","To remove the variable"],answer:0,explain:"Substitution checks that both sides remain equal."}],
  [{q:"What is the gradient from (1, 2) to (3, 6)?",options:["1","2","4"],answer:1,explain:"(6 - 2) / (3 - 1) = 4 / 2 = 2."},{q:"What does the point (0, 0) represent?",options:["The origin","A gradient","The y-axis only"],answer:0,explain:"The origin is where both coordinate axes meet."}],
  [{q:"Which formula is Newton’s second law?",options:["F = m × a","v = s / t","P = W / t"],answer:0,explain:"Force equals mass multiplied by acceleration."},{q:"What is the unit of force?",options:["Joule","Newton","Watt"],answer:1,explain:"Force is measured in newtons (N)."}],
  [{q:"What is the SI unit of work?",options:["Joule","Newton per second","Metre"],answer:0,explain:"Work is measured in joules."},{q:"Power measures…",options:["The rate of doing work","Only distance","The amount of mass"],answer:0,explain:"Power is work divided by time."}],
  [{q:"What is 1011₂ in decimal?",options:["9","10","11"],answer:2,explain:"8 + 2 + 1 = 11."},{q:"Which digits are used in binary?",options:["0 and 1","0 to 9","1 and 2"],answer:0,explain:"Binary is a base-2 number system."}],
  [{q:"Which control structure repeats steps?",options:["Sequence","Iteration","Selection"],answer:1,explain:"Iteration repeats a block while a condition or sequence requires it."},{q:"What does selection use to choose a path?",options:["A condition","A font size","A file name"],answer:0,explain:"Selection chooses between paths using a condition."}],
  [{q:"What should a prototype test first?",options:["The core game mechanic","Final visual polish","Marketing text"],answer:0,explain:"A prototype tests whether the central interaction works."},{q:"Which item belongs in a mini design brief?",options:["Player goal","Unrelated hardware serial number","A private password"],answer:0,explain:"A clear player goal helps define the game experience."}],
  [{q:"A character at (2, 3) moves by (1, -2). What is the new position?",options:["(3, 1)","(1, 5)","(2, -2)"],answer:0,explain:"Add the vector components: (2 + 1, 3 - 2) = (3, 1)."},{q:"What does a movement vector describe?",options:["A change in position","A texture colour","A sound file"],answer:0,explain:"A vector describes direction and magnitude of change."}],
  [{q:"What is a useful way to infer an unfamiliar word?",options:["Use surrounding context","Ignore the sentence","Guess from length only"],answer:0,explain:"Nearby examples and explanations can reveal meaning."},{q:"What does the prefix pre- often mean?",options:["Before","Again","Against"],answer:0,explain:"Pre- commonly means before."}],
  [{q:"What usually begins an academic paragraph?",options:["A topic sentence","A random unrelated fact","A list of emojis"],answer:0,explain:"The topic sentence introduces the paragraph’s main point."},{q:"A good summary should…",options:["Keep the main idea in your own words","Copy every sentence","Add unsupported opinions"],answer:0,explain:"A summary preserves key meaning without copying or adding claims."}]
];

for (const [subject, groups] of Object.entries(EXTRA_QUIZZES)) {
  LEARNING_QUIZZES[subject].push(...groups);
}


function getLearningDuration() {
  const value = Number(appData.settings.studyDuration) || 60;
  return Math.min(180, Math.max(30, Math.round(value / 15) * 15));
}

function updateLearningDuration(value) {
  const minutes = Math.min(180, Math.max(30, Number(value) || 60));
  appData.settings.studyDuration = minutes;
  saveData();
  const output = document.getElementById("studyDurationValue");
  if (output) output.textContent = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function renderAssignmentInbox() {
  const host = document.getElementById("assignmentInboxList");
  const badge = document.getElementById("assignmentInboxCount");
  if (!host) return;
  const entries = Object.entries(appData.assignmentSubmissions || {}).filter(([id, item]) => getLessonLabelFromId(id) && item?.submittedAt).sort((a,b) => b[1].submittedAt - a[1].submittedAt);
  if (badge) badge.textContent = String(entries.length);
  if (!entries.length) {
    host.innerHTML = `<p class="muted">${getLanguage() === "en" ? "Your submitted work will appear here." : "Topshirgan amaliy ishlaring shu yerda ko‘rinadi."}</p>`;
    return;
  }
  host.innerHTML = entries.slice(0,6).map(([id,item]) => {
    const info = getLessonLabelFromId(id);
    const date = new Date(item.submittedAt).toLocaleDateString(getLanguage() === "en" ? "en-US" : "uz-UZ", {month:"short",day:"numeric"});
    return `<button class="assignment-inbox-row" type="button" data-assignment-open="${id}"><span class="assignment-inbox-mark">✓</span><span><strong>${escapeHTML(info.lesson.title)}</strong><small>${escapeHTML(info.subjectName)} · ${date} · ${item.wordCount || 0} ${getLanguage() === "en" ? "words" : "so‘z"}</small></span><b>↗</b></button>`;
  }).join("");
  host.querySelectorAll("[data-assignment-open]").forEach(button => button.addEventListener("click", () => {
    const info = getLessonLabelFromId(button.dataset.assignmentOpen);
    if (!info) return;
    openPage("learning"); renderSubject(info.subject); openLesson(info.subject, info.index);
    document.getElementById("assignmentWorkspace")?.scrollIntoView({behavior:"smooth",block:"center"});
  }));
}

function renderLearningOverview() {
  const total = Object.values(LESSONS).reduce((sum, list) => sum + list.length, 0);
  const done = appData.lessonDone.length;
  const results = Object.values(appData.lessonQuizResults).filter(item => Number.isFinite(Number(item.score)));
  const average = results.length ? `${Math.round(results.reduce((sum, item) => sum + Number(item.score), 0) / results.length)}%` : "—";
  const labels = { done: document.getElementById("hubLessonsDone"), time: document.getElementById("hubStudyTime"), quiz: document.getElementById("hubQuizAverage") };
  if (labels.done) labels.done.textContent = `${done} / ${total}`;
  if (labels.time) labels.time.textContent = getStudyTimeLabel();
  if (labels.quiz) labels.quiz.textContent = average;
  renderSavedLessons();
  renderReviewQueue();
  renderAssessmentHistory();
  renderAssignmentInbox();
  document.querySelectorAll(".subject-card[data-subject]").forEach(card => {
    const subject = card.dataset.subject;
    const list = LESSONS[subject] || [];
    const completed = list.filter((_, index) => appData.lessonDone.includes(`${subject}_${index}`)).length;
    const pct = Math.round(completed / Math.max(1, list.length) * 100);
    let meta = card.querySelector("[data-progress-ui]");
    if (!meta) {
      meta = document.createElement("span");
      meta.className = "subject-progress-meta";
      meta.dataset.progressUi = "true";
      card.appendChild(meta);
    }
    meta.innerHTML = `<span>${completed}/${list.length} ${getLanguage() === "en" ? "lessons" : "dars"}</span><i><b style="width:${pct}%"></b></i>`;
  });
}

function renderSavedLessons() {
  const host = document.getElementById("savedLessonsList");
  const count = document.getElementById("savedLessonCount");
  if (!host) return;
  const ids = (appData.savedLessons || []).filter(id => {
    const [subject, rawIndex] = id.split("_");
    return Boolean(LESSONS[subject]?.[Number(rawIndex)]);
  });
  if (count) count.textContent = String(ids.length);
  if (!ids.length) {
    host.innerHTML = `<p class="muted">${t("savedLessonsEmpty")}</p>`;
    return;
  }
  host.innerHTML = ids.map(id => {
    const [subject, rawIndex] = id.split("_");
    const index = Number(rawIndex);
    const lesson = LESSONS[subject][index];
    const subjectLabel = LEARNING_PATHS[subject]?.name || subject;
    return `<article class="saved-lesson-row"><span class="saved-lesson-mark">✦</span><div class="saved-lesson-copy"><strong>${escapeHTML(lesson.title)}</strong><small>${escapeHTML(subjectLabel)}</small></div><button class="outline-button" type="button" data-open-saved="${id}">${getLanguage() === "en" ? "Continue" : "Davom etish"} →</button><button class="saved-remove" type="button" data-remove-saved="${id}" aria-label="${t("removeSavedLesson")}">×</button></article>`;
  }).join("");
  host.querySelectorAll("[data-open-saved]").forEach(button => button.addEventListener("click", () => {
    const [subject, rawIndex] = button.dataset.openSaved.split("_");
    openPage("learning"); renderSubject(subject); openLesson(subject, Number(rawIndex));
  }));
  host.querySelectorAll("[data-remove-saved]").forEach(button => button.addEventListener("click", () => {
    appData.savedLessons = appData.savedLessons.filter(id => id !== button.dataset.removeSaved);
    saveData(); renderSavedLessons();
  }));
}

function toggleSavedLesson(subject, index) {
  const id = `${subject}_${index}`;
  if (!Array.isArray(appData.savedLessons)) appData.savedLessons = [];
  const exists = appData.savedLessons.includes(id);
  appData.savedLessons = exists ? appData.savedLessons.filter(item => item !== id) : [...appData.savedLessons, id];
  saveData();
  showToast(exists ? t("removedSaved") : t("savedNow"));
  renderSavedLessons();
  const button = document.getElementById("toggleSavedLesson");
  if (button) {
    button.textContent = exists ? `☆ ${t("saveLesson")}` : `★ ${t("removeSavedLesson")}`;
    button.setAttribute("aria-pressed", String(!exists));
  }
  const lessonRow = document.querySelector(`.curriculum-lesson[data-open-lesson="${index}"]`);
  const trailing = lessonRow?.querySelector(".curriculum-lesson-trailing");
  if (trailing) {
    const stateIcon = lessonRow.dataset.lessonStatus === "completed" ? "✓" : lessonRow.dataset.lessonStatus === "in-progress" ? "◒" : "○";
    trailing.innerHTML = `${exists ? "" : "★"}<small>${stateIcon}</small>`;
  }
}

function getReviewIntervalDays(score) {
  const value = Number(score) || 0;
  return value < 70 ? 1 : value < 85 ? 3 : 7;
}

function getLessonLabelFromId(id) {
  const match = String(id).match(/^([a-z]+)_(\d+)$/);
  if (!match || !LESSONS[match[1]]?.[Number(match[2])]) return null;
  return { subject: match[1], index: Number(match[2]), lesson: LESSONS[match[1]][Number(match[2])], subjectName: LEARNING_PATHS[match[1]]?.name || match[1] };
}

function renderReviewQueue() {
  const host = document.getElementById("reviewQueueList");
  const count = document.getElementById("reviewQueueCount");
  if (!host) return;
  const now = Date.now();
  const due = Object.entries(appData.reviewSchedule || {})
    .filter(([id, item]) => getLessonLabelFromId(id) && Number(item?.dueAt) <= now)
    .sort((a, b) => Number(a[1].dueAt) - Number(b[1].dueAt));
  if (count) count.textContent = String(due.length);
  if (!due.length) {
    host.innerHTML = `<p class="muted">${getLanguage() === "en" ? "You are all caught up. New reviews will appear after your next quiz." : "Hozircha takrorlash kerak bo‘lgan dars yo‘q. Keyingi testlardan so‘ng yangi takrorlashlar paydo bo‘ladi."}</p>`;
    return;
  }
  host.innerHTML = due.slice(0, 6).map(([id, item]) => {
    const info = getLessonLabelFromId(id);
    const score = Number(item.lastScore);
    return `<article class="review-queue-row"><span class="review-queue-icon">↻</span><div class="review-queue-copy"><strong>${escapeHTML(info.lesson.title)}</strong><small>${escapeHTML(info.subjectName)} · ${getLanguage() === "en" ? "Last score" : "Oxirgi natija"}: ${Number.isFinite(score) ? `${score}%` : "—"}</small></div><button class="outline-button" type="button" data-review-lesson="${id}">${getLanguage() === "en" ? "Review" : "Takrorlash"} →</button></article>`;
  }).join("");
  host.querySelectorAll("[data-review-lesson]").forEach(button => button.addEventListener("click", () => {
    const info = getLessonLabelFromId(button.dataset.reviewLesson);
    if (!info) return;
    openPage("learning"); renderSubject(info.subject); openLesson(info.subject, info.index); renderQuiz(info.subject, info.index, true);
  }));
}

function renderAssessmentHistory() {
  const host = document.getElementById("assessmentHistoryList");
  if (!host) return;
  const attempts = (appData.quizAttempts || []).slice(-5).reverse();
  if (!attempts.length) {
    host.innerHTML = `<p class="muted">${getLanguage() === "en" ? "No quiz attempts yet. Your results will be recorded here." : "Hali test topshirilmagan. Natijalaring shu yerda saqlanadi."}</p>`;
    return;
  }
  host.innerHTML = attempts.map(attempt => {
    const info = getLessonLabelFromId(attempt.lessonId);
    if (!info) return "";
    const score = Math.max(0, Math.min(100, Number(attempt.score) || 0));
    const date = new Date(Number(attempt.at) || Date.now()).toLocaleDateString(getLanguage() === "en" ? "en-US" : "uz-UZ", { month: "short", day: "numeric" });
    return `<article class="assessment-history-row"><div class="assessment-history-copy"><strong>${escapeHTML(info.lesson.title)}</strong><small>${escapeHTML(info.subjectName)} · ${date}</small></div><span class="assessment-score ${score >= 70 ? "is-pass" : "is-revise"}">${score}%</span></article>`;
  }).join("");
}

function showLearningHub() {
  document.body.classList.remove("learning-focus-mode");
  document.getElementById("academyView")?.classList.remove("is-reading");
  currentSubject = null;
  renderLearningOverview();
  document.getElementById("learningHubView").hidden = false;
  document.getElementById("academyView").hidden = true;
  document.getElementById("lessonTitle").textContent = t("chooseLesson");
  document.getElementById("lessonContent").innerHTML = `<p class="muted">${t("lessonHint")}</p>`;
}

function getPathLessonOrder(subject) {
  const levels = CURRICULUM[subject]?.levels || [];
  return levels.flatMap(level => level.modules || []).filter(module => !module.planned)
    .flatMap(module => module.lessons || [])
    .filter(index => Number.isInteger(index) && Boolean(LESSONS[subject]?.[index]));
}

function renderLanguagePath(subject, lessons) {
  const en = document.documentElement.lang === "en";
  const tr = (uz, english) => en ? english : uz;
  const curriculum = CURRICULUM[subject];
  const completed = lessons.filter((_, index) => appData.lessonDone.includes(`${subject}_${index}`)).length;
  const xp = lessons.reduce((sum, _, index) => {
    const id = `${subject}_${index}`;
    return sum + (appData.lessonDone.includes(id) ? 10 : 0) + (appData.lessonQuizResults[id]?.score >= 70 ? 5 : 0);
  }, 0);
  const pathOrder = getPathLessonOrder(subject);
  const nextIndex = pathOrder.find(index => !appData.lessonDone.includes(`${subject}_${index}`)) ?? -1;
  let sequence = 0;
  let previousLessonIndex = null;
  const units = curriculum.levels.flatMap((level, levelIndex) => level.modules.filter(module => !module.planned).map((module, moduleIndex) => {
    const lessonNodes = (module.lessons || []).map(index => {
      const lesson = lessons[index];
      if (!lesson) return "";
      const done = appData.lessonDone.includes(`${subject}_${index}`);
      const locked = previousLessonIndex !== null && !appData.lessonDone.includes(`${subject}_${previousLessonIndex}`) && !done;
      previousLessonIndex = index;
      const nodeNumber = ++sequence;
      const offset = [0, 42, 0, -42, 0, 42][(nodeNumber - 1) % 6];
      return `<div class="duo-node-row" style="--node-offset:${offset}px"><button class="duo-lesson-node ${done ? "is-done" : locked ? "is-locked" : "is-current"}" type="button" data-open-lesson="${index}" data-lesson-status="${done ? "completed" : locked ? "locked" : "not-started"}" data-lesson-title="${escapeHTML(lesson.title.toLowerCase())}" ${locked ? "disabled aria-disabled=\"true\"" : ""} aria-label="${escapeHTML(lesson.title)}">${done ? "✓" : locked ? "🔒" : "★"}</button><span class="duo-node-label">${escapeHTML(lesson.title)}</span></div>`;
    }).join("");
    const count = (module.lessons || []).length;
    const doneCount = (module.lessons || []).filter(index => appData.lessonDone.includes(`${subject}_${index}`)).length;
    return `<section class="duo-unit"><div class="duo-unit-banner"><div><span>${tr("BOSQICH", "SECTION")} ${levelIndex + 1} · ${tr("BO‘LIM", "UNIT")}</span><h3>${escapeHTML(module.title[en ? "en" : "uz"])}</h3><p>${escapeHTML(module.description[en ? "en" : "uz"])}</p></div><strong>${doneCount}/${count}</strong></div><div class="duo-path-nodes">${lessonNodes}</div></section>`;
  }));
  const recommended = nextIndex < 0 ? lessons.length - 1 : nextIndex;
  return `<section class="duo-course-shell" aria-label="Duolingo-inspired ${subject} course"><div class="duo-course-top"><div class="duo-course-title"><span class="duo-course-flag">${subject === "korean" ? "🇰🇷" : "🇯🇵"}</span><div><span class="eyebrow">${tr("KUNLIK TIL MASHQI", "DAILY LANGUAGE PRACTICE")}</span><h3>${escapeHTML(LEARNING_PATHS[subject].name)}</h3><p>${tr("Har kuni oz-ozdan o‘rgan. Yo‘lingni davom ettir!", "Learn a little every day. Keep your path moving!")}</p></div></div><div class="duo-stats"><span>⚡ <b>${xp} XP</b></span><span>🔥 <b>${getStreak()} ${tr("kun", "days")}</b></span><span>❤️ <b>5</b></span></div></div><div class="duo-progress-card"><div><span>${tr("UMUMIY NATIJA", "COURSE PROGRESS")}</span><strong>${completed}/${lessons.length} ${tr("dars", "lessons")}</strong></div><div class="duo-progress-track"><i style="width:${Math.round(completed / Math.max(lessons.length,1) * 100)}%"></i></div><small>${Math.round(completed / Math.max(lessons.length,1) * 100)}% ${tr("yakunlandi", "completed")}</small></div><div class="duo-daily-quest"><span class="duo-quest-icon">🎯</span><div><b>${tr("Bugungi vazifa", "DAILY QUEST")}</b><span>${tr("Bitta darsni tugatib, 10 XP ol", "Complete one lesson and earn 10 XP")}</span></div><strong>+10 XP</strong></div><div class="duo-path-heading"><div><span class="eyebrow">${tr("SENING YO‘LING", "YOUR LEARNING PATH")}</span><h3>${tr("Keyingi dars sari", "Continue your journey")}</h3></div><span class="duo-path-pill">${curriculum.levels.length} ${tr("bosqich", "sections")}</span></div><div class="duo-path-list">${units.join("")}</div><p class="curriculum-note">${tr("Rejadagi keyingi bo‘limlar yangilanishlarda ochiladi.", "More planned units will unlock in future updates.")}</p><span class="duo-test-label">COURSE SYLLABUS · PLANNED</span><span class="sr-only">Planned modules are listed in the curriculum data.</span></section>`;
}

function renderProgrammingPath(lessons) {
  const en = document.documentElement.lang === "en";
  const tr = (uz, english) => en ? english : uz;
  const completed = lessons.filter((_, index) => appData.lessonDone.includes(`programming_${index}`)).length;
  const xp = completed * 20 + Object.entries(appData.lessonQuizResults).filter(([id, result]) => id.startsWith("programming_") && result.score >= 70).length * 5;
  const pathOrder = getPathLessonOrder("programming");
  const next = pathOrder.find(index => !appData.lessonDone.includes(`programming_${index}`)) ?? 0;
  const rows = pathOrder.map((index, position) => {
    const lesson = lessons[index];
    const done = appData.lessonDone.includes(`programming_${index}`);
    const previous = position > 0 ? pathOrder[position - 1] : null;
    const locked = previous !== null && !appData.lessonDone.includes(`programming_${previous}`) && !done;
    return `<button class="coddy-course-row ${done ? "is-done" : index === next ? "is-current" : ""}" type="button" data-open-lesson="${index}" data-lesson-status="${done ? "completed" : locked ? "locked" : "not-started"}" data-lesson-title="${escapeHTML(lesson.title.toLowerCase())}" ${locked ? "disabled" : ""}><span class="coddy-course-check">${done ? "✓" : String(position + 1).padStart(2,"0")}</span><span><b>${escapeHTML(lesson.title)}</b><small>${escapeHTML(lesson.description)}</small></span><span>${done ? "✓" : locked ? "🔒" : "›"}</span></button>`;
  }).join("");
  return `<section class="coddy-course-shell"><div class="coddy-course-hero"><div><span class="eyebrow">${tr("INTERAKTIV DASTURLASH KURSI", "INTERACTIVE CODING COURSE")}</span><h3>Learn by coding.</h3><p>${tr("Darsni o‘qi, kodni o‘zing yoz, ishga tushir va avtomatik tekshir.", "Read a lesson, write code, run it and check your solution.")}</p><div class="coddy-course-metrics"><span>⚡ <b>${xp} XP</b></span><span>✓ <b>${completed}/${lessons.length} ${tr("dars", "lessons")}</b></span></div></div><div class="coddy-hero-mark">{ }</div></div><div class="coddy-course-layout"><aside class="coddy-course-sidebar"><div class="coddy-sidebar-head"><span>YOUR COURSE</span><b>${lessons.length} ${tr("dars", "lessons")}</b></div>${rows}</aside><div class="coddy-course-main"><div class="coddy-welcome-icon">⌘</div><span class="eyebrow">${tr("BIRINCHI QADAM", "YOUR NEXT STEP")}</span><h3>${escapeHTML(lessons[next]?.title || lessons[0].title)}</h3><p>${tr("Darsni tanla va interaktiv coding workspace ichida mashqni bajar.", "Choose a lesson and complete its challenge in the interactive coding workspace.")}</p><button class="primary-button" id="coddyStartLessonButton" type="button">${tr("Kod yozishni boshlash", "Start coding")} →</button><div class="coddy-feature-row"><span>⌨ ${tr("Brauzer editori", "Browser editor")}</span><span>▶ ${tr("Live preview", "Live preview")}</span><span>✓ ${tr("Avto tekshiruv", "Auto-check")}</span></div><span class="duo-test-label">COURSE SYLLABUS · PLANNED</span><span class="sr-only">Planned modules will be added in future updates.</span></div></div></section>`;
}

function renderCurriculum(subject, lessons) {
  if (subject === "korean" || subject === "japanese") return renderLanguagePath(subject, lessons);
  if (subject === "programming") return renderProgrammingPath(lessons);
  const curriculum = CURRICULUM[subject];
  const en = document.documentElement.lang === "en";
  const tr = (uz, english) => en ? english : uz;
  const completedTotal = lessons.filter((_, index) => appData.lessonDone.includes(`${subject}_${index}`)).length;
  const availableTotal = lessons.length;
  const allModules = curriculum.levels.flatMap(level => level.modules);
  const availableModules = allModules.filter(module => !module.planned).length;
  const nextIndex = getPathLessonOrder(subject).find(index => !appData.lessonDone.includes(`${subject}_${index}`)) ?? -1;
  const nextLesson = lessons[nextIndex >= 0 ? nextIndex : 0];
  const levelNav = curriculum.levels.map((level, i) => `<button class="course-level-tab" type="button" data-scroll-level="${level.id}"><span>0${i + 1}</span>${escapeHTML(level.name[en ? "en" : "uz"])}</button>`).join("");
  const levelMarkup = curriculum.levels.map((level, levelIndex) => {
    const levelLessons = level.modules.flatMap(module => module.planned ? [] : (module.lessons || []));
    const levelDone = levelLessons.filter(index => appData.lessonDone.includes(`${subject}_${index}`)).length;
    const levelPct = levelLessons.length ? Math.round(levelDone / levelLessons.length * 100) : 0;
    const modules = level.modules.map((module, moduleIndex) => {
      if (module.planned) {
        return `<article class="curriculum-module curriculum-planned" data-module-title="${escapeHTML(module.title[en ? "en" : "uz"].toLowerCase())}"><div class="curriculum-module-top"><span class="curriculum-module-icon">✧</span><span class="curriculum-status planned">${tr("Rejada", "Planned")}</span></div><h5>${escapeHTML(module.title[en ? "en" : "uz"])}</h5><p>${escapeHTML(module.description[en ? "en" : "uz"])}</p><div class="planned-module-note">◷ ${tr("Darslar keyingi yangilanishda qo‘shiladi", "Lessons will be added in a future update")}</div></article>`;
      }
      const moduleLessons = (module.lessons || []).map(index => ({ lesson: lessons[index], index })).filter(item => item.lesson);
      const done = moduleLessons.filter(item => appData.lessonDone.includes(`${subject}_${item.index}`)).length;
      const pct = moduleLessons.length ? Math.round(done / moduleLessons.length * 100) : 0;
      const isFirstActive = levelIndex === 0 && moduleIndex === 0;
      const lessonsMarkup = moduleLessons.map(({lesson,index}, lessonPosition) => {
        const id = `${subject}_${index}`;
        const isDone = appData.lessonDone.includes(id);
        const result = appData.lessonQuizResults[id];
        const isSaved = (appData.savedLessons || []).includes(id);
        const started = Boolean(result || (appData.lessonSteps?.[id] || []).some(Boolean) || appData.lastLessonBySubject?.[subject] === index);
        const status = isDone ? "completed" : started ? "in-progress" : "not-started";
        const statusLabel = isDone ? tr("Bajarildi", "Completed") : started ? tr("Jarayonda", "In progress") : tr("Boshlanmagan", "Not started");
        const statusIcon = isDone ? "✓" : started ? "◒" : "○";
        return `<button class="curriculum-lesson" type="button" data-open-lesson="${index}" data-lesson-status="${status}" data-lesson-title="${escapeHTML(lesson.title.toLowerCase())}"><span class="curriculum-lesson-index">${String(lessonPosition + 1).padStart(2,"0")}</span><span class="curriculum-lesson-main"><strong>${escapeHTML(lesson.title)}</strong><small>${statusLabel}${result ? ` · ${result.score}%` : ""}</small></span><span class="curriculum-lesson-trailing">${isSaved ? "★" : ""}<small>${statusIcon}</small></span></button>`;
      }).join("");
      return `<details class="curriculum-module" data-module-title="${escapeHTML(module.title[en ? "en" : "uz"].toLowerCase())}" ${isFirstActive ? "open" : ""}><summary class="curriculum-module-summary"><span class="curriculum-module-icon">▤</span><span class="curriculum-module-summary-copy"><strong>${escapeHTML(module.title[en ? "en" : "uz"])}</strong><small>${escapeHTML(module.description[en ? "en" : "uz"])}</small></span><span class="curriculum-module-summary-meta"><b>${done}/${moduleLessons.length}</b><small>${tr("dars", "lessons")}</small></span><span class="curriculum-module-chevron">⌄</span></summary><div class="curriculum-module-body"><div class="curriculum-mini-progress"><span style="width:${pct}%"></span></div><div class="curriculum-module-lessons">${lessonsMarkup}</div></div></details>`;
    }).join("");
    return `<section class="curriculum-level" id="course-level-${level.id}"><div class="curriculum-level-heading"><div><span class="eyebrow">${tr("BOSQICH", "LEVEL")} 0${levelIndex + 1}</span><h4>${escapeHTML(level.name[en ? "en" : "uz"])}</h4><p>${escapeHTML(level.subtitle[en ? "en" : "uz"])}</p></div><div class="curriculum-level-progress"><strong>${levelDone}/${levelLessons.length || "—"}</strong><span><i style="width:${levelPct}%"></i></span></div></div><div class="curriculum-module-grid">${modules}</div></section>`;
  }).join("");
  return `<section class="course-roadmap"><div class="course-roadmap-heading"><div><span class="eyebrow">${tr("KURS DASTURI", "COURSE SYLLABUS")}</span><h3>${tr("O‘quv yo‘ling", "Your learning path")}</h3><p>${escapeHTML(curriculum.outcomes[en ? "en" : "uz"])}</p></div><div class="course-total-progress"><strong>${Math.round(completedTotal / Math.max(availableTotal,1) * 100)}%</strong><small>${tr("kurs progressi", "course progress")}</small></div></div><div class="course-overall-progress"><span style="width:${Math.round(completedTotal / Math.max(availableTotal,1) * 100)}%"></span></div><div class="course-quick-stats"><span><strong>${curriculum.levels.length}</strong><small>${tr("bosqich", "levels")}</small></span><span><strong>${availableModules}</strong><small>${tr("modul", "modules")}</small></span><span><strong>${availableTotal}</strong><small>${tr("mavjud dars", "available lessons")}</small></span><span><strong>${completedTotal}</strong><small>${tr("bajarilgan", "completed")}</small></span></div><div class="course-next-card"><div><span class="eyebrow">${tr("KEYINGI TAVSIYA", "RECOMMENDED NEXT")}</span><strong>${escapeHTML(nextLesson.title)}</strong><small>${nextIndex < 0 ? tr("Barcha mavjud darslar tugallangan", "All available lessons completed") : tr("Bilimni ketma-ket mustahkamla", "Keep building your skills step by step")}</small></div><button class="primary-button" id="continueLessonButton" type="button">${tr("Davom etish", "Continue learning")} →</button></div><div class="course-level-nav" aria-label="Course levels">${levelNav}</div><div class="curriculum-filter-bar"><label><span>${tr("Dars yoki modulni qidirish", "Search lessons or modules")}</span><input id="curriculumSearch" type="search" maxlength="80" placeholder="${tr("Mavzu nomini yoz...", "Search by topic...")}"></label><label><span>${tr("Dars holati", "Lesson status")}</span><select id="curriculumStatus"><option value="all">${tr("Barcha darslar", "All lessons")}</option><option value="not-started">${tr("Boshlanmagan", "Not started")}</option><option value="in-progress">${tr("Jarayonda", "In progress")}</option><option value="completed">${tr("Bajarilgan", "Completed")}</option></select></label><span id="curriculumVisibleCount" class="curriculum-visible-count"></span></div><div class="curriculum-levels">${levelMarkup}</div><p class="curriculum-note">${tr("Rejada deb belgilangan modullar keyingi yangilanishlarda to‘liq darslar bilan to‘ldiriladi. Hozircha ular ochiq dars sifatida ko‘rsatilmaydi.", "Modules marked as planned will receive full lessons in future updates. They are not presented as available lessons yet.")}</p></section>`;
}

function bindCurriculumFilters() {
  const search = document.getElementById("curriculumSearch");
  const status = document.getElementById("curriculumStatus");
  const count = document.getElementById("curriculumVisibleCount");
  if (!search || !status) return;
  const apply = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const selected = status.value;
    let visible = 0;
    document.querySelectorAll(".curriculum-module").forEach(module => {
      const planned = module.classList.contains("curriculum-planned");
      const matchesModule = !query || (module.dataset.moduleTitle || "").includes(query);
      let moduleVisible = false;
      module.querySelectorAll(".curriculum-lesson").forEach(button => {
        const matchesText = !query || matchesModule || button.dataset.lessonTitle.includes(query);
        const matchesStatus = selected === "all" || button.dataset.lessonStatus === selected;
        const show = matchesText && matchesStatus;
        button.hidden = !show;
        if (show) { visible++; moduleVisible = true; }
      });
      if (planned) {
        module.hidden = Boolean(query) && !matchesModule;
      } else {
        module.hidden = !moduleVisible;
        if (moduleVisible && (query || selected !== "all")) module.open = true;
      }
    });
    if (count) count.textContent = `${visible} ${getLanguage() === "en" ? "lessons" : "dars"}`;
  };
  search.addEventListener("input", apply);
  status.addEventListener("change", apply);
  apply();
  document.querySelectorAll("[data-scroll-level]").forEach(button => button.addEventListener("click", () => {
    const target = document.getElementById(`course-level-${button.dataset.scrollLevel}`);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelectorAll("[data-scroll-level]").forEach(item => item.classList.toggle("active", item === button));
  }));
}

function renderSubject(subject) {
  if (!LEARNING_PATHS[subject] || !LESSONS[subject]) return;
  // Keep the academy in a wide, focused workspace from the moment a path opens.
  document.body.classList.add("learning-focus-mode");
  document.getElementById("academyView")?.classList.remove("is-reading");
  currentSubject = subject;
  document.getElementById("learningHubView").hidden = true;
  document.getElementById("academyView").hidden = false;
  const academyMeta = {
    korean: { icon: "🇰🇷", eyebrow: "LANGUAGE · KOREAN", title: "Korean Academy" },
    japanese: { icon: "🇯🇵", eyebrow: "LANGUAGE · JAPANESE", title: "Japanese Academy" },
    programming: { icon: "⌘", eyebrow: "TECHNOLOGY · CODING", title: "Programming Lab" },
    school: { icon: "🎓", eyebrow: "UNIVERSITY PREPARATION", title: "School / Dongseo Pathway" }
  }[subject];
  document.getElementById("academyIcon").textContent = academyMeta.icon;
  document.getElementById("academyEyebrow").textContent = academyMeta.eyebrow;
  document.getElementById("academyTitle").textContent = academyMeta.title;
  document.getElementById("academyDescription").textContent = LEARNING_PATHS[subject].description;
  renderResources(subject);
  window.DAYFLOW_AI_TEACHER?.setSubject(subject);
  const lessons = LESSONS[subject];
  const doneCount = lessons.filter((_, index) => appData.lessonDone.includes(`${subject}_${index}`)).length;
  const lastResult = Object.entries(appData.lessonQuizResults).filter(([id]) => id.startsWith(`${subject}_`)).sort((a, b) => (b[1].at || 0) - (a[1].at || 0))[0];
  const recommended = lastResult && lastResult[1].score < 70 ? Number(lastResult[0].split("_").pop()) : (getPathLessonOrder(subject).find(index => !appData.lessonDone.includes(`${subject}_${index}`)) ?? -1);
  const savedLesson = Number(appData.lastLessonBySubject[subject]);
  const canResumeSaved = Number.isInteger(savedLesson) && savedLesson >= 0 && savedLesson < lessons.length && !appData.lessonDone.includes(`${subject}_${savedLesson}`);
  const nextIndex = lastResult && lastResult[1].score < 70 ? recommended : canResumeSaved ? savedLesson : recommended >= 0 && recommended < lessons.length ? recommended : 0;
  const en = document.documentElement.lang === "en";
  const continueLabel = en ? "Continue learning →" : "O‘qishni davom ettirish →";
  const recommendedLabel = en ? "Recommended next" : "Keyingi tavsiya";

  document.getElementById("lessonTitle").textContent = LEARNING_PATHS[subject].name;
  document.getElementById("lessonContent").innerHTML = `
    ${subject === "school" ? `
    <div class="learning-path-summary">
      <p class="muted">${escapeHTML(LEARNING_PATHS[subject].description)}</p>
      <div class="learning-path-progress"><span style="width:${Math.round(doneCount / lessons.length * 100)}%"></span></div>
      <small class="muted">${doneCount} / ${lessons.length} ${en ? "available lessons completed" : "mavjud dars bajarildi"}</small>
      <p class="adaptive-hint">✦ ${recommendedLabel}: <strong>${escapeHTML(lessons[nextIndex].title)}</strong></p>
      <button class="outline-button continue-lesson-button" id="continueLessonButton" type="button">${continueLabel}</button>
    </div>` : ""}
    ${renderCurriculum(subject, lessons)}
    <div id="lessonDetail" class="lesson-content"></div>
  `;
  document.querySelectorAll("[data-open-lesson]").forEach(button => button.addEventListener("click", () => openLesson(subject, Number(button.dataset.openLesson))));
  document.getElementById("continueLessonButton")?.addEventListener("click", () => openLesson(subject, nextIndex));
  document.getElementById("coddyStartLessonButton")?.addEventListener("click", () => openLesson(subject, nextIndex));
  bindCurriculumFilters();
  if (subject !== "korean" && subject !== "japanese" && appData.lessonQuizResults[`${subject}_${nextIndex}`]?.score < 70) renderQuiz(subject, nextIndex, true);
  document.getElementById("academyView").scrollIntoView({ behavior: "smooth", block: "start" });
}

let studyTimerInterval = null;

function getStudySession(subject, index) {
  const id = `${subject}_${index}`;
  const duration = getLearningDuration();
  if (!appData.studySessions[id]) {
    appData.studySessions[id] = { remainingSeconds: duration * 60, running: false, endsAt: null, durationMinutes: duration };
  }
  const session = appData.studySessions[id];
  if (!session.running && !Number.isFinite(session.remainingSeconds)) session.remainingSeconds = duration * 60;
  if (!session.running && session.durationMinutes !== duration && session.remainingSeconds === session.durationMinutes * 60) {
    session.durationMinutes = duration;
    session.remainingSeconds = duration * 60;
  }
  return session;
}

function syncStudySession(subject, index) {
  const session = getStudySession(subject, index);
  if (!session.running || !session.endsAt) return session;
  const now = Date.now();
  const previousSync = Number(session.lastSyncAt) || now;
  const elapsed = Math.max(0, Math.floor((now - previousSync) / 1000));
  if (elapsed > 0) {
    appData.learningSeconds = (Number(appData.learningSeconds) || 0) + elapsed;
    if (!appData.learningByDate || typeof appData.learningByDate !== "object") appData.learningByDate = {};
    const dayKey = getDateKey();
    appData.learningByDate[dayKey] = (Number(appData.learningByDate[dayKey]) || 0) + elapsed;
    if (document.getElementById("profilePage")?.classList.contains("active")) renderProfileDailyTarget();
  }
  session.lastSyncAt = now;
  const remaining = Math.max(0, Math.ceil((session.endsAt - now) / 1000));
  session.remainingSeconds = remaining;
  if (remaining === 0) {
    session.running = false;
    session.endsAt = null;
    session.lastSyncAt = null;
    if (studyTimerInterval) clearInterval(studyTimerInterval);
    studyTimerInterval = null;
    showToast("Study session complete. Great work!");
    renderProgress();
  }
  session.lastSyncedRemaining = remaining;
  saveData();
  return session;
}

function formatClock(totalSeconds) {
  const value = Math.max(0, Number(totalSeconds) || 0);
  const hours = Math.floor(value / 3600);
  const minutes = Math.floor((value % 3600) / 60);
  const seconds = value % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function renderStudyTimer(subject, index) {
  const session = getStudySession(subject, index);
  const id = `${subject}_${index}`;
  const remaining = session.running && session.endsAt ? Math.max(0, Math.ceil((session.endsAt - Date.now()) / 1000)) : session.remainingSeconds;
  return `<section class="study-session" data-session-id="${id}"><div class="study-session-head"><div><span class="eyebrow">${t("timerEyebrow")}</span><h4>${t("timerTitle")}</h4><p>${t("selectedDuration")}: ${session.durationMinutes || getLearningDuration()} min</p></div><strong id="sessionCountdown">${formatClock(remaining)}</strong></div><div class="session-actions"><button class="primary-button" id="sessionStartPause" type="button">${session.running ? t("pauseSession") : remaining === 0 ? t("restartSession") : t("startSession")}</button><button class="outline-button" id="sessionReset" type="button">${t("resetSession")}</button></div><p class="session-status" id="sessionStatus" aria-live="polite">${session.running ? t("sessionRunning") : t("sessionReady")}</p></section>`;
}

function refreshStudyTimerDisplay(subject, index) {
  const session = syncStudySession(subject, index);
  const renderedSession = document.querySelector("[data-session-id]");
  if (!renderedSession || renderedSession.dataset.sessionId !== `${subject}_${index}`) return;
  const countdown = document.getElementById("sessionCountdown");
  const toggle = document.getElementById("sessionStartPause");
  const status = document.getElementById("sessionStatus");
  if (countdown) countdown.textContent = formatClock(session.remainingSeconds);
  if (toggle) toggle.textContent = session.running ? t("pauseSession") : session.remainingSeconds === 0 ? t("restartSession") : t("startSession");
  if (status) status.textContent = session.running ? t("sessionRunning") : session.remainingSeconds === 0 ? t("sessionFinished") : t("sessionReady");
}

function startStudyTimer(subject, index) {
  const session = getStudySession(subject, index);
  if (session.remainingSeconds <= 0) session.remainingSeconds = (session.durationMinutes || getLearningDuration()) * 60;
  if (session.running) {
    syncStudySession(subject, index);
    session.running = false;
    session.endsAt = null;
    session.lastSyncAt = null;
    if (studyTimerInterval) clearInterval(studyTimerInterval);
    studyTimerInterval = null;
    saveData();
    refreshStudyTimerDisplay(subject, index);
    return;
  }
  Object.entries(appData.studySessions).forEach(([otherId, otherSession]) => {
    if (otherId !== `${subject}_${index}` && otherSession.running) {
      const [otherSubject, otherIndex] = otherId.split("_");
      syncStudySession(otherSubject, Number(otherIndex));
      otherSession.running = false;
      otherSession.endsAt = null;
      otherSession.lastSyncAt = null;
    }
  });
  session.running = true;
  session.lastSyncAt = Date.now();
  session.endsAt = Date.now() + session.remainingSeconds * 1000;
  session.durationMinutes = session.durationMinutes || getLearningDuration();
  saveData();
  if (studyTimerInterval) clearInterval(studyTimerInterval);
  studyTimerInterval = setInterval(() => refreshStudyTimerDisplay(subject, index), 1000);
  refreshStudyTimerDisplay(subject, index);
}

function resetStudyTimer(subject, index) {
  const session = getStudySession(subject, index);
  session.running = false;
  session.endsAt = null;
  session.lastSyncAt = null;
  session.durationMinutes = getLearningDuration();
  session.remainingSeconds = session.durationMinutes * 60;
  if (studyTimerInterval) clearInterval(studyTimerInterval);
  studyTimerInterval = null;
  saveData();
  refreshStudyTimerDisplay(subject, index);
}

function speakLesson(subject, index) {
  const lesson = LESSONS[subject]?.[index];
  if (!lesson?.speak || !("speechSynthesis" in window)) {
    showToast("Speech playback is not available in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(lesson.speak);
  utterance.lang = subject === "korean" ? "ko-KR" : "ja-JP";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function renderStudyCoach(subject, index) {
  const lesson = LESSONS[subject]?.[index];
  const lessonId = `${subject}_${index}`;
  const note = appData.lessonNotes[lessonId] || "";
  return `<section class="study-coach"><div class="coach-heading"><span class="coach-mark">✦</span><div><span class="eyebrow">${t("studyCoach")}</span><h4>${t("thinkItThrough")}</h4></div></div><p>${t("coachDescription")}</p><label for="lessonNotesInput">${t("myNotes")}</label><textarea id="lessonNotesInput" rows="3" placeholder="${t("notesPlaceholder")}">${escapeHTML(note)}</textarea><button class="outline-button" id="saveLessonNotes" type="button">${t("saveNotes")}</button><label for="coachQuestion">${t("askCoach")}</label><div class="coach-ask-row"><input id="coachQuestion" type="text" placeholder="${t("askPlaceholder")}"><button class="outline-button" id="askCoachButton" type="button">✦</button></div><div id="coachFeedback" class="coach-feedback" aria-live="polite"></div></section>`;
}

function bindLessonTools(subject, index) {
  const timerToggle = document.getElementById("sessionStartPause");
  const timerReset = document.getElementById("sessionReset");
  if (timerToggle) timerToggle.addEventListener("click", () => startStudyTimer(subject, index));
  if (timerReset) timerReset.addEventListener("click", () => resetStudyTimer(subject, index));
  const listen = document.getElementById("listenLessonText");
  if (listen) listen.addEventListener("click", () => speakLesson(subject, index));
  const saveNotes = document.getElementById("saveLessonNotes");
  if (saveNotes) saveNotes.addEventListener("click", () => {
    appData.lessonNotes[`${subject}_${index}`] = document.getElementById("lessonNotesInput").value;
    saveData();
    const feedback = document.getElementById("coachFeedback");
    if (feedback) feedback.textContent = t("notesSaved");
  });
  const askCoach = document.getElementById("askCoachButton");
  if (askCoach) askCoach.addEventListener("click", () => {
    const question = document.getElementById("coachQuestion").value.trim().toLowerCase();
    const feedback = document.getElementById("coachFeedback");
    if (!feedback) return;
    if (!question) { feedback.textContent = t("emptyCoachQuestion"); return; }
    const lesson = LESSONS[subject][index];
    const title = lesson.title.toLowerCase();
    let answer = `Start with the main idea: ${lesson.description} Read the lesson again, identify one key term, then explain it in your own words.`;
    if (question.includes("example")) answer = `Try this: take one example from “${lesson.title}”, explain each step, then create a similar example without looking at the answer.`;
    else if (question.includes("remember") || question.includes("memor")) answer = "Use active recall: close the lesson, write what you remember, check the gaps, and repeat after a short break.";
    else if (question.includes("practice") || question.includes("practise")) answer = "Practice in three rounds: understand one example, solve a similar task independently, then explain why your answer works.";
    else if (question.includes("what") || question.includes("explain")) answer = `The key focus in ${lesson.title} is: ${lesson.description} Break it into small parts and connect each new term to an example.`;
    feedback.textContent = answer;
  });
}

const HYBRID_PRACTICE = {
  korean: [
    ["Write the five vowel sounds from memory, then match each Hangul character to its sound.", "Beshta unli tovushni xotiradan yoz va har bir Hangul belgisini tovushiga mosla."],
    ["Create a two-line greeting dialogue. Use 안녕하세요 and 감사합니다 in the correct situations.", "Ikki qatorli salomlashuv dialogi tuz. 안녕하세요 va 감사합니다 iboralarini mos vaziyatda ishlat."],
    ["Build four syllable blocks using ㄱ, ㄴ, ㄷ, ㅁ and ㅏ. Read each block aloud.", "ㄱ, ㄴ, ㄷ, ㅁ va ㅏ yordamida to‘rtta bo‘g‘in tuz. Ularni ovoz chiqarib o‘qi."],
    ["Write two short sentences using one topic particle (은/는) and one object particle (을/를).", "은/는 va 을/를 qo‘shimchalaridan foydalanib ikkita qisqa gap yoz."],
    ["Change 가다, 먹다 and 공부하다 into common polite present forms.", "가다, 먹다 va 공부하다 fe'llarini odatiy muloyim hozirgi zamon shakliga o‘zgartir."],
    ["Listen to the introduction twice. Repeat it, then introduce yourself without reading.", "Tanishtiruvni ikki marta tingla. Takrorla, keyin matnga qaramasdan o‘zingni tanishtir."],
    ["Write three things you did yesterday. Connect two ideas with 그리고 or 하지만.", "Kecha qilgan uchta ishingni yoz. Ikki fikrni 그리고 yoki 하지만 bilan bog‘la."],
    ["Write two realistic plans using -(으)ㄹ 거예요: one for tomorrow and one for the weekend.", "-(으)ㄹ 거예요 bilan ikkita reja yoz: biri ertaga, biri dam olish kunlariga."],
    ["Compare a neutral sentence with a respectful form. Explain who you would use each with.", "Oddiy gapni hurmat shakli bilan taqqosla. Har birini kimga nisbatan ishlatishingni tushuntir."]
  ],
  japanese: [
    ["Read あいうえお aloud, cover the romaji, and write the five kana from memory.", "あいうえお ni ovoz chiqarib o‘qi, romajini yop va beshta kanani xotiradan yoz."],
    ["Create a short exchange using こんにちは, ありがとう and はい.", "こんにちは, ありがとう va はい iboralari bilan qisqa suhbat tuz."],
    ["Read the あ row and か row in mixed order. Write the matching romaji without looking.", "あ va か qatorlarini aralashtirib o‘qi. Qaramasdan mos romajini yoz."],
    ["Find three Katakana loanwords around you or in a dictionary. Copy them and identify ー if present.", "Atrofingdan yoki lug‘atdan uchta Katakana o‘zlashma so‘z top. Ko‘chir va bo‘lsa ー belgisini aniqlab ol."],
    ["Write one sentence with は and one with を. Underline the particle and explain its role.", "は bilan bitta, を bilan bitta gap yoz. Qo‘shimchani tagiga chizib, vazifasini tushuntir."],
    ["Write a two-sentence self-introduction: one noun sentence with です and one verb sentence with ます.", "です qatnashgan otli gap va ます qatnashgan fe'lli gapdan iborat ikki jumlali tanishtiruv yoz."],
    ["Listen and repeat both phrases. Then explain when you would use each greeting.", "Ikkala iborani tinglab takrorla. Keyin har bir salomlashuv qachon ishlatilishini ayt."],
    ["Change two polite present-tense verbs into polite past tense with ました.", "Ikkita muloyim hozirgi zamon fe'lini ました yordamida o'tgan zamonga o‘zgartir."],
    ["Describe one book and one place. Use an い-adjective and a な-adjective correctly.", "Bitta kitob va bitta joyni tasvirla. い-sifat va な-sifatni to‘g‘ri ishlat."],
    ["Choose a casual and a polite situation. Select an appropriate expression for each and explain why.", "Oddiy va rasmiy vaziyat tanla. Har biri uchun mos iborani tanlab, sababini tushuntir."],
    ["Read the sample twice. Write its main idea in one sentence, then make a short summary in your own words.", "Namunani ikki marta o‘qi. Asosiy fikrini bir gapda yoz, keyin o‘z so‘zlaring bilan qisqa xulosa qil."]
  ],
  programming: [
    ["Create a small HTML page with one h1, two paragraphs and one link. Check that the tags are nested correctly.", "Bitta h1, ikkita paragraf va bitta havoladan iborat HTML sahifa yarat. Teglar to‘g‘ri ichma-ich yozilganini tekshir."],
    ["Style a card with color, font-size, margin and padding. Explain the difference between margin and padding.", "Kartochkani color, font-size, margin va padding bilan bezat. Margin va padding farqini tushuntir."],
    ["Declare a name with const and a changeable score with let. Print both values using console.log().", "const bilan name, let bilan o‘zgaradigan score yarat. Ikkalasini console.log() orqali chiqar."],
    ["Write a function that receives two numbers, returns their sum, and uses an if statement to check whether it is positive.", "Ikki son qabul qilib, yig‘indisini qaytaradigan funksiya yoz. if orqali natija musbatligini tekshir."],
    ["Plan a task-list feature using inputs, actions and expected outputs before writing any code.", "Kod yozishdan oldin vazifalar ro‘yxati funksiyasini input, action va kutilgan natijalarga ajratib rejalashtir."],
    ["Build a responsive row of three cards using display:flex, gap, justify-content and flex-wrap.", "display:flex, gap, justify-content va flex-wrap yordamida moslashuvchan uchta kartochkali qator yarat."],
    ["Select a button and paragraph with querySelector. Add a click listener that updates the paragraph text.", "querySelector bilan tugma va paragrafni tanla. Click hodisasi orqali paragraf matnini o‘zgartir."],
    ["Inspect a small script with one intentional bug. Reproduce the error, isolate the cause, fix it and retest.", "Ataylab bitta xato qo‘shilgan kichik skriptni tekshir. Xatoni takrorla, sababini top, tuzat va qayta sinab ko‘r."]
  ],
  school: [
    ["Solve x + 8 = 15 and 3x = 21. Show the inverse operation used at each step.", "x + 8 = 15 va 3x = 21 tenglamalarini yech. Har bosqichda teskari amalni ko‘rsat."],
    ["A runner covers 150 m in 30 s. Calculate average speed, write the unit, and explain what the answer means.", "Yuguruvchi 30 sekundda 150 metr yurdi. O‘rtacha tezlikni hisobla, birlikni yoz va natijani izohla."],
    ["Write an algorithm in plain language to find the largest of three numbers. Identify its input and output.", "Uchta sondan eng kattasini topish algoritmini oddiy tilda yoz. Kirish va chiqish ma'lumotlarini aniqlab ber."],
    ["Sketch a tiny game's update cycle: input, update, collision check and render. Describe one player action.", "Kichik o‘yinning siklini chiz: input, update, collision check va render. Bitta o‘yinchi harakatini tasvirla."],
    ["Read a short technical paragraph. Identify its main claim, three key terms and write a three-sentence summary.", "Qisqa texnik paragrafni o‘qi. Asosiy fikrini, uchta muhim atamani top va uch gapli xulosa yoz."]
  ]
};

HYBRID_PRACTICE.school.push(
  ["Solve 2(x + 3) = 14 step by step, then substitute your answer to verify it.","2(x + 3) = 14 tenglamasini bosqichma-bosqich yech, so‘ng javobni qo‘yib tekshir."],
  ["Plot (1, 2) and (3, 6) on a coordinate plane. Calculate the gradient and explain its meaning.","Koordinata tekisligida (1, 2) va (3, 6) nuqtalarni belgilab, gradientni hisobla va ma’nosini tushuntir."],
  ["A 4 kg object accelerates at 2 m/s². Calculate the force and write the correct unit.","4 kg jism 2 m/s² tezlanadi. Kuchni hisobla va to‘g‘ri o‘lchov birligini yoz."],
  ["A 20 N force moves an object 2 m in 4 s. Calculate work first, then average power.","20 N kuch jismni 4 sekundda 2 metr siljitadi. Avval ishni, keyin o‘rtacha quvvatni hisobla."],
  ["Convert 1101₂ to decimal. Show each binary place value that contributes to the answer.","1101₂ sonini o‘nlik sanoq tizimiga o‘tkaz. Natijaga qo‘shilgan har bir razryad qiymatini ko‘rsat."],
  ["Write pseudocode that classifies a number as positive, negative or zero. Include all three cases.","Sonni musbat, manfiy yoki nol deb aniqlaydigan pseudocode yoz. Uchala holatni ham kirit."],
  ["Write a one-page mini game brief with a player goal, core action, obstacle and win condition.","O‘yin maqsadi, asosiy harakat, to‘siq va g‘alaba shartini o‘z ichiga olgan bir sahifalik mini game brief yoz."],
  ["Start at position (4, 1), apply movement vector (-2, 3), and calculate the new position.","(4, 1) nuqtadan boshlagin, (-2, 3) harakat vektorini qo‘llab yangi koordinatani hisobla."],
  ["Choose five technical words from a learning article. Define each in your own words and write one example sentence.","O‘quv maqolasidan beshta texnik termin tanla. Har birini o‘z so‘zing bilan ta’riflab, bittadan misol gap yoz."],
  ["Write a 5–6 sentence paragraph explaining why testing matters in game development. Include a claim and an example.","Game Development’da testlash nega muhimligini tushuntiruvchi 5–6 gapli paragraf yoz. Fikr va misol keltir."]
);

function renderLessonStudio(subject, index) {
  const pack = window.DAYFLOW_LESSON_STUDIO?.[subject]?.[index];
  if (!pack) return "";
  const en = getLanguage() === "en";
  const pick = value => escapeHTML(value?.[en ? "en" : "uz"] || "");
  const tr = (uz, english) => en ? english : uz;
  const quiz = LEARNING_QUIZZES[subject]?.[index]?.[0];
  const stages = [
    { id: "concept", number: "01", title: tr("G‘oyani anglab ol", "Understand the idea"), eyebrow: tr("TUSHUNCHA", "THE CONCEPT"), body: pick(pack.goal), prompt: tr("O‘zingdan so‘ra: bu bilim qaysi vaziyatda kerak bo‘ladi?", "Ask yourself: when would this knowledge be useful?") },
    { id: "example", number: "02", title: tr("Misolni yechib ko‘r", "Explore the example"), eyebrow: tr("USTOZ MISOL", "WORKED EXAMPLE"), body: pick(pack.example), prompt: tr("Har bir qadam nima uchun bajarilganini tushunishga harakat qil.", "Focus on why each step is performed.") },
    { id: "practice", number: "03", title: tr("O‘zing bajar", "Try it yourself"), eyebrow: tr("SENING NAVBATING", "YOUR TURN"), body: pick(pack.practice), prompt: tr("Avval mustaqil urin. Keyin javobingni tekshir yoki AI Teacher’dan izoh so‘ra.", "Attempt it independently, then check your work or ask the AI Teacher to explain.") },
    { id: "checkpoint", number: "04", title: tr("Bilimingni tekshir", "Check your understanding"), eyebrow: tr("TEZKOR CHECKPOINT", "QUICK CHECKPOINT"), body: "", prompt: tr("Javobni tanla. Darhol izoh olasan.", "Choose an answer to get immediate feedback.") }
  ];
  const questionMarkup = quiz ? `<div class="lesson-check-question"><p>${escapeHTML(quiz.q)}</p><div class="lesson-check-options">${quiz.options.map((option, i) => `<button type="button" class="lesson-check-option" data-check-option="${i}">${escapeHTML(option)}</button>`).join("")}</div><div class="lesson-check-feedback" id="lessonCheckFeedback" aria-live="polite"></div></div>` : `<p class="lesson-check-empty">${tr("Bu dars uchun tezkor savol mavjud emas. Amaliy topshiriqni bajar.", "No quick-check question is available for this lesson. Complete the practical task instead.")}</p>`;
  return `<section class="lesson-studio lesson-workshop" id="lessonWorkshop" data-subject="${subject}" data-lesson-index="${index}" aria-label="${tr("Interaktiv dars", "Interactive lesson")}">
    <div class="lesson-workshop-head"><div><span class="eyebrow">${tr("DAYFLOW INTERACTIVE CLASS", "DAYFLOW INTERACTIVE CLASS")}</span><h4>${tr("Darsni o‘zing boshqar", "Take control of the lesson")}</h4><p>${tr("To‘rt bosqichdan o‘t: tushun, misolni ko‘r, mashq qil va bilimingni tekshir.", "Move through four stages: understand, explore an example, practise and check your understanding.")}</p></div><span class="lesson-studio-mark">✦</span></div>
    <div class="lesson-stage-tabs" role="tablist" aria-label="${tr("Dars bosqichlari", "Lesson stages")}">${stages.map((stage, i) => `<button type="button" class="lesson-stage-tab ${i === 0 ? "is-active" : ""}" data-lesson-stage="${stage.id}" role="tab" aria-selected="${i === 0}" aria-controls="lessonStagePanel"><span>${stage.number}</span><b>${stage.title}</b></button>`).join("")}</div>
    <div class="lesson-stage-panel" id="lessonStagePanel" role="tabpanel"><span class="lesson-stage-eyebrow" id="lessonStageEyebrow">${stages[0].eyebrow}</span><div class="lesson-stage-body" id="lessonStageBody"><p>${stages[0].body}</p></div><p class="lesson-stage-prompt" id="lessonStagePrompt">✦ ${stages[0].prompt}</p><div id="lessonCheckpointMount" hidden>${questionMarkup}</div></div>
    <div class="lesson-stage-footer"><span id="lessonStageProgress">${tr("1 / 4 bosqich", "Stage 1 of 4")}</span><button type="button" class="primary-button" id="lessonStageNext">${tr("Keyingi bosqich", "Next stage")} →</button></div>
  </section>`;
}

function bindLessonStudio(subject, index) {
  const root = document.getElementById("lessonWorkshop");
  if (!root) return;
  const en = getLanguage() === "en";
  const tr = (uz, english) => en ? english : uz;
  const pack = window.DAYFLOW_LESSON_STUDIO?.[subject]?.[index];
  const quiz = LEARNING_QUIZZES[subject]?.[index]?.[0];
  const stages = [
    { id: "concept", eyebrow: tr("TUSHUNCHA", "THE CONCEPT"), body: pack?.goal, prompt: tr("O‘zingdan so‘ra: bu bilim qaysi vaziyatda kerak bo‘ladi?", "Ask yourself: when would this knowledge be useful?") },
    { id: "example", eyebrow: tr("USTOZ MISOL", "WORKED EXAMPLE"), body: pack?.example, prompt: tr("Har bir qadam nima uchun bajarilganini tushunishga harakat qil.", "Focus on why each step is performed.") },
    { id: "practice", eyebrow: tr("SENING NAVBATING", "YOUR TURN"), body: pack?.practice, prompt: tr("Avval mustaqil urin. Keyin javobingni tekshir yoki AI Teacher’dan izoh so‘ra.", "Attempt it independently, then check your work or ask the AI Teacher to explain.") },
    { id: "checkpoint", eyebrow: tr("TEZKOR CHECKPOINT", "QUICK CHECKPOINT"), body: null, prompt: tr("Javobni tanla. Darhol izoh olasan.", "Choose an answer to get immediate feedback.") }
  ];
  let active = 0;
  const show = index => {
    active = Math.max(0, Math.min(stages.length - 1, index));
    const stage = stages[active];
    root.querySelectorAll("[data-lesson-stage]").forEach((button, i) => {
      const selected = i === active;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    root.querySelector("#lessonStageEyebrow").textContent = stage.eyebrow;
    root.querySelector("#lessonStageBody").innerHTML = stage.body ? `<p>${escapeHTML(stage.body?.[en ? "en" : "uz"] || "")}</p>` : "";
    root.querySelector("#lessonStagePrompt").textContent = `✦ ${stage.prompt}`;
    const mount = root.querySelector("#lessonCheckpointMount");
    mount.hidden = stage.id !== "checkpoint";
    root.querySelector("#lessonStageProgress").textContent = tr(`${active + 1} / 4 bosqich`, `Stage ${active + 1} of 4`);
    const next = root.querySelector("#lessonStageNext");
    next.textContent = active === stages.length - 1 ? tr("Dars testiga o‘tish →", "Go to lesson quiz →") : tr("Keyingi bosqich →", "Next stage →");
  };
  root.querySelectorAll("[data-lesson-stage]").forEach((button, i) => button.addEventListener("click", () => show(i)));
  root.querySelector("#lessonStageNext")?.addEventListener("click", () => {
    if (active < stages.length - 1) show(active + 1);
    else {
      const drill = document.getElementById("duoDrill");
      if (drill) drill.scrollIntoView({ behavior: "smooth", block: "center" });
      else document.getElementById("startLessonQuiz")?.click();
    }
  });
  root.querySelectorAll("[data-check-option]").forEach(button => button.addEventListener("click", () => {
    if (!quiz) return;
    const chosen = Number(button.dataset.checkOption);
    const correct = chosen === quiz.answer;
    root.querySelectorAll("[data-check-option]").forEach(option => {
      option.disabled = true;
      if (Number(option.dataset.checkOption) === quiz.answer) option.classList.add("is-correct");
      else if (option === button && !correct) option.classList.add("is-incorrect");
    });
    const feedback = root.querySelector("#lessonCheckFeedback");
    feedback.className = `lesson-check-feedback ${correct ? "is-correct" : "is-incorrect"}`;
    feedback.textContent = `${correct ? tr("To‘g‘ri!", "Correct!") : tr("Hali emas. To‘g‘ri javob ajratildi.", "Not quite. The correct answer is highlighted.")} ${quiz.explain}`;
  }));
  show(0);
}

function renderHybridLessonGuide(subject, index) {
  const en = document.documentElement.lang === "en";
  const tr = (uz, english) => en ? english : uz;
  const lessonId = `${subject}_${index}`;
  const practice = HYBRID_PRACTICE[subject]?.[index] || ["Create one example and explain why it works.", "Bitta misol yarat va nima uchun ishlashini tushuntir."];
  const steps = [
    { title: tr("O‘rgan", "Learn"), detail: tr("Nazariyani o‘qi va misollarni tushun.", "Read the explanation and understand the examples."), icon: "01" },
    { title: tr("Amalda bajar", "Apply"), detail: practice[en ? 0 : 1], icon: "02" },
    { title: tr("O‘zing tushuntir", "Teach back"), detail: tr("Mavzuni o‘z so‘zlaring bilan izohla va misol bilan mustahkamla.", "Explain the idea in your own words and support it with an example."), icon: "03" }
  ];
  const saved = Array.isArray(appData.lessonSteps?.[lessonId]) ? appData.lessonSteps[lessonId] : [false, false, false];
  const completed = steps.filter((_, i) => Boolean(saved[i])).length;
  return `<section class="hybrid-guide" id="hybridGuide" data-subject="${subject}" data-lesson-index="${index}">
    <div class="hybrid-guide-head"><div><span class="eyebrow">${tr("HYBRID DARS YO‘LI", "HYBRID LESSON FLOW")}</span><h4>${tr("O‘rgan · Amalda bajar · Tushuntir", "Learn · Apply · Teach back")}</h4><p>${tr("Har bir darsni uch bosqichda mustahkamla. Belgilaring avtomatik saqlanadi.", "Consolidate each lesson in three stages. Your checkmarks are saved automatically.")}</p></div><div class="hybrid-guide-count"><strong id="hybridStepCount">${completed}/3</strong><small>${tr("bosqich", "steps")}</small></div></div>
    <div class="hybrid-guide-progress"><span id="hybridGuideProgress" style="width:${completed / 3 * 100}%"></span></div>
    <div class="hybrid-step-list">${steps.map((step, i) => `<button class="hybrid-step ${saved[i] ? "is-complete" : ""}" type="button" data-guide-step="${i}" aria-pressed="${Boolean(saved[i])}"><span class="hybrid-step-number">${saved[i] ? "✓" : step.icon}</span><span class="hybrid-step-copy"><strong>${step.title}</strong><small>${escapeHTML(step.detail)}</small></span><span class="hybrid-step-state">${saved[i] ? tr("Bajarildi", "Done") : tr("Belgilash", "Mark done")}</span></button>`).join("")}</div>
    <p class="hybrid-guide-tip">✦ ${tr("Maslahat: barcha uch bosqich tugagach, dars testini ishlash ancha samarali bo‘ladi.", "Tip: complete all three stages before taking the lesson quiz for a stronger learning cycle.")}</p>
  </section>`;
}

function bindHybridLessonGuide(subject, index) {
  const guide = document.getElementById("hybridGuide");
  if (!guide) return;
  guide.querySelectorAll("[data-guide-step]").forEach(button => button.addEventListener("click", () => {
    const lessonId = `${subject}_${index}`;
    const stepIndex = Number(button.dataset.guideStep);
    const steps = Array.isArray(appData.lessonSteps?.[lessonId]) ? [...appData.lessonSteps[lessonId]] : [false, false, false];
    steps[stepIndex] = !steps[stepIndex];
    appData.lessonSteps[lessonId] = steps;
    saveData();
    const replacement = document.createElement("div");
    replacement.innerHTML = renderHybridLessonGuide(subject, index);
    guide.replaceWith(replacement.firstElementChild);
    bindHybridLessonGuide(subject, index);
  }));
}

function getAssignmentPack(subject, index) {
  const pack = window.DAYFLOW_LESSON_STUDIO?.[subject]?.[index];
  if (!pack) return null;
  const lang = getLanguage();
  const pick = value => typeof value === "string" ? value : value?.[lang] || value?.uz || "";
  return { prompt: pick(pack.project), practice: pick(pack.practice), goal: pick(pack.goal), pitfall: pick(pack.pitfall) };
}

function renderAssignmentWorkspace(subject, index) {
  const id = `${subject}_${index}`;
  const pack = getAssignmentPack(subject, index);
  if (!pack) return "";
  const saved = appData.assignmentSubmissions?.[id] || {};
  const en = getLanguage() === "en";
  const checks = [en ? "I answered the task fully" : "Topshiriqni to‘liq bajardim", en ? "I checked my result" : "Natijamni tekshirdim", en ? "I can explain my solution" : "Yechimimni tushuntira olaman"];
  return `<section class="assignment-workspace panel" id="assignmentWorkspace"><div class="assignment-heading"><div><span class="eyebrow">${en ? "PRACTICAL ASSIGNMENT" : "AMALIY TOPSHIRIQ"}</span><h3>${en ? "Show what you have learned" : "O‘rganganingni amalda ko‘rsat"}</h3></div><span class="soft-pill">${saved.submittedAt ? (en ? "SUBMITTED" : "TOPSHIRILDI") : (en ? "DRAFT" : "QORALAMA")}</span></div><p class="assignment-prompt">${escapeHTML(pack.prompt)}</p><p class="muted assignment-hint">${en ? "Use your own words. Add steps, examples or code where relevant." : "O‘z so‘zlaring bilan yoz. Kerak bo‘lsa, yechim bosqichlari, misol yoki kod qo‘sh."}</p><label class="assignment-answer-label" for="assignmentAnswer">${en ? "Your submission" : "Sening javobing"}</label><textarea id="assignmentAnswer" rows="6" maxlength="5000" placeholder="${en ? "Write your solution here..." : "Yechimingni shu yerga yoz..."}">${escapeHTML(saved.answer || "")}</textarea><div class="assignment-rubric"><strong>${en ? "Before submitting, check:" : "Topshirishdan oldin tekshir:"}</strong>${checks.map((label,i)=>`<label><input type="checkbox" data-assignment-check="${i}" ${saved.checks?.[i] ? "checked" : ""}><span>${label}</span></label>`).join("")}</div><div class="assignment-footer"><small id="assignmentWordCount">${(saved.answer || "").trim() ? (saved.answer || "").trim().split(/\s+/).length : 0} ${en ? "words" : "so‘z"}</small><button class="primary-button" id="saveAssignmentButton" type="button">${saved.submittedAt ? (en ? "Update submission" : "Javobni yangilash") : (en ? "Save submission" : "Topshiriqni topshirish")}</button></div><p class="assignment-disclaimer">${en ? "This is a saved student submission and self-check, not an automatic teacher grade." : "Bu saqlangan o‘quvchi javobi va o‘z-o‘zini tekshirish vositasi; avtomatik o‘qituvchi bahosi emas."}</p></section>`;
}

function bindAssignmentWorkspace(subject, index) {
  const area = document.getElementById("assignmentWorkspace");
  if (!area) return;
  const answer = document.getElementById("assignmentAnswer");
  const count = document.getElementById("assignmentWordCount");
  const saveDraft = () => {
    const id = `${subject}_${index}`;
    const previous = appData.assignmentSubmissions?.[id] || {};
    const checks = [...area.querySelectorAll("[data-assignment-check]")].map(input => input.checked);
    appData.assignmentSubmissions ||= {};
    appData.assignmentSubmissions[id] = { ...previous, answer: answer?.value.slice(0, 5000) || "", checks, updatedAt: Date.now(), submittedAt: null, status: "draft" };
    saveData();
  };
  answer?.addEventListener("input", () => {
    const words = answer.value.trim() ? answer.value.trim().split(/\s+/).length : 0;
    if (count) count.textContent = `${words} ${getLanguage() === "en" ? "words" : "so‘z"}`;
    saveDraft();
  });
  area.querySelectorAll("[data-assignment-check]").forEach(input => input.addEventListener("change", saveDraft));
  document.getElementById("saveAssignmentButton")?.addEventListener("click", () => {
    const text = answer?.value.trim() || "";
    if (text.length < 20) {
      showToast(getLanguage() === "en" ? "Add a little more detail before submitting (at least 20 characters)." : "Topshirishdan oldin javobni biroz kengaytir (kamida 20 ta belgi)." );
      answer?.focus();
      return;
    }
    const checks = [...area.querySelectorAll("[data-assignment-check]")].map(input => input.checked);
    if (!checks.every(Boolean)) {
      showToast(getLanguage() === "en" ? "Complete the self-check before submitting." : "Topshirishdan oldin o‘z-o‘zini tekshirish bandlarini belgila.");
      return;
    }
    const id = `${subject}_${index}`;
    appData.assignmentSubmissions ||= {};
    appData.assignmentSubmissions[id] = { answer: text.slice(0,5000), checks, submittedAt: Date.now(), updatedAt: Date.now(), status: "submitted", wordCount: text.split(/\s+/).length };
    saveData();
    showToast(getLanguage() === "en" ? "Assignment saved." : "Topshiriq saqlandi.");
    openLesson(subject, index);
  });
}

function renderLessonMission(subject, index) {
  const en = getLanguage() === "en";
  const pack = window.DAYFLOW_LESSON_STUDIO?.[subject]?.[index];
  if (!pack) return "";
  const id = `${subject}_${index}`;
  const saved = appData.lessonChallenges?.[id] || {};
  const pick = value => escapeHTML(value?.[en ? "en" : "uz"] || "");
  const meta = {
    korean: en ? ["LANGUAGE FIELD MISSION", "Build a real-life response", "Speak or write your own answer using today's Korean." ] : ["TIL MISSIYASI", "Vaziyatni koreys tilida hal qil", "Bugungi koreys tilidan foydalanib o‘z javobingni yoz yoki ayt."],
    japanese: en ? ["LANGUAGE FIELD MISSION", "Build a real-life response", "Use today's Japanese to respond in your own words."] : ["TIL MISSIYASI", "Vaziyatni yapon tilida hal qil", "Bugungi yapon tilidan foydalanib o‘z javobingni yoz yoki ayt."],
    programming: en ? ["BUILD & DEBUG MISSION", "Turn the concept into a working idea", "Explain the steps, write a small code sample or describe how you would test it."] : ["BUILD & DEBUG MISSIYASI", "Tushunchani ishlaydigan yechimga aylantir", "Qadamlarni tushuntir, kichik kod yoz yoki uni qanday sinashingni bayon qil."],
    school: en ? ["PROBLEM-SOLVING MISSION", "Think it through, then show your method", "Show the steps, explain why they work and check your result."] : ["MUAMMO YECHISH MISSIYASI", "O‘yla, yech va usulingni ko‘rsat", "Qadamlarni yoz, nima uchun ishlashini tushuntir va natijani tekshir."]
  }[subject];
  return `<section class="lesson-mission" id="lessonMission" data-mission-id="${id}">
    <div class="mission-topline"><span class="mission-kicker">✦ ${meta[0]}</span><span class="mission-status ${saved.completed ? "is-complete" : ""}" id="missionStatus">${saved.completed ? (en ? "CLEARED" : "BAJARILDI") : (en ? "READY" : "TAYYOR")}</span></div>
    <div class="mission-heading"><div><span class="mission-index">${en ? "SIDE QUEST" : "QO‘SHIMCHA MISSIYA"} · ${String(index + 1).padStart(2,"0")}</span><h3>${meta[1]}</h3><p>${meta[2]}</p></div><div class="mission-emblem">⚡</div></div>
    <div class="mission-brief"><span>${en ? "YOUR CHALLENGE" : "SENING TOPSHIRIG‘ING"}</span><p>${pick(pack.practice)}</p><small>${en ? "Bonus round" : "Bonus bosqich"}: ${pick(pack.project)}</small></div>
    <label class="mission-answer-label" for="missionAnswer">${en ? "YOUR PLAN / SOLUTION" : "SENING YECHIMING / JAVOBING"}</label>
    <textarea id="missionAnswer" maxlength="1600" placeholder="${en ? "Show your thinking here…" : "Fikrlashing va yechimingni shu yerga yoz…"}">${escapeHTML(saved.answer || "")}</textarea>
    <div class="mission-answer-meta"><span id="missionWordCount">${(saved.answer || "").trim() ? (saved.answer || "").trim().split(/\s+/).length : 0} ${en ? "words" : "so‘z"}</span><span>${en ? "Saved on this device" : "Ushbu qurilmada saqlanadi"}</span></div>
    <details class="mission-hint"><summary>◈ ${en ? "Open a hint" : "Ishorani ochish"}</summary><p>${pick(pack.example)}</p><p class="mission-warning">${pick(pack.pitfall)}</p></details>
    <div class="mission-checks"><strong>${en ? "Before you clear the mission" : "Missiyani yakunlashdan oldin"}</strong>
      <label><input type="checkbox" data-mission-check="0" ${saved.checks?.[0] ? "checked" : ""}> ${en ? "I attempted the challenge myself." : "Topshiriqni o‘zim bajarib ko‘rdim."}</label>
      <label><input type="checkbox" data-mission-check="1" ${saved.checks?.[1] ? "checked" : ""}> ${en ? "I can explain why my answer works." : "Javobim nima uchun to‘g‘ri ekanini tushuntira olaman."}</label>
    </div>
    <div class="mission-footer"><span id="missionSaveState">${saved.completed ? (en ? "Mission cleared · progress saved" : "Missiya bajarildi · natija saqlandi") : (en ? "Your draft saves automatically" : "Qoralama avtomatik saqlanadi")}</span><div class="mission-buttons"><button type="button" class="outline-button" id="reviewMissionButton">✦ ${en ? "Ask AI Teacher" : "AI Teacher’dan fikr ol"}</button><button type="button" class="primary-button" id="completeMissionButton">${saved.completed ? (en ? "Mission cleared ✓" : "Bajarildi ✓") : (en ? "Clear mission" : "Missiyani yakunlash")}</button></div></div>
    <p class="mission-note">${en ? "Self-check only — this is not an automatic grade. Ask your Academy Teacher for an explanation or feedback." : "Bu o‘z-o‘zini tekshirish — avtomatik baho emas. Izoh yoki fikr olish uchun Academy Teacher’dan so‘rashing mumkin."}</p>
  </section>`;
}

function bindLessonMission(subject, index) {
  const area = document.getElementById("lessonMission");
  if (!area) return;
  const id = `${subject}_${index}`;
  const answer = area.querySelector("#missionAnswer");
  const count = area.querySelector("#missionWordCount");
  const checks = [...area.querySelectorAll("[data-mission-check]")];
  const saveDraft = () => {
    appData.lessonChallenges ||= {};
    const previous = appData.lessonChallenges[id] || {};
    appData.lessonChallenges[id] = { ...previous, answer: (answer?.value || "").slice(0,1600), checks: checks.map(item => item.checked), completed: false, completedAt: null, updatedAt: Date.now() };
    saveData();
  };
  answer?.addEventListener("input", () => {
    const words = answer.value.trim() ? answer.value.trim().split(/\s+/).length : 0;
    if (count) count.textContent = `${words} ${getLanguage() === "en" ? "words" : "so‘z"}`;
    saveDraft();
  });
  checks.forEach(item => item.addEventListener("change", saveDraft));
  document.getElementById("reviewMissionButton")?.addEventListener("click", () => window.DAYFLOW_AI_TEACHER?.reviewMission());
  document.getElementById("completeMissionButton")?.addEventListener("click", () => {
    if ((answer?.value.trim() || "").length < 30) {
      showToast(getLanguage() === "en" ? "Write at least 30 characters showing your thinking." : "Fikrlashingni kamida 30 ta belgi bilan yoz.");
      answer?.focus(); return;
    }
    if (!checks.every(item => item.checked)) {
      showToast(getLanguage() === "en" ? "Complete both self-checks first." : "Avval ikkala o‘z-o‘zini tekshirish bandini belgila.");
      return;
    }
    appData.lessonChallenges ||= {};
    appData.lessonChallenges[id] = { answer: answer.value.slice(0,1600), checks: checks.map(item => item.checked), completed: true, completedAt: Date.now(), updatedAt: Date.now() };
    saveData();
    showToast(getLanguage() === "en" ? "Mission cleared. Progress saved!" : "Missiya bajarildi. Natija saqlandi!");
    openLesson(subject, index);
  });
}

function renderCourseCoreContent(subject, index, lesson) {
  const en = getLanguage() === "en";
  if (en) return lesson.content || "";
  const pack = window.DAYFLOW_LESSON_STUDIO?.[subject]?.[index];
  if (!pack) return lesson.content || "";
  const safe = value => escapeHTML(value?.uz || "");
  return `<h3>Darsning asosiy g‘oyasi</h3><p>${safe(pack.goal)}</p><h3>Tushuncha va ishlangan misol</h3><p>${safe(pack.example)}</p><h3>O‘zing sinab ko‘r</h3><p>${safe(pack.practice)}</p><details class="course-reference-notes"><summary>English reference notes</summary>${lesson.content}</details>`;
}

function unlockNextCourseLesson(subject, index) {
  const order = getPathLessonOrder(subject);
  const position = order.indexOf(index);
  if (position >= 0 && position < order.length - 1) {
    const nextButton = document.getElementById("nextCourseLesson");
    if (nextButton) nextButton.disabled = false;
  }
}

function renderCourseLessonNavigation(subject, index) {
  const lessons = LESSONS[subject] || [];
  const en = getLanguage() === "en";
  const done = lessons.filter((_, i) => appData.lessonDone.includes(`${subject}_${i}`)).length;
  const percent = Math.round(done / Math.max(lessons.length, 1) * 100);
  const order = getPathLessonOrder(subject);
  const position = order.indexOf(index);
  const previous = position > 0 ? order[position - 1] : null;
  const needsPass = subject === "korean" || subject === "japanese" || subject === "programming";
  const canAdvance = !needsPass || appData.lessonDone.includes(`${subject}_${index}`);
  const next = canAdvance && position >= 0 && position < order.length - 1 ? order[position + 1] : null;
  return `<section class="course-reader-nav" aria-label="${en ? "Course lesson navigation" : "Kurs dars navigatsiyasi"}">
    <div class="course-reader-top"><button class="course-back-button" id="backToCourse" type="button">← ${en ? "Course overview" : "Kurs dasturiga qaytish"}</button><span>${en ? "LESSON" : "DARS"} ${String(Math.max(0, position) + 1).padStart(2,"0")} / ${String(order.length).padStart(2,"0")}</span></div>
    <div class="course-reader-progress"><span style="width:${percent}%"></span></div>
    <div class="course-reader-bottom"><small>${done}/${lessons.length} ${en ? "lessons completed" : "dars bajarilgan"} · ${percent}%</small><div class="course-reader-actions"><button class="outline-button" id="previousCourseLesson" type="button" ${previous === null ? "disabled" : ""}>← ${en ? "Previous" : "Oldingi"}</button><button class="primary-button" id="nextCourseLesson" type="button" ${next === null ? "disabled" : ""}>${en ? "Next lesson" : "Keyingi dars"} →</button></div></div>
  </section>`;
}

function getCodeChallenge(index) {
  const challenges = [
    { title: "Build your first HTML page", goal: "Create a main heading and a short paragraph.", hint: "Use <h1> for the page title and <p> for the description.", html: "<main>\n  <!-- Add your h1 and paragraph -->\n</main>", css: "body { font-family: Arial, sans-serif; padding: 24px; }", js: "", check: code => /<h1\b/i.test(code.html) && /<p\b/i.test(code.html) },
    { title: "Style a profile card", goal: "Give the card a background color, rounded corners and inner spacing.", hint: "Try background, border-radius and padding.", html: "<article class=\"card\">\n  <h1>My profile</h1>\n  <p>I'm learning to code.</p>\n</article>", css: ".card {\n  /* Add background, border-radius and padding */\n}\n", js: "", check: code => /background\s*:/i.test(code.css) && /border-radius\s*:/i.test(code.css) && /padding\s*:/i.test(code.css) },
    { title: "Create a JavaScript variable", goal: "Create a const variable named greeting and log it to the console.", hint: "Use const greeting = 'Hello DAYFLOW'; then console.log(greeting).", html: "<h1>JavaScript basics</h1>\n<p>Open the console output below.</p>", css: "body { font-family: Arial, sans-serif; padding: 24px; }", js: "// Create greeting and log it\n", check: code => /const\s+greeting\s*=/.test(code.js) && /console\.log\s*\(\s*greeting\s*\)/.test(code.js) },
    { title: "Use conditions and functions", goal: "Write getStatus(score). Return 'Passed' when score is 70 or more, otherwise return 'Keep practising'.", hint: "Create a function, then use if / else to return the correct message.", html: "<h1>Score checker</h1>\n<p>Check the function in the console.</p>", css: "body { font-family: Arial, sans-serif; padding: 24px; }", js: "function getStatus(score) {\n  // Add an if / else statement\n}\n\nconsole.log(getStatus(85));\n", check: code => /function\s+getStatus\s*\(\s*score\s*\)/.test(code.js) && /if\s*\(\s*score\s*>=\s*70\s*\)/.test(code.js) && /return\s+['\"]Passed['\"]/.test(code.js) && /return\s+['\"]Keep practising['\"]/.test(code.js) },
    { title: "Solve a problem with an algorithm", goal: "Write findLargest(numbers) to return the largest number in an array.", hint: "Start with the first value, loop through the array and update the largest value when needed.", html: "<h1>Find the largest number</h1>\n<p>Open the console to test your function.</p>", css: "body { font-family: Arial, sans-serif; padding: 24px; }", js: "function findLargest(numbers) {\n  // Build your algorithm\n}\n\nconsole.log(findLargest([3, 9, 2, 7]));\n", check: code => /function\s+findLargest\s*\(\s*numbers\s*\)/.test(code.js) && /for\s*\(/.test(code.js) && /return\s+largest/.test(code.js) },
    { title: "Arrange a layout with Flexbox", goal: "Make the .row container a flex layout and add a gap.", hint: "Set display: flex and gap on .row.", html: "<div class=\"row\"><span>HTML</span><span>CSS</span><span>JS</span></div>", css: ".row {\n  /* Add your flex layout */\n}\n", js: "", check: code => /\.row\s*\{[^}]*display\s*:\s*flex/i.test(code.css) && /\.row\s*\{[^}]*gap\s*:/i.test(code.css) },
    { title: "Make a button interactive", goal: "When the button is clicked, update the message text.", hint: "Select the button and message, then add a click event listener.", html: "<button id=\"helloBtn\">Say hello</button>\n<p id=\"message\">Waiting...</p>", css: "button { padding: 10px 16px; cursor: pointer; }", js: "const button = document.querySelector('#helloBtn');\nconst message = document.querySelector('#message');\n// Add a click event\n", check: code => /addEventListener\s*\(\s*['\"]click['\"]/.test(code.js) && /message\.textContent\s*=/.test(code.js) },
    { title: "Debug and clean up a function", goal: "Fix the calculation so calculateTotal multiplies price by quantity.", hint: "The starter code adds the values. Change the operator so the total is correct.", html: "<h1>Debugging practice</h1>\n<p>Open the console to inspect the result.</p>", css: "body { font-family: Arial, sans-serif; padding: 24px; }", js: "function calculateTotal(price, quantity) {\n  const total = price + quantity; // Fix this line\n  return total;\n}\n\nconsole.log(calculateTotal(5, 3));\n", check: code => /const\s+total\s*=\s*price\s*\*\s*quantity/.test(code.js) && /return\s+total/.test(code.js) }
  ];
  return challenges[index] || { title: "Practice the lesson", goal: "Build a small example that uses the idea from this lesson.", hint: "Use the lesson notes above, then run your work to preview it.", html: "<main>\n  <h1>My practice</h1>\n  <p>I'm learning by building.</p>\n</main>", css: "body { font-family: Arial, sans-serif; padding: 24px; }\n", js: "console.log('Practice complete');", check: code => /<h1\b/i.test(code.html) && code.html.trim().length > 30 };
}

function renderCodeWorkspace(subject, index) {
  const challenge = getCodeChallenge(index);
  const key = `dayflow_code_${subject}_${index}`;
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem(key) || "{}"); } catch (_) { draft = {}; }
  const code = { html: typeof draft.html === "string" ? draft.html : challenge.html, css: typeof draft.css === "string" ? draft.css : challenge.css, js: typeof draft.js === "string" ? draft.js : challenge.js };
  const safeJson = JSON.stringify(code).replace(/</g, "\\u003c");
  const defaultTab = index === 2 || index === 3 || index === 4 || index === 6 || index >= 7 ? "js" : index === 1 || index === 5 ? "css" : "html";
  const tr = (uz, english) => getLanguage() === "en" ? english : uz;
  return `<section class="coddy-workspace" id="coddyWorkspace" data-code-index="${index}" data-default-tab="${defaultTab}"><header class="coddy-workspace-header"><div><span class="eyebrow">CODING CHALLENGE · ${String(index + 1).padStart(2,"0")}</span><h3>${escapeHTML(challenge.title)}</h3><p>${escapeHTML(challenge.goal)}</p></div><span class="coddy-difficulty">${index < 2 ? "BEGINNER" : "PRACTICE"}</span></header><div class="coddy-workspace-grid"><section class="coddy-instructions"><div class="coddy-pane-title">${tr("TOPSHIRIQ", "TASK")}</div><p>${escapeHTML(challenge.goal)}</p><div class="coddy-hint"><b>💡 ${tr("Maslahat", "Hint")}</b><span>${escapeHTML(challenge.hint)}</span></div><div class="coddy-check-status" id="coddyCheckStatus" aria-live="polite">${tr("Kod yozib, Check tugmasini bos.", "Write your code, then press Check.")}</div><button class="primary-button coddy-check-button" id="coddyCheckButton" type="button">✓ ${tr("Yechimni tekshirish", "Check solution")}</button></section><section class="coddy-editor-panel"><div class="coddy-pane-title coddy-editor-toolbar"><span>⌨ ${tr("KOD EDITORI", "CODE EDITOR")}</span><div class="coddy-tabs"><button type="button" class="${defaultTab === "html" ? "active" : ""}" data-code-tab="html">HTML</button><button type="button" class="${defaultTab === "css" ? "active" : ""}" data-code-tab="css">CSS</button><button type="button" class="${defaultTab === "js" ? "active" : ""}" data-code-tab="js">JS</button></div></div><div class="coddy-editor-wrap"><pre class="coddy-line-numbers" id="coddyLineNumbers" aria-hidden="true">1</pre><textarea class="coddy-code-editor" id="coddyCodeEditor" maxlength="20000" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Code editor">${escapeHTML(code[defaultTab])}</textarea></div><div class="coddy-editor-actions"><button class="outline-button" id="coddyResetButton" type="button">↺ ${tr("Qayta tiklash", "Reset")}</button><button class="primary-button" id="coddyRunButton" type="button">▶ ${tr("Ishga tushirish", "Run code")}</button></div></section><section class="coddy-preview-panel"><div class="coddy-pane-title">${tr("NATIJA", "OUTPUT")} <span id="coddyRunState">● ${tr("Tayyor", "Ready")}</span></div><iframe id="coddyPreview" title="Coding exercise preview" sandbox="allow-scripts" referrerpolicy="no-referrer" srcdoc="<!doctype html><html><body style='font-family:Arial;padding:20px;color:#222'>Run your code to see the result.</body></html>"></iframe><pre class="coddy-console" id="coddyConsole" aria-live="polite">${tr("Console natijalari shu yerda ko‘rinadi.", "Console output will appear here.")}</pre></section></div><script type="application/json" id="coddyInitialCode">${safeJson}</script></section>`;
}

function bindCodeWorkspace(subject, index) {
  const root = document.getElementById("coddyWorkspace");
  if (!root) return;
  const challenge = getCodeChallenge(index);
  const key = `dayflow_code_${subject}_${index}`;
  const initial = JSON.parse(document.getElementById("coddyInitialCode").textContent);
  const code = { ...initial };
  let activeTab = root.dataset.defaultTab || "html";
  const editor = document.getElementById("coddyCodeEditor");
  const lineNumbers = document.getElementById("coddyLineNumbers");
  const consoleHost = document.getElementById("coddyConsole");
  const status = document.getElementById("coddyCheckStatus");
  let runTimeout = null;
  const updateLineNumbers = () => {
    const count = Math.min(1000, Math.max(1, editor.value.split("\n").length));
    lineNumbers.textContent = Array.from({ length: count }, (_, i) => i + 1).join("\n");
  };
  const saveDraft = () => { code[activeTab] = editor.value; localStorage.setItem(key, JSON.stringify(code)); };
  const loadTab = tab => {
    saveDraft(); activeTab = tab; editor.value = code[tab]; updateLineNumbers();
    root.querySelectorAll("[data-code-tab]").forEach(button => button.classList.toggle("active", button.dataset.codeTab === tab));
    editor.setAttribute("aria-label", `${tab.toUpperCase()} code editor`);
  };
  root.querySelectorAll("[data-code-tab]").forEach(button => button.addEventListener("click", () => loadTab(button.dataset.codeTab)));
  editor.addEventListener("input", () => { saveDraft(); updateLineNumbers(); });
  editor.addEventListener("keydown", event => {
    if (event.key === "Tab") {
      event.preventDefault();
      editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end");
      saveDraft(); updateLineNumbers();
    } else if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      document.getElementById("coddyRunButton").click();
    }
  });
  editor.addEventListener("scroll", () => { lineNumbers.scrollTop = editor.scrollTop; });
  updateLineNumbers();
  document.getElementById("coddyResetButton").addEventListener("click", () => {
    Object.assign(code, { html: challenge.html, css: challenge.css, js: challenge.js });
    localStorage.setItem(key, JSON.stringify(code)); editor.value = code[activeTab]; updateLineNumbers();
    status.textContent = getLanguage() === "en" ? "Starter code restored." : "Boshlang‘ich kod tiklandi.";
    status.className = "coddy-check-status";
  });
  document.getElementById("coddyRunButton").addEventListener("click", () => {
    saveDraft();
    const frame = document.getElementById("coddyPreview");
    const captured = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'"><style>${code.css.replace(/<\/style/gi,"<\\/style")}</style></head><body>${code.html.replace(/<\/script/gi,"<\\/script")}<script>const __logs=[];const __old=console.log;console.log=(...args)=>{__logs.push(args.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' '));__old(...args)};window.addEventListener('error',e=>parent.postMessage({type:'dayflow-code-error',message:e.message},'*'));try{${code.js.replace(/<\/script/gi,"<\\/script")}}catch(e){__logs.push('Error: '+e.message)}window.parent.postMessage({type:'dayflow-code-output',logs:__logs},'*');<\/script></body></html>`;
    if (runTimeout) clearTimeout(runTimeout);
    frame.srcdoc = captured;
    document.getElementById("coddyRunState").textContent = "● Running";
    consoleHost.textContent = getLanguage() === "en" ? "Code running in a sandboxed preview…" : "Kod xavfsiz preview muhitida ishlayapti…";
    runTimeout = setTimeout(() => {
      const runState = document.getElementById("coddyRunState");
      if (runState?.textContent.includes("Running")) {
        frame.srcdoc = "<!doctype html><html><body style='font:14px Arial;padding:18px'>Preview stopped after the 2-second time limit.</body></html>";
        consoleHost.textContent = getLanguage() === "en" ? "Execution stopped: time limit reached." : "Bajarilish to‘xtatildi: vaqt chegarasi tugadi.";
        runState.textContent = "● Stopped";
      }
    }, 2000);
  });
  document.getElementById("coddyCheckButton").addEventListener("click", () => {
    saveDraft();
    const passed = Boolean(challenge.check(code));
    if (passed) {
      const lessonId = `${subject}_${index}`;
      if (!appData.lessonDone.includes(lessonId)) appData.lessonDone.push(lessonId);
      unlockNextCourseLesson(subject, index);
      saveData();
      status.textContent = getLanguage() === "en" ? "✓ Tests passed! Lesson completed — +20 XP." : "✓ Testlardan o‘tding! Dars bajarildi — +20 XP.";
      status.className = "coddy-check-status is-success";
      renderProgress();
    } else {
      status.textContent = getLanguage() === "en" ? "Not quite yet. Check the requirements and try again." : "Hali to‘liq emas. Topshiriq shartlarini tekshirib, qayta urin.";
      status.className = "coddy-check-status is-error";
    }
  });
  window.addEventListener("message", event => {
    if (event.source !== document.getElementById("coddyPreview")?.contentWindow || !event.data || !String(event.data.type).startsWith("dayflow-code-")) return;
    if (runTimeout) clearTimeout(runTimeout);
    if (event.data.type === "dayflow-code-output") consoleHost.textContent = event.data.logs?.length ? event.data.logs.join("\n") : (getLanguage() === "en" ? "No console output." : "Console natijasi yo‘q.");
    if (event.data.type === "dayflow-code-error") consoleHost.textContent = `Error: ${String(event.data.message).slice(0,240)}`;
  });
}

const DURI_STYLES = {
  modern: { label: "Modern 3D", className: "style-modern", image: "assets/mascots/duri-modern-3d.jpg" },
  premium: { label: "Premium 2D", className: "style-premium", image: "assets/mascots/duri-premium-2d.jpg" },
  anime: { label: "Anime-inspired", className: "style-anime", image: "assets/mascots/duri-anime-inspired.jpg" },
  hybrid: { label: "Hybrid Style", className: "style-hybrid", image: "assets/mascots/duri-hybrid.jpg" }
};

function getDuriStyle() {
  try { const saved = localStorage.getItem("dayflowDuriStyle"); return DURI_STYLES[saved] ? saved : "hybrid"; }
  catch { return "hybrid"; }
}

function renderDuriCharacter(style = getDuriStyle()) {
  const mascot = DURI_STYLES[style] || DURI_STYLES.hybrid;
  return `<div class="duri-live-character duri-3d-stage ${mascot.className}" id="duriLiveCharacter" role="img" aria-label="DURI, fully rigged animated 3D Korean learning companion">
    <canvas class="duri-3d-canvas" aria-hidden="true"></canvas>
    <span class="duri-live-fx duri-fx-heart" aria-hidden="true">♥</span><span class="duri-live-fx duri-fx-star" aria-hidden="true">✦</span>
  </div>`;
}

function setDuriStyle(style) {
  if (!DURI_STYLES[style]) return;
  try { localStorage.setItem("dayflowDuriStyle", style); } catch {}
  const stage = document.getElementById("duriLiveCharacter");
  const label = document.getElementById("duriStyleLabel");
  if (stage) { stage.classList.remove(...Object.values(DURI_STYLES).map(item => item.className)); stage.classList.add(DURI_STYLES[style].className); }
  if (label) label.textContent = DURI_STYLES[style].label;
  document.querySelectorAll("[data-duri-style]").forEach(button => {
    const active = button.dataset.duriStyle === style;
    button.classList.toggle("is-active", active); button.setAttribute("aria-pressed", String(active));
  });
}

function buildLessonPracticeSet(subject, index) {
  const source = LEARNING_QUIZZES[subject]?.[index] || [];
  if (!source.length) return [];
  const rounds = [];
  source.forEach(question => {
    rounds.push({ ...question, options: [...question.options], roundType: "core" });
    const correctValue = question.options[question.answer];
    question.options.forEach((option, optionIndex) => {
      if (optionIndex === question.answer || rounds.length >= 10) return;
      rounds.push({
        q: `True or false: “${option}” is the correct answer to: ${question.q}`,
        options: ["True", "False"], answer: 1,
        explain: `“${option}” is not correct here. ${question.explain}`,
        roundType: "truefalse"
      });
    });
    if (rounds.length < 10) {
      const options = [...question.options];
      const shift = options.length > 1 ? 1 : 0;
      const rotated = options.map((_, i) => options[(i + shift) % options.length]);
      rounds.push({ ...question, q: `Quick recall: ${question.q}`, options: rotated, answer: rotated.indexOf(correctValue), roundType: "quick" });
    }
    if (rounds.length < 10) {
      const options = [...question.options].reverse();
      rounds.push({ ...question, q: `Mini challenge: ${question.q}`, options, answer: options.indexOf(correctValue), roundType: "challenge" });
    }
  });
  return rounds.slice(0, 10);
}

function renderLanguageDrill(subject, index) {
  const questions = buildLessonPracticeSet(subject, index);
  if (!questions.length) return "";
  const en = getLanguage() === "en";
  const style = getDuriStyle();
  const mascot = DURI_STYLES[style];
  return `<section class="duo-drill" id="duoDrill"><div class="duri-companion" id="duriCompanion" data-mood="idle"><div class="duri-avatar-wrap" id="duriAvatarStage">${renderDuriCharacter(style)}<span class="duri-sparkle duri-sparkle-one" aria-hidden="true">✦</span><span class="duri-sparkle duri-sparkle-two" aria-hidden="true">✧</span><span class="duri-thinking-mark" aria-hidden="true">?</span></div><div class="duri-companion-copy"><span class="duri-name">DURI <small id="duriStyleLabel">3D character</small></span><p id="duriCompanionMessage">${en ? "Ready? Let's learn together!" : "Tayyormisan? Birga o‘rganamiz!"}</p></div></div><header class="duo-drill-top"><span class="duo-drill-mark">✦</span><div><span class="eyebrow">${en ? "DAILY PRACTICE" : "KUNDALIK MASHQ"}</span><strong>${en ? "Lesson challenge" : "Dars mashqi"}</strong></div><span id="duoDrillCount">1/${questions.length}</span></header><div class="duo-drill-progress"><i id="duoDrillProgress" style="width:${100 / questions.length}%"></i></div><div id="duoDrillBody"><span class="duo-drill-prompt">${en ? "Choose the correct answer" : "To‘g‘ri javobni tanla"}</span><h3 id="duoDrillQuestion"></h3><div class="duo-drill-options" id="duoDrillOptions"></div><div class="duo-drill-feedback" id="duoDrillFeedback" aria-live="polite"></div><div class="duo-drill-actions"><button class="primary-button" id="duoDrillCheck" type="button" disabled>${en ? "Check" : "Tekshirish"}</button><button class="primary-button" id="duoDrillContinue" type="button" hidden>${en ? "Continue" : "Davom etish"} →</button></div></div></section>`;
}

let duriLastSpokenAt = 0;
let duriSpeechCount = 0;
let duriCorrectStreak = 0;
function speakDuriMessage(message, subject, en, priority = false) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return false;
  const now = Date.now();
  if (!priority && now - duriLastSpokenAt < 18000) return false;
  try {
    const synth = window.speechSynthesis;
    if (synth.speaking && !priority) return false;
    if (priority) synth.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = subject === "korean" ? "ko-KR" : subject === "japanese" ? "ja-JP" : en ? "en-US" : "uz-UZ";
    utterance.rate = 0.9;
    utterance.pitch = 1.08;
    const voices = synth.getVoices();
    const prefix = utterance.lang.toLowerCase().slice(0,2);
    const voice = voices.find(item => item.lang?.toLowerCase().startsWith(prefix));
    if (voice) utterance.voice = voice;
    const character = document.getElementById("duriLiveCharacter");
    utterance.onstart = () => { character?.classList.add("is-speaking"); window.DURI3D?.speak(true); window.DURI3DReady?.then(api => api?.speak(true)); };
    utterance.onend = () => { character?.classList.remove("is-speaking"); window.DURI3D?.speak(false); window.DURI3DReady?.then(api => api?.speak(false)); };
    utterance.onerror = () => { character?.classList.remove("is-speaking"); window.DURI3D?.speak(false); window.DURI3DReady?.then(api => api?.speak(false)); };
    synth.speak(utterance);
    duriLastSpokenAt = now;
    duriSpeechCount++;
    return true;
  } catch { return false; }
}

function duriLessonWelcome(subject) {
  const lines = {
    korean: "안녕하세요! 오늘도 함께 한국어를 공부해요. 준비됐나요?",
    japanese: "こんにちは！今日も一緒に日本語を勉強しましょう。",
    programming: "Let's build something step by step.",
    school: "Let's focus and make progress together."
  };
  window.setTimeout(() => speakDuriMessage(lines[subject] || lines.programming, subject, getLanguage() === "en", true), 420);
}

function duriQuestionCue(subject, questionNumber) {
  if (questionNumber !== 1 && questionNumber % 4 !== 0) return;
  const lines = {
    korean: questionNumber === 1 ? "첫 번째 문제예요. 천천히 생각해 보세요." : "다음 문제예요. 잘하고 있어요!",
    japanese: questionNumber === 1 ? "最初の問題です。ゆっくり考えてください。" : "次の問題です。その調子です！",
    programming: questionNumber === 1 ? "Here's your first challenge." : "Ready for the next challenge?",
    school: questionNumber === 1 ? "Let's begin with the first question." : "Here comes the next question."
  };
  speakDuriMessage(lines[subject] || lines.school, subject, getLanguage() === "en");
}

let duriReactionTimer = 0;
function setDuriMood(mood, message, subject, en) {
  const companion = document.getElementById("duriCompanion");
  const messageHost = document.getElementById("duriCompanionMessage");
  if (!companion) return;
  companion.dataset.mood = mood;
  window.DURI3D?.setMood(mood);
  if (messageHost && message) messageHost.textContent = message;
  companion.classList.remove("duri-react");
  void companion.offsetWidth;
  companion.classList.add("duri-react");
  window.clearTimeout(duriReactionTimer);
  if (mood !== "idle") {
    duriReactionTimer = window.setTimeout(() => {
      if (!companion.isConnected) return;
      companion.classList.remove("duri-react");
      companion.dataset.mood = "idle";
    }, mood === "happy" ? 1500 : 1250);
  }
  // Speech is scheduled at meaningful lesson moments, not on every reaction.
}

function bindLanguageDrill(subject, index) {
  const root = document.getElementById("duoDrill");
  if (!root) return;
  const duriHost = document.getElementById("duriLiveCharacter");
  if (duriHost) {
    window.DURI3DReady = import("./duri-3d.js").then(module => {
      if (!duriHost.isConnected) return null;
      window.DURI3D = module.mountDuri3D(duriHost);
      return window.DURI3D;
    }).catch(error => {
      console.error("DURI 3D rig could not load:", error);
      duriHost.dataset.duri3d = "error";
    });
  }
  const questions = buildLessonPracticeSet(subject, index);
  if (!questions.length) return;
  const en = getLanguage() === "en";
  let current = 0;
  let selected = null;
  let correctCount = 0;
  let answered = false;
  const questionHost = document.getElementById("duoDrillQuestion");
  const optionsHost = document.getElementById("duoDrillOptions");
  const feedbackHost = document.getElementById("duoDrillFeedback");
  const checkButton = document.getElementById("duoDrillCheck");
  const continueButton = document.getElementById("duoDrillContinue");
  duriCorrectStreak = 0;
  duriLessonWelcome(subject);
  const renderStep = () => {
    const question = questions[current];
    selected = null;
    answered = false;
    document.getElementById("duoDrillCount").textContent = `${current + 1}/${questions.length}`;
    document.getElementById("duoDrillProgress").style.width = `${(current + 1) / questions.length * 100}%`;
    questionHost.textContent = question.q;
    const prompt = root.querySelector(".duo-drill-prompt");
    const roundLabels = en
      ? { core: "CORE QUESTION", truefalse: "TRUE OR FALSE", quick: "QUICK RECALL", challenge: "MINI CHALLENGE" }
      : { core: "ASOSIY SAVOL", truefalse: "TO‘G‘RI YOKI NOTO‘G‘RI", quick: "TEZKOR ESLASH", challenge: "MINI SINOV" };
    if (prompt) prompt.textContent = roundLabels[question.roundType] || (en ? "Choose the correct answer" : "To‘g‘ri javobni tanla");
    if (question.roundType === "truefalse") question.options = en ? ["True", "False"] : ["To‘g‘ri", "Noto‘g‘ri"];
    setDuriMood("idle");
    duriQuestionCue(subject, current + 1);
    optionsHost.innerHTML = question.options.map((option, optionIndex) => `<button class="duo-drill-option" type="button" data-duo-answer="${optionIndex}" aria-pressed="false"><span class="duo-option-letter">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHTML(option)}</span></button>`).join("");
    optionsHost.querySelectorAll("[data-duo-answer]").forEach(button => button.addEventListener("click", () => {
      if (answered) return;
      selected = Number(button.dataset.duoAnswer);
      optionsHost.querySelectorAll("[data-duo-answer]").forEach(option => {
        option.classList.toggle("is-selected", option === button);
        option.setAttribute("aria-pressed", option === button ? "true" : "false");
      });
      checkButton.disabled = false;
    }));
    feedbackHost.textContent = "";
    feedbackHost.className = "duo-drill-feedback";
    checkButton.hidden = false;
    checkButton.disabled = true;
    continueButton.hidden = true;
  };
  checkButton.addEventListener("click", () => {
    if (selected === null || answered) return;
    answered = true;
    const question = questions[current];
    const correct = selected === question.answer;
    if (correct) correctCount++;
    optionsHost.querySelectorAll("[data-duo-answer]").forEach(button => {
      const optionIndex = Number(button.dataset.duoAnswer);
      button.disabled = true;
      if (optionIndex === question.answer) button.classList.add("is-correct");
      else if (optionIndex === selected) button.classList.add("is-incorrect");
    });
    feedbackHost.textContent = `${correct ? (en ? "Correct!" : "To‘g‘ri!") : (en ? "Not quite." : "Bu safar xato.")} ${question.explain}`;
    feedbackHost.classList.add(correct ? "is-correct" : "is-incorrect");
    setDuriMood(correct ? "happy" : "thinking", correct ? (en ? "Yes! You got it! ✨" : "Barakalla! To‘g‘ri topding! ✨") : (en ? "Good try. Let's learn from it!" : "Yaxshi urinish. Birga o‘rganamiz!"));
    if (correct) {
      duriCorrectStreak++;
      if (duriCorrectStreak === 3) {
        const praise = subject === "korean" ? "세 문제 연속 정답이에요! 정말 잘했어요!" : subject === "japanese" ? "三問連続正解です！すばらしいです！" : "Three in a row! Great work!";
        speakDuriMessage(praise, subject, en);
      }
    } else {
      duriCorrectStreak = 0;
      if (current === 0 || current === 4) {
        const gentle = subject === "korean" ? "괜찮아요. 다시 한번 해봐요." : subject === "japanese" ? "大丈夫。もう一度やってみましょう。" : "That's okay. Let's try that one again.";
        speakDuriMessage(gentle, subject, en);
      }
    }
    checkButton.hidden = true;
    continueButton.hidden = false;
  });
  continueButton.addEventListener("click", () => {
    if (current < questions.length - 1) {
      current++;
      renderStep();
      return;
    }
    const score = Math.round(correctCount / questions.length * 100);
    const lessonId = `${subject}_${index}`;
    const attemptAt = Date.now();
    appData.lessonQuizResults[lessonId] = { score, correct: correctCount, total: questions.length, at: attemptAt };
    if (!Array.isArray(appData.quizAttempts)) appData.quizAttempts = [];
    appData.quizAttempts.push({ lessonId, score, correct: correctCount, total: questions.length, at: attemptAt });
    appData.quizAttempts = appData.quizAttempts.slice(-100);
    const intervalDays = getReviewIntervalDays(score);
    appData.reviewSchedule[lessonId] = { dueAt: attemptAt + intervalDays * 86400000, lastScore: score, intervalDays, reviewedAt: attemptAt };
    if (score >= 70 && subject !== "programming" && !appData.lessonDone.includes(lessonId)) appData.lessonDone.push(lessonId);
    saveData();
    renderProgress();
    root.innerHTML = `<div class="duo-drill-complete"><span class="duri-result-mascot">${score >= 70 ? "🥳" : "💛"}</span><span class="eyebrow">${en ? "LESSON RESULT" : "DARS NATIJASI"}</span><h3>${score >= 70 ? (en ? "Lesson complete!" : "Dars bajarildi!") : (en ? "One more practice round" : "Yana bir marta mashq qilamiz")}</h3><strong>${score}%</strong><p>${correctCount}/${questions.length} ${en ? "correct answers" : "to‘g‘ri javob"}${score >= 70 ? " · +10 XP" : " · " + (en ? "Review and retry" : "Takrorlab qayta urin")}</p><div class="duo-drill-result-actions"><button class="primary-button" id="duoDrillFinish" type="button">${en ? "Back to path" : "Yo‘lga qaytish"}</button>${score < 70 ? `<button class="outline-button" id="duoDrillRetry" type="button">${en ? "Try again" : "Qayta urinish"}</button>` : ""}</div></div>`;
    document.getElementById("duoDrillFinish").addEventListener("click", () => renderSubject(subject));
    document.getElementById("duoDrillRetry")?.addEventListener("click", () => {
      current = 0; correctCount = 0;
      const template = document.createElement("template");
      template.innerHTML = renderLanguageDrill(subject, index);
      root.replaceWith(template.content.firstElementChild);
      bindLanguageDrill(subject, index);
    });
  });
  renderStep();
}

function openLesson(subject, index) {
  const lesson = LESSONS[subject]?.[index];
  if (!lesson) return;
  document.body.classList.add("learning-focus-mode");
  document.getElementById("academyView")?.classList.add("is-reading");
  const lessonId = `${subject}_${index}`;
  appData.lastLessonBySubject[subject] = index;
  saveData();
  const detail = document.getElementById("lessonDetail");
  detail.innerHTML = `${renderCourseLessonNavigation(subject, index)}<header class="course-reader-heading"><span class="eyebrow">${getLanguage() === "en" ? "COURSE CHAPTER" : "KURS DARSI"}</span><h3>${escapeHTML(lesson.title)}</h3><p class="lesson-outcome">${escapeHTML(lesson.description)}</p></header>${renderLanguageDrill(subject, index)}<section class="course-core-content"><div class="course-core-label">${getLanguage() === "en" ? "CORE MATERIAL" : "ASOSIY DARSLIK"}</div>${renderCourseCoreContent(subject, index, lesson)}</section>${subject === "programming" ? renderCodeWorkspace(subject, index) : ""}${renderLessonStudio(subject, index)}${renderHybridLessonGuide(subject, index)}${renderLessonMission(subject, index)}${renderAssignmentWorkspace(subject, index)}${lesson.speak ? `<div class="lesson-actions"><button class="outline-button" id="listenLessonText" type="button">▶ ${t("listenPronunciation")}</button><span class="muted">${t("repeatPhrase")}</span></div>` : ""}<div class="lesson-actions lesson-primary-actions">${subject === "korean" || subject === "japanese" ? "" : `<button class="primary-button" id="startLessonQuiz">${t("startQuiz")}</button>`}${subject === "school" ? `<button class="outline-button" id="markLessonRead">${appData.lessonDone.includes(lessonId) ? t("completedMark") : t("markLessonComplete")}</button>` : ""}<button class="outline-button" id="toggleSavedLesson" type="button" aria-pressed="${(appData.savedLessons || []).includes(lessonId)}">${(appData.savedLessons || []).includes(lessonId) ? `★ ${t("removeSavedLesson")}` : `☆ ${t("saveLesson")}`}</button><button class="outline-button" id="askTeacherAboutLesson" type="button">✦ ${t("askTeacherLesson")}</button></div>${renderStudyTimer(subject, index)}${renderStudyCoach(subject, index)}<div id="lessonQuizArea"></div>`;
  // Promote the selected lesson to the first visible item; do not leave it below the path.
  const lessonContent = document.getElementById("lessonContent");
  if (lessonContent && detail.parentElement === lessonContent) lessonContent.prepend(detail);
  document.getElementById("backToCourse")?.addEventListener("click", () => renderSubject(subject));
  const lessonOrder = getPathLessonOrder(subject);
  const lessonPosition = lessonOrder.indexOf(index);
  document.getElementById("previousCourseLesson")?.addEventListener("click", () => { if (lessonPosition > 0) openLesson(subject, lessonOrder[lessonPosition - 1]); });
  document.getElementById("nextCourseLesson")?.addEventListener("click", () => { if (lessonPosition >= 0 && lessonPosition < lessonOrder.length - 1) openLesson(subject, lessonOrder[lessonPosition + 1]); });
  bindLessonTools(subject, index);
  if (LEARNING_QUIZZES[subject]?.[index]?.length) bindLanguageDrill(subject, index);
  if (subject === "programming") bindCodeWorkspace(subject, index);
  bindLessonStudio(subject, index);
  bindHybridLessonGuide(subject, index);
  bindLessonMission(subject, index);
  bindAssignmentWorkspace(subject, index);
  document.getElementById("startLessonQuiz")?.addEventListener("click", () => renderQuiz(subject, index, false));
  document.getElementById("toggleSavedLesson")?.addEventListener("click", () => toggleSavedLesson(subject, index));
  document.getElementById("askTeacherAboutLesson")?.addEventListener("click", () => window.DAYFLOW_AI_TEACHER?.askAboutLesson());
  document.getElementById("markLessonRead")?.addEventListener("click", () => {
    if (!appData.lessonDone.includes(lessonId)) appData.lessonDone.push(lessonId);
    saveData(); showToast(t("lessonCompleted")); renderSubject(subject); openLesson(subject, index);
  });
}

function renderQuiz(subject, index, revision) {
  const questions = LEARNING_QUIZZES[subject]?.[index] || [];
  const area = document.getElementById("lessonQuizArea") || document.getElementById("lessonDetail");
  if (!area || !questions.length) return;
  area.innerHTML = `<div class="learning-quiz"><h3>${revision ? t("revisionRecommended") : t("quickCheck")}</h3><p class="muted">${t("quizInstruction")}</p><form id="learningQuizForm">${questions.map((question, qi) => `<fieldset class="quiz-question"><legend>${qi + 1}. ${escapeHTML(question.q)}</legend>${question.options.map((option, oi) => `<label class="quiz-option"><input type="radio" name="q${qi}" value="${oi}" required><span>${escapeHTML(option)}</span></label>`).join("")}</fieldset>`).join("")}<button class="primary-button" type="submit">${t("checkAnswers")}</button></form><div id="quizFeedback" aria-live="polite"></div></div>`;
  document.getElementById("learningQuizForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    let correct = 0;
    const feedback = questions.map((question, qi) => {
      const chosen = Number(form.get(`q${qi}`));
      const ok = chosen === question.answer;
      if (ok) correct++;
      return `<p class="quiz-feedback ${ok ? "correct" : "incorrect"}">${ok ? `✓ ${t("quizCorrect")}` : `↻ ${t("quizReview")}`}: ${escapeHTML(question.explain)}</p>`;
    }).join("");
    const score = Math.round(correct / questions.length * 100);
    const lessonId = `${subject}_${index}`;
    const attemptAt = Date.now();
    appData.lessonQuizResults[lessonId] = { score, correct, total: questions.length, at: attemptAt };
    if (!Array.isArray(appData.quizAttempts)) appData.quizAttempts = [];
    appData.quizAttempts.push({ lessonId, score, correct, total: questions.length, at: attemptAt });
    appData.quizAttempts = appData.quizAttempts.slice(-100);
    const intervalDays = getReviewIntervalDays(score);
    appData.reviewSchedule[lessonId] = { dueAt: attemptAt + intervalDays * 86400000, lastScore: score, intervalDays, reviewedAt: attemptAt };
    if (score >= 70 && !appData.lessonDone.includes(lessonId)) appData.lessonDone.push(lessonId);
    saveData();
    document.getElementById("quizFeedback").innerHTML = `<div class="quiz-result"><strong>${score}% — ${score >= 70 ? t("goodWork") : t("reviseTopic")}</strong>${feedback}</div>`;
    const submit = event.currentTarget.querySelector("button[type='submit']");
    submit.disabled = true;
    submit.textContent = t("resultSaved");
    renderProgress();
    if (score < 70) showToast(t("revisionToast"));
    else showToast(t("quizSavedToast"));
  });
}

/* =========================================
   SETTINGS
========================================= */

function loadSettingsIntoForm() {
  document.getElementById("schoolStartTime").value =
    appData.settings.schoolStart || "11:00";

  document.getElementById("cityInput").value =
    appData.settings.city || "Tashkent";

  document.getElementById("countryInput").value =
    appData.settings.country || "Uzbekistan";

  document.getElementById("settingsLanguage").value = getLanguage();
}

function saveSettings() {
  const schoolStart = document.getElementById("schoolStartTime").value;
  const city = document.getElementById("cityInput").value.trim();
  const country = document.getElementById("countryInput").value.trim();
  const language = document.getElementById("settingsLanguage").value;

  if (!city || !country) {
    showToast("Please enter both city and country.");
    return;
  }

  appData.settings.schoolStart = schoolStart || "11:00";
  appData.settings.city = city;
  appData.settings.country = country;
  appData.settings.language = language;

  // Update today's school task if it is still incomplete.
  const schoolTask = appData.tasks.find(task => task.titleKey === "schoolTask");

  if (schoolTask && !schoolTask.done) {
    schoolTask.time = appData.settings.schoolStart;
  }

  saveData();
  loadSettingsIntoForm();
  applyLanguage();
  loadPrayerTimes();
  showToast(t("settingsSaved"));
}

/* =========================================
   DATE, TOAST AND BACKUP
========================================= */

function updateDate() {
  const now = new Date();

  const languageMap = { uz: "uz-UZ", en: "en-US" };

  document.getElementById("topDate").textContent =
    now.toLocaleDateString(languageMap[getLanguage()], {
      weekday: "short",
      month: "short",
      day: "numeric"
    });

  document.getElementById("year").textContent = now.getFullYear();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function exportBackup() {
  const backup = {
    app: "DAYFLOW",
    exportedAt: new Date().toISOString(),
    data: appData
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `dayflow-backup-${getDateKey()}.json`;
  link.click();

  URL.revokeObjectURL(url);
  showToast(t("dataExported"));
}

function resetAllData() {
  if (!confirm(t("resetConfirm"))) return;

  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

/* =========================================
   EVENT LISTENERS
========================================= */

function setupEventListeners() {
  document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => openPage(button.dataset.page));
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => openPage(button.dataset.go));
  });

  document.getElementById("mobileMenu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("languageSelect").addEventListener("change", event => {
    appData.settings.language = event.target.value;
    saveData();
    applyLanguage();
    updateDate();
  });

  document.getElementById("settingsLanguage").addEventListener("change", event => {
    appData.settings.language = event.target.value;
    saveData();
    applyLanguage();
    updateDate();
  });

  document.getElementById("addTaskButton").addEventListener("click", () => {
    document.getElementById("taskModal").classList.add("show");
    document.getElementById("taskNameInput").focus();
  });

  document.getElementById("closeTaskModal").addEventListener("click", closeTaskModal);

  document.getElementById("taskModal").addEventListener("click", event => {
    if (event.target.id === "taskModal") closeTaskModal();
  });

  document.getElementById("taskForm").addEventListener("submit", event => {
    event.preventDefault();

    const title = document.getElementById("taskNameInput").value;
    const time = document.getElementById("taskTimeInput").value;
    const category = document.getElementById("taskCategoryInput").value;

    if (!title.trim()) return;

    addTask(title, time || "12:00", category);
    document.getElementById("taskForm").reset();
    closeTaskModal();
  });

  document.getElementById("refreshPrayerButton").addEventListener("click", loadPrayerTimes);

  document.getElementById("notificationButton").addEventListener("click", enableNotifications);
  document.getElementById("prayerNotificationButton").addEventListener("click", enableNotifications);
  document.getElementById("settingsNotificationButton").addEventListener("click", enableNotifications);

  document.getElementById("saveSettingsButton").addEventListener("click", saveSettings);
  document.getElementById("profileForm").addEventListener("submit", saveStudentProfile);

  document.getElementById("exportButton").addEventListener("click", exportBackup);
  document.getElementById("resetButton").addEventListener("click", resetAllData);

  document.querySelectorAll("[data-subject]").forEach(button => {
    button.addEventListener("click", () => renderSubject(button.dataset.subject));
  });

  const durationSlider = document.getElementById("studyDuration");
  if (durationSlider) {
    durationSlider.value = getLearningDuration();
    updateLearningDuration(durationSlider.value);
    durationSlider.addEventListener("input", event => updateLearningDuration(event.target.value));
  }

  document.getElementById("backToLearningHub").addEventListener("click", showLearningHub);
}

function closeTaskModal() {
  document.getElementById("taskModal").classList.remove("show");
}

/* =========================================
   SERVICE WORKER
========================================= */

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  // Service workers require HTTPS or localhost.
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    return;
  }

  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./sw.js");
      console.info("DAYFLOW service worker registered.");
    } catch (error) {
      console.warn("Service worker registration failed:", error);
    }
  });
}

/* =========================================
   INITIALIZATION
========================================= */

function initDayflow() {
  ensureToday();
  loadSettingsIntoForm();
  setupEventListeners();
  renderResources();
  showLearningHub();
  applyLanguage();
  updateDate();
  renderTasks();
  renderProgress();
  loadPrayerTimes();
  registerServiceWorker();

  // Resume a focused study session if one was running before refresh.
  const runningSession = Object.entries(appData.studySessions || {}).find(([, session]) => session.running && session.endsAt);
  if (runningSession) {
    const [lessonId] = runningSession;
    const [subject, indexText] = lessonId.split("_");
    const index = Number(indexText);
    if (LESSONS[subject]?.[index]) {
      currentSubject = subject;
      renderSubject(subject);
      openLesson(subject, index);
      studyTimerInterval = setInterval(() => refreshStudyTimerDisplay(subject, index), 1000);
    }
  }

  // Check reminders while this page remains open.
  checkReminders();
  setInterval(checkReminders, 15000);

  // Refresh date and daily tasks when the date changes.
  setInterval(() => {
    const today = getDateKey();

    if (appData.date !== today) {
      ensureToday();
      renderTasks();
      renderProgress();
      loadPrayerTimes();
    }

    updateDate();
  }, 30000);
}

initDayflow();
