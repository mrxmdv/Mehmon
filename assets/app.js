const DEFAULT_LANG = "en";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const formatText = (value) => (value == null ? "" : value);

const setLanguage = (lang) => {
  const language = I18N[lang] ? lang : DEFAULT_LANG;
  document.documentElement.setAttribute("lang", language);
  document.body.dataset.lang = language;
  localStorage.setItem("aut-lang", language);

  $$('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (I18N[language][key]) {
      node.textContent = I18N[language][key];
    }
  });

  const searchInputs = $$('input[data-i18n-placeholder]');
  searchInputs.forEach((input) => {
    const key = input.dataset.i18nPlaceholder;
    if (I18N[language][key]) {
      input.placeholder = I18N[language][key];
    }
  });

  renderDynamicSections(language);
};

const renderCard = (title, link, tag, ctaLabel) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card__body">
      <span class="badge">${tag}</span>
      <h3>${formatText(title)}</h3>
      <p class="card__meta">${link}</p>
      <a class="button button--ghost" href="${link}" target="_blank" rel="noopener">${ctaLabel}</a>
    </div>
  `;
  return card;
};

const renderDynamicSections = (lang) => {
  const programsList = $("[data-section='programs']");
  if (programsList) {
    programsList.innerHTML = "";
    SITE_DATA.programs.forEach((program) => {
      programsList.appendChild(renderCard(program.name[lang], program.link, I18N[lang].navBachelor, I18N[lang].viewOfficial));
    });
  }

  const abroadList = $("[data-section='study-abroad']");
  if (abroadList) {
    abroadList.innerHTML = "";
    SITE_DATA.studyAbroad.forEach((program) => {
      abroadList.appendChild(renderCard(program.name[lang], program.link, I18N[lang].navStudyAbroad, I18N[lang].viewOfficial));
    });
  }

  const peopleList = $("[data-section='people']");
  if (peopleList) {
    peopleList.innerHTML = "";
    SITE_DATA.people.forEach((person) => {
      peopleList.appendChild(renderCard(person.name[lang], person.link, I18N[lang].sectionPeople, I18N[lang].viewOfficial));
    });
  }

  const lifeList = $("[data-section='student-life']");
  if (lifeList) {
    lifeList.innerHTML = "";
    SITE_DATA.studentLife.forEach((life) => {
      lifeList.appendChild(renderCard(life.name[lang], life.link, I18N[lang].sectionStudentLife, I18N[lang].viewOfficial));
    });
  }

  const eventsList = $("[data-section='events']");
  if (eventsList) {
    eventsList.innerHTML = "";
    SITE_DATA.events.forEach((event) => {
      eventsList.appendChild(renderCard(event.name[lang], event.link, I18N[lang].sectionEvents, I18N[lang].viewOfficial));
    });
  }

  const newsLink = $("[data-section='news-link']");
  if (newsLink) {
    newsLink.href = SITE_DATA.news.link;
  }

  const partnerLink = $("[data-section='partners-link']");
  if (partnerLink) {
    partnerLink.href = SITE_DATA.partners.link;
  }

  const regulatoryLink = $("[data-section='regulatory-link']");
  if (regulatoryLink) {
    regulatoryLink.href = SITE_DATA.regulatory.link;
  }

  const campusesLink = $("[data-section='campuses-link']");
  if (campusesLink) {
    campusesLink.href = SITE_DATA.campuses.link;
  }

  const accreditationLink = $("[data-section='accreditation-link']");
  if (accreditationLink) {
    accreditationLink.href = SITE_DATA.accreditation.link;
  }

  const alumniLink = $("[data-section='alumni-link']");
  if (alumniLink) {
    alumniLink.href = SITE_DATA.alumni.link;
  }

  const contactLink = $("[data-section='contact-link']");
  if (contactLink) {
    contactLink.href = SITE_DATA.contact.link;
  }

  const vacanciesLink = $("[data-section='vacancies-link']");
  if (vacanciesLink) {
    vacanciesLink.href = SITE_DATA.vacancies.link;
  }

  const visaLink = $("[data-section='visa-link']");
  if (visaLink) {
    visaLink.href = SITE_DATA.visa.link;
  }

  const flipbookLink = $("[data-section='flipbook-link']");
  if (flipbookLink) {
    flipbookLink.href = SITE_DATA.flipbook.link;
  }
};

const setupSearch = () => {
  const input = $("[data-search-input]");
  const list = $("[data-section='programs']");
  if (!input || !list) return;
  input.addEventListener("input", () => {
    const query = input.value.toLowerCase();
    list.querySelectorAll(".card").forEach((card) => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      card.style.display = title.includes(query) ? "block" : "none";
    });
  });
};

const setupLanguageSwitcher = () => {
  const langSelect = $("[data-lang-select]");
  if (!langSelect) return;
  const saved = localStorage.getItem("aut-lang") || DEFAULT_LANG;
  langSelect.value = saved;
  langSelect.addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });
};

const init = () => {
  setupLanguageSwitcher();
  const saved = localStorage.getItem("aut-lang") || DEFAULT_LANG;
  setLanguage(saved);
  setupSearch();
};

document.addEventListener("DOMContentLoaded", init);
