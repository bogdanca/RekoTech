"use strict";
const translations = {
  "en": {
    "skip": "Skip to content",
    "nav_projects": "Projects",
    "nav_experience": "Experience",
    "nav_contact": "Contact",
    "intro": "Technical support · ServiceNow",
    "name": "Hi, I’m Bogdan Cameniță.",
    "lead": "I troubleshoot SaaS production issues and build workflows in ServiceNow.",
    "detail": "I have nine years in IT, from L2 service desk to enterprise application support. I’ve worked with Aurachain, Oracle Fusion and ServiceNow.",
    "work_link": "View my work",
    "work_label": "Professional work",
    "aur_title": "Production support at Aurachain",
    "aur_text": "I supported applications built on Aurachain. When a workflow didn’t behave as expected, my job was to trace the issue through process data, rules and integrations, then work on the fix.",
    "aur_caption": "How I approached workflow incidents",
    "aur_step1": "Reproduce the issue",
    "aur_step2": "Check data, rules and integrations",
    "aur_step3": "Verify the fix",
    "personal_label": "Personal project · Arduino",
    "pet_title": "Petrică, a plant that waters itself",
    "pet_text": "I built an Arduino controller that reads soil moisture and runs a pump when the plant needs water. I added a display and a low-water warning so I could see when the reservoir needed refilling.",
    "pet_link": "Project documentation on GitHub ↗",
    "pet_caption": "Petrică · system diagram",
    "pet_sensor": "Moisture sensor",
    "pet_pump": "Water pump",
    "aur_dates": "Jan 2025 – Feb 2026",
    "aur_role": "Senior Technical Engineer · Aurachain Solutions",
    "aur_role_desc": "Production incidents and application changes on Aurachain’s low-code platform.",
    "exp2_period": "Feb 2024 – May 2024",
    "oracle_role": "Senior Technical Engineer · Oracle Romania",
    "oracle_desc": "Technical support for Oracle Fusion B2B Service in EMEA, including application behavior and performance issues.",
    "exp3_period": "Jul 2021 – Aug 2023",
    "infosys_role": "ServiceNow Developer · Infosys",
    "infosys_desc": "ServiceNow workflows, catalog items and business rules.",
    "exp4_period": "Nov 2020 – Apr 2021",
    "stef_admin": "ServiceNow Administrator · Stefanini",
    "stef_admin_desc": "Instance administration and support for incident, problem and change management.",
    "exp5_period": "Dec 2018 – Nov 2020",
    "stef_desk": "L1/L2 Service Desk Engineer · Stefanini",
    "stef_desk_desc": "End-user troubleshooting, ticket documentation and escalation.",
    "exp6_period": "Sep 2016 – Mar 2018",
    "cgs_role": "Order Support Escalations · CGS Romania",
    "cgs_desc": "Order, billing and delivery escalations.",
    "skills_title_new": "Tools I use",
    "skills_line": "ServiceNow · Oracle Fusion · Aurachain · REST APIs · SQL · JavaScript",
    "contact_intro_new": "Hiring for technical support or ServiceNow, or have a project in mind? Tell me what you need.",
    "email_short": "Email",
    "phone_short": "Phone",
    "contact_name_label": "Name",
    "contact_name_placeholder": "Your name",
    "contact_email_label": "Email",
    "contact_email_placeholder": "you@example.com",
    "contact_company_label": "Company (optional)",
    "contact_company_placeholder": "Your company",
    "contact_topic_label": "What do you need?",
    "contact_topic_opt1": "Presentation website",
    "contact_topic_opt2": "Full-stack project",
    "contact_topic_opt3": "ServiceNow / ITSM",
    "contact_topic_opt4": "Data & Excel / reporting",
    "contact_topic_opt5": "IT infrastructure & setup",
    "contact_topic_opt6": "Other / not sure yet",
    "contact_message_label": "Project details",
    "contact_message_placeholder": "Short description, goals, timelines...",
    "contact_submit": "Send request",
    "back": "Back to top ↑",
    "contact_status_sending": "Sending…",
    "contact_status_success": "Thanks! I’ll reply soon.",
    "contact_status_error": "Something went wrong. Please retry.",
    "contact_status_rate_limited": "Please wait 10 minutes before sending another request.",
    "preview_status": "This is a preview. No message was sent."
  },
  "ro": {
    "skip": "Sari la conținut",
    "nav_projects": "Proiecte",
    "nav_experience": "Experiență",
    "nav_contact": "Contact",
    "intro": "Suport tehnic · ServiceNow",
    "name": "Salut, sunt Bogdan Cameniță.",
    "lead": "Rezolv incidente de producție în aplicații SaaS și configurez fluxuri în ServiceNow.",
    "detail": "Am nouă ani de experiență în IT, de la service desk L2 la suport pentru aplicații enterprise. Am lucrat cu Aurachain, Oracle Fusion și ServiceNow.",
    "work_link": "Vezi proiectele",
    "work_label": "Experiență profesională",
    "aur_title": "Suport de producție la Aurachain",
    "aur_text": "Am oferit suport pentru aplicațiile construite pe Aurachain. Când un flux nu funcționa cum trebuia, urmăream datele procesului, regulile și integrările ca să găsesc cauza și să lucrez la remediere.",
    "aur_caption": "Cum investigam incidentele într-un flux",
    "aur_step1": "Reproduc problema",
    "aur_step2": "Verific datele, regulile și integrările",
    "aur_step3": "Verific remedierea",
    "personal_label": "Proiect personal · Arduino",
    "pet_title": "Petrică, ghiveciul care se udă singur",
    "pet_text": "Am construit un controler Arduino care măsoară umiditatea solului și pornește pompa când planta are nevoie de apă. Am adăugat un afișaj și o avertizare pentru când trebuie umplut rezervorul.",
    "pet_link": "Documentația proiectului pe GitHub ↗",
    "pet_caption": "Petrică · schema sistemului",
    "pet_sensor": "Senzor de umiditate",
    "pet_pump": "Pompă de apă",
    "aur_dates": "ian. 2025 – feb. 2026",
    "aur_role": "Senior Technical Engineer · Aurachain Solutions",
    "aur_role_desc": "Incidente de producție și modificări de aplicații pe platforma low-code Aurachain.",
    "exp2_period": "Feb 2024 – Mai 2024",
    "oracle_role": "Senior Technical Engineer · Oracle România",
    "oracle_desc": "Suport tehnic pentru Oracle Fusion B2B Service în EMEA, inclusiv probleme de funcționare și performanță.",
    "exp3_period": "Iul 2021 – Aug 2023",
    "infosys_role": "ServiceNow Developer · Infosys",
    "infosys_desc": "Fluxuri ServiceNow, elemente de catalog și reguli de business.",
    "exp4_period": "Nov 2020 – Apr 2021",
    "stef_admin": "Administrator ServiceNow · Stefanini",
    "stef_admin_desc": "Administrarea instanței și suport pentru procesele de incidente, probleme și schimbări.",
    "exp5_period": "Dec 2018 – Nov 2020",
    "stef_desk": "Inginer Service Desk L1/L2 · Stefanini",
    "stef_desk_desc": "Depanare pentru utilizatori, documentarea tichetelor și escaladări.",
    "exp6_period": "Sep 2016 – Mar 2018",
    "cgs_role": "Escaladări Order Support · CGS România",
    "cgs_desc": "Escaladări legate de comenzi, facturare și livrare.",
    "skills_title_new": "Cu ce lucrez",
    "skills_line": "ServiceNow · Oracle Fusion · Aurachain · API-uri REST · SQL · JavaScript",
    "contact_intro_new": "Cauți pe cineva pentru suport tehnic sau ServiceNow? Ai un proiect în minte? Spune-mi de ce ai nevoie.",
    "email_short": "E-mail",
    "phone_short": "Telefon",
    "contact_name_label": "Nume",
    "contact_name_placeholder": "Numele tău",
    "contact_email_label": "Email",
    "contact_email_placeholder": "tu@exemplu.com",
    "contact_company_label": "Companie (opțional)",
    "contact_company_placeholder": "Compania ta",
    "contact_topic_label": "De ce ai nevoie?",
    "contact_topic_opt1": "Site de prezentare",
    "contact_topic_opt2": "Proiect full-stack",
    "contact_topic_opt3": "ServiceNow / ITSM",
    "contact_topic_opt4": "Date & Excel / raportare",
    "contact_topic_opt5": "Infrastructură & setup IT",
    "contact_topic_opt6": "Altceva / nu sunt sigur",
    "contact_message_label": "Detalii proiect",
    "contact_message_placeholder": "Descriere scurtă, obiective, termene...",
    "contact_submit": "Trimite cererea",
    "back": "Înapoi sus ↑",
    "contact_status_sending": "Trimit…",
    "contact_status_success": "Mulțumesc! Revin în curând.",
    "contact_status_error": "A apărut o problemă. Încearcă din nou.",
    "contact_status_rate_limited": "Te rog să aștepți 10 minute înainte de a trimite o nouă cerere.",
    "preview_status": "Acesta este un preview. Nu s-a trimis niciun mesaj."
  },
  "ru": {
    "skip": "Перейти к содержанию",
    "nav_projects": "Проекты",
    "nav_experience": "Опыт",
    "nav_contact": "Контакты",
    "intro": "Техническая поддержка · ServiceNow",
    "name": "Привет, я Богдан Каменицэ.",
    "lead": "Устраняю сбои в SaaS-приложениях и настраиваю рабочие процессы в ServiceNow.",
    "detail": "У меня девять лет опыта в IT: от поддержки L2 до сопровождения корпоративных приложений. Работал с Aurachain, Oracle Fusion и ServiceNow.",
    "work_link": "Посмотреть проекты",
    "work_label": "Рабочий проект",
    "aur_title": "Поддержка приложений в Aurachain",
    "aur_text": "Я сопровождал приложения на Aurachain. Когда в рабочем процессе возникал сбой, я проверял данные, правила и интеграции, чтобы найти причину и помочь устранить проблему.",
    "aur_caption": "Как я разбирался со сбоями",
    "aur_step1": "Воспроизвести проблему",
    "aur_step2": "Проверить данные, правила и интеграции",
    "aur_step3": "Проверить исправление",
    "personal_label": "Личный проект · Arduino",
    "pet_title": "Petrică: растение с автополивом",
    "pet_text": "Я собрал контроллер на Arduino, который измеряет влажность почвы и включает насос, когда растению нужна вода. Экран и предупреждение показывают, когда нужно долить воду.",
    "pet_link": "Документация проекта на GitHub ↗",
    "pet_caption": "Petrică · схема системы",
    "pet_sensor": "Датчик влажности",
    "pet_pump": "Водяной насос",
    "aur_dates": "янв. 2025 – февр. 2026",
    "aur_role": "Старший технический инженер · Aurachain Solutions",
    "aur_role_desc": "Разбор сбоев и изменения в приложениях на low-code платформе Aurachain.",
    "exp2_period": "Фев 2024 – Май 2024",
    "oracle_role": "Старший технический инженер · Oracle Romania",
    "oracle_desc": "Поддержка Oracle Fusion B2B Service в регионе EMEA, в том числе разбор сбоев и проблем производительности.",
    "exp3_period": "Июл 2021 – Авг 2023",
    "infosys_role": "Разработчик ServiceNow · Infosys",
    "infosys_desc": "Рабочие процессы, позиции каталога и бизнес-правила ServiceNow.",
    "exp4_period": "Ноя 2020 – Апр 2021",
    "stef_admin": "Администратор ServiceNow · Stefanini",
    "stef_admin_desc": "Администрирование системы и поддержка процессов управления инцидентами, проблемами и изменениями.",
    "exp5_period": "Дек 2018 – Ноя 2020",
    "stef_desk": "Инженер Service Desk L1/L2 · Stefanini",
    "stef_desk_desc": "Поддержка пользователей, документирование и эскалация заявок.",
    "exp6_period": "Сен 2016 – Мар 2018",
    "cgs_role": "Эскалации в поддержке заказов · CGS Romania",
    "cgs_desc": "Эскалации по заказам, оплате и доставке.",
    "skills_title_new": "Инструменты",
    "skills_line": "ServiceNow · Oracle Fusion · Aurachain · REST API · SQL · JavaScript",
    "contact_intro_new": "Ищете специалиста по технической поддержке или ServiceNow? Есть проект? Расскажите, что вам нужно.",
    "email_short": "Почта",
    "phone_short": "Телефон",
    "contact_name_label": "Имя",
    "contact_name_placeholder": "Ваше имя",
    "contact_email_label": "Email",
    "contact_email_placeholder": "you@example.com",
    "contact_company_label": "Компания (опционально)",
    "contact_company_placeholder": "Ваша компания",
    "contact_topic_label": "Что вам нужно?",
    "contact_topic_opt1": "Сайт-визитка",
    "contact_topic_opt2": "Full-stack проект",
    "contact_topic_opt3": "ServiceNow / ITSM",
    "contact_topic_opt4": "Данные и Excel / отчетность",
    "contact_topic_opt5": "IT-инфраструктура и настройка",
    "contact_topic_opt6": "Другое / не уверен",
    "contact_message_label": "Детали проекта",
    "contact_message_placeholder": "Краткое описание, цели, сроки...",
    "contact_submit": "Отправить запрос",
    "back": "Наверх ↑",
    "contact_status_sending": "Отправка…",
    "contact_status_success": "Спасибо! Я скоро отвечу.",
    "contact_status_error": "Что-то пошло не так. Пожалуйста, попробуйте снова.",
    "contact_status_rate_limited": "Пожалуйста, подождите 10 минут перед отправкой нового запроса.",
    "preview_status": "Это предварительный просмотр. Сообщение не отправлено."
  }
};
const byId = (id) => document.getElementById(id);
const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const buttons = [...document.querySelectorAll("[data-lang]")];
const languageKey = "reko-lang";
let activeLanguage = "en";
let statusKey = "";
function setStatus(key) {
  statusKey = key;
  byId("contactStatus").textContent = key ? translations[activeLanguage][key] || "" : "";
}
function applyLanguage(lang) {
  if (!Object.hasOwn(translations, lang)) return;
  activeLanguage = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(node => {
    node.textContent = dict[node.dataset.i18n] || node.textContent;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(node => {
    node.placeholder = dict[node.dataset.i18nPlaceholder] || node.placeholder;
  });
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === lang)));
  setStatus(statusKey);
  save(languageKey, lang);
}
const saved = read(languageKey);
const preferred = (navigator.languages || [navigator.language])
  .map(code => (code || "").split("-")[0].toLowerCase())
  .find(code => Object.hasOwn(translations, code));
