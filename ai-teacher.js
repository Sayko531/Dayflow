/* DAYFLOW AI Teacher frontend. API secrets belong only in the Worker environment. */
(() => {
  "use strict";

  const SUBJECTS = {
    korean: {
      name: "Korean AI Teacher", short: "Korean Teacher",
      description: { uz: "Faqat koreys tili: Hangul, lug‘at, grammatika va amaliy mashqlar.", en: "Korean only: Hangul, vocabulary, grammar and practical exercises." },
      welcome: { uz: "Salom! Korean Academy darslari bo‘yicha savollaringni ber. Birgalikda o‘rganamiz!", en: "Welcome! Ask me about Korean Academy lessons. Let's learn together!" },
      topic: { uz: "Bu Teacher faqat koreys tili mavzulariga javob beradi.", en: "This teacher answers Korean-language learning questions only." }
    },
    japanese: {
      name: "Japanese AI Teacher", short: "Japanese Teacher",
      description: { uz: "Faqat yapon tili: Hiragana, Katakana, Kanji asoslari va grammatika.", en: "Japanese only: Hiragana, Katakana, basic Kanji and grammar." },
      welcome: { uz: "Salom! Japanese Academy bo‘yicha savollaringni ber. はじめましょう!", en: "Welcome! Ask me about Japanese Academy. はじめましょう!" },
      topic: { uz: "Bu Teacher faqat yapon tili mavzulariga javob beradi.", en: "This teacher answers Japanese-language learning questions only." }
    },
    programming: {
      name: "Programming AI Tutor", short: "Programming Tutor",
      description: { uz: "Faqat dasturlash: HTML, CSS, JavaScript, algoritmlar va debugging.", en: "Programming only: HTML, CSS, JavaScript, algorithms and debugging." },
      welcome: { uz: "Salom! Kod, xatolar yoki dasturlash mavzulari haqida so‘ra.", en: "Welcome! Ask about code, errors or programming concepts." },
      topic: { uz: "Bu Tutor faqat dasturlash va kod yozish mavzulariga javob beradi.", en: "This tutor answers programming and coding questions only." }
    },
    school: {
      name: "School AI Tutor", short: "School Tutor",
      description: { uz: "Matematika, fizika, Academic English, Computer Science va Game Development.", en: "Mathematics, Physics, Academic English, Computer Science and Game Development." },
      welcome: { uz: "Salom! Dongseo University tayyorgarligi va maktab fanlari bo‘yicha savol ber.", en: "Welcome! Ask about school subjects and Dongseo University preparation." },
      topic: { uz: "Bu Tutor faqat belgilangan maktab fanlari va Game Development mavzulariga javob beradi.", en: "This tutor answers only the listed school subjects and Game Development topics." }
    }
  };

  const messagesBySubject = Object.create(null);
  let activeSubject = null;
  let busy = false;
  const $ = id => document.getElementById(id);
  const lang = () => document.documentElement.lang === "en" ? "en" : "uz";
  const text = (uz, en) => lang() === "en" ? en : uz;

  function appendMessage(role, content, pending = false) {
    const row = document.createElement("div");
    row.className = `ai-message ${role === "user" ? "ai-message-user" : "ai-message-assistant"}${pending ? " ai-message-pending" : ""}`;
    const label = document.createElement("span");
    label.className = "ai-message-label";
    label.textContent = role === "user" ? text("SEN", "YOU") : "DAYFLOW TEACHER";
    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    row.append(label, paragraph);
    $("aiChatMessages").appendChild(row);
    $("aiChatMessages").scrollTop = $("aiChatMessages").scrollHeight;
    return row;
  }

  function setStatus(message = "", state = "") {
    const el = $("aiTeacherStatus");
    el.textContent = message;
    if (state) el.dataset.state = state;
    else delete el.dataset.state;
  }

  function renderTeacher(subject) {
    if (!SUBJECTS[subject]) return;
    activeSubject = subject;
    const meta = SUBJECTS[subject];
    $("aiTeacherTitle").textContent = meta.name;
    $("aiTeacherEyebrow").textContent = "PERSONAL AI TUTOR";
    $("aiTeacherDescription").textContent = meta.description[lang()];
    $("aiTopicNote").textContent = meta.topic[lang()];
    $("aiNewChatLabel").textContent = text("Yangi suhbat", "New chat");
    $("aiSendLabel").textContent = text("Yuborish", "Send");
    $("aiChatInput").placeholder = text("Shu dars yoki mavzu haqida savol ber...", "Ask about this lesson or subject...");
    $("aiPrivacyNote").textContent = text(
      "Xabarlar xavfsiz tarzda AI xizmatlari orasida yo‘naltirilishi mumkin. Parol yoki shaxsiy ma’lumot yuborma.",
      "Messages may be securely routed between AI providers. Do not enter passwords or personal information."
    );
    const saved = messagesBySubject[subject] || [];
    const box = $("aiChatMessages");
    box.replaceChildren();
    if (!saved.length) appendMessage("assistant", meta.welcome[lang()]);
    else saved.forEach(item => appendMessage(item.role, item.content));
    setStatus("");
  }

  function getLessonContext() {
    const detail = $("lessonDetail");
    const heading = detail?.querySelector("h3");
    if (!heading) return { title: "", context: "" };
    return {
      title: heading.textContent.trim().slice(0, 160),
      context: (detail.innerText || "").replace(/\s+/g, " ").slice(0, 1100)
    };
  }

  function saveMessage(role, content) {
    if (!messagesBySubject[activeSubject]) messagesBySubject[activeSubject] = [];
    messagesBySubject[activeSubject].push({ role, content });
    if (messagesBySubject[activeSubject].length > 10) messagesBySubject[activeSubject] = messagesBySubject[activeSubject].slice(-10);
  }

  async function submitQuestion(event) {
    event.preventDefault();
    if (busy || !activeSubject) return;
    const input = $("aiChatInput");
    const question = input.value.trim();
    if (!question) return;
    if (question.length > 1200) {
      setStatus(text("Savol 1200 belgidan oshmasligi kerak.", "Keep your question under 1,200 characters."), "error");
      return;
    }

    const endpoint = window.DAYFLOW_AI_CONFIG?.endpoint?.trim();
    if (!endpoint) {
      setStatus(text(
        "AI Teacher interfeysi tayyor, ammo server hali ulanmagan. ai-config.js fayliga Worker manzili kiritilishi kerak.",
        "The AI Teacher interface is ready, but its server is not connected yet. Add your deployed Worker URL in ai-config.js."
      ), "error");
      return;
    }

    const priorConversation = (messagesBySubject[activeSubject] || []).slice(-8);
    saveMessage("user", question);
    appendMessage("user", question);
    input.value = "";
    busy = true;
    $("aiSendButton").disabled = true;
    setStatus(text("Teacher javob tayyorlamoqda…", "Teacher is preparing an answer…"));
    const pending = appendMessage("assistant", text("Bir oz kut…", "One moment…"), true);

    try {
      const lesson = getLessonContext();
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: activeSubject,
          language: lang(),
          lesson,
          messages: [...priorConversation, { role: "user", content: question }]
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || `HTTP ${response.status}`);
      const answer = String(payload.answer || "").trim();
      if (!answer) throw new Error("Empty AI response");
      pending.remove();
      saveMessage("assistant", answer);
      appendMessage("assistant", answer);
      setStatus(text("Javob tayyor.", "Answer ready."), "success");
    } catch (error) {
      pending.remove();
      const friendly = error.message === "Failed to fetch"
        ? text("Serverga ulanib bo‘lmadi. Internet va Worker manzilini tekshir.", "Could not reach the AI server. Check your connection and Worker URL.")
        : error.message;
      setStatus(friendly || text("AI hozircha javob bera olmadi. Keyinroq urinib ko‘r.", "The AI could not respond right now. Please try again later."), "error");
    } finally {
      busy = false;
      $("aiSendButton").disabled = false;
      input.focus();
    }
  }

  function resetChat() {
    if (!activeSubject || busy) return;
    messagesBySubject[activeSubject] = [];
    renderTeacher(activeSubject);
  }

  window.DAYFLOW_AI_TEACHER = {
    setSubject(subject) { renderTeacher(subject); },
    focus() {
      const panel = $("aiTeacherPanel");
      panel?.scrollIntoView({ behavior: "smooth", block: "center" });
      $("aiChatInput")?.focus({ preventScroll: true });
    },
    askAboutLesson() {
      const lesson = getLessonContext();
      const input = $("aiChatInput");
      if (!input || !activeSubject) return;
      input.value = lesson.title
        ? text(`“${lesson.title}” darsini menga sodda qilib tushuntir. Bitta qo‘shimcha misol ham ber.`, `Explain the lesson “${lesson.title}” in simple steps and give me one extra example.`)
        : text("Hozirgi mavzuni sodda qilib tushuntir.", "Explain the current topic in simple steps.");
      window.DAYFLOW_AI_TEACHER.focus();
    },
    reviewMission() {
      const lesson = getLessonContext();
      const answer = $("missionAnswer")?.value?.trim().slice(0, 420) || "";
      const input = $("aiChatInput");
      if (!input || !activeSubject) return;
      if (!answer) {
        setStatus(text("Avval missiyaga javob yoz.", "Write your mission answer first."), "error");
        $("missionAnswer")?.focus();
        return;
      }
      const subjectName = { korean: "Korean", japanese: "Japanese", programming: "programming", school: "Game Development and school studies" }[activeSubject];
      input.value = text(
        `${subjectName} bo‘yicha “${lesson.title}” darsidagi javobimni tekshirib, bitta kuchli tomonimni va bitta yaxshilash kerak bo‘lgan joyini tushuntir. Javobim: ${answer}`,
        `Review my ${subjectName} answer for “${lesson.title}”. Explain one strength and one improvement. My answer: ${answer}`
      ).slice(0, 1100);
      window.DAYFLOW_AI_TEACHER.focus();
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    $("aiChatForm")?.addEventListener("submit", submitQuestion);
    $("aiNewChatButton")?.addEventListener("click", resetChat);
    document.querySelectorAll("[data-subject]").forEach(button => {
      button.addEventListener("click", () => renderTeacher(button.dataset.subject));
    });
    document.querySelectorAll("[data-page='learning'], [data-go='learning']").forEach(button => {
      button.addEventListener("click", () => { if (!activeSubject) setStatus(""); });
    });
    const languageObserver = new MutationObserver(() => {
      if (activeSubject && $("academyView") && !$("academyView").hidden) renderTeacher(activeSubject);
    });
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