applyLanguage(Object.hasOwn(translations, saved) ? saved : preferred || "ro");
buttons.forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));
byId("year").textContent = String(new Date().getFullYear());
document.querySelectorAll("[data-email], [data-phone]").forEach(link => {
  const {email, phone} = link.dataset;
  link.href = (email ? "mailto:" : "tel:") + atob(email || phone).replace(email ? /[\r\n]/g : /[^+0-9]/g, "");
});
const form = byId("contactForm");
const button = form.querySelector('button[type="submit"]');
const submitKey = "contact-last-submit";
form.addEventListener("submit", async event => {
  event.preventDefault();
  if (document.documentElement.dataset.preview === "true" || location.protocol === "file:") {
    setStatus("preview_status"); return;
  }
  const last = Number(read(submitKey));
  if (last > 0 && Date.now() - last < 600000) {
    setStatus("contact_status_rate_limited"); return;
  }
  if (button.disabled) return;
  button.disabled = true;
  setStatus("contact_status_sending");
  try {
    const data = new FormData(form);
    if (!data.has("form-name")) data.set("form-name", form.name || "contact");
    const result = await fetch(form.getAttribute("action") || location.pathname || "/", {
      method: "POST",
      body: new URLSearchParams(data),
      headers: {"Content-Type": "application/x-www-form-urlencoded"},
    });
    if (!result.ok) throw new Error("Form submission failed");
    form.reset();
    save(submitKey, String(Date.now()));
    setStatus("contact_status_success");
    try { window.gtag_report_conversion?.(); } catch {}
  } catch {
    setStatus("contact_status_error");
  } finally { button.disabled = false; }
});
