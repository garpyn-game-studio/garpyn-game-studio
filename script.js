/* GARPYN GAME STUDIO — site interactions and translations */
(() => {
  "use strict";

  const translations = {
    en: {
      navAbout:"About", navFocus:"What we do", navProjects:"Projects", navJoin:"Join us", navCta:"Work with us",
      eyebrow:"INDEPENDENT GAME DEVELOPMENT", heroTitle:"WE BUILD<br><em>WORLDS.</em>",
      heroLead:"A small independent studio with big ideas. We turn imagination into playable experiences — one system, one prototype, one world at a time.",
      heroButton:"Become part of the team", heroExplore:"Explore the studio", heroFoot:"IDEAS. SYSTEMS. WORLDS.",
      footerLine:"Independent by design. Built together.",
      aboutKicker:"WHO WE ARE", aboutTitle:"NOT JUST<br>PLAYING.<br><em>CREATING.</em>",
      aboutLead:"GARPYN GAME STUDIO is an independent game development initiative built around curiosity, experimentation, and the belief that great games begin with great people.",
      aboutBody:"We are building our foundation: exploring concepts, prototyping mechanics, learning through practice, and bringing together people who want to make something meaningful. Our goal is to grow into a creative studio capable of developing original games and reusable game technology.",
      aboutLink:"Get to know the team", statOne:"INDEPENDENT MINDSET", statTwo:"ROOM TO EXPERIMENT", statThree:"TEAM WE ARE BUILDING",
      focusKicker:"OUR CRAFT", focusTitle:"FROM FIRST IDEA<br>TO <em>FINAL BUILD.</em>", focusIntro:"We care about the details behind every memorable experience.",
      focusOne:"Game design", focusOneText:"Concepts, player experience, progression, balance, and the rules that make a world feel alive.",
      focusTwo:"Gameplay systems", focusTwoText:"Mechanics, tools, prototypes, and reliable systems that turn ideas into something playable.",
      focusThree:"World building", focusThreeText:"Levels, environments, visual direction, atmosphere, and spaces worth exploring.",
      focusFour:"Creative collaboration", focusFourText:"A team culture where different skills, perspectives, and ideas make projects stronger.",
      projectKicker:"THE WORK", projectStatus:"EARLY STAGE / IN DEVELOPMENT", projectTitle:"THE NEXT<br>WORLD IS<br><em>LOADING.</em>",
      projectText:"We are currently shaping our first development initiatives and testing ideas that could become something bigger. There is more to come — and we want the right people to build it with us.",
      projectButton:"Follow our development",
      projectLogKicker:"DEVELOPMENT LOG", projectLogTitle:"MORE TO<br><em>COME.</em>", projectLogText:"We will publish project details, screenshots, prototypes and development updates here as they become ready to share.", projectVisualCaption:"PROTOTYPE SPACE<br>NO LIMITS, JUST ITERATION",
      homeCardAbout:"Discover our story, vision, and the principles behind the studio.", homeCardFocus:"Explore our creative and technical development directions.", homeCardProjects:"Follow prototypes, experiments, and future releases.", homeCardJoin:"Meet the roles we are looking to bring into the team.",
      aboutBandTitle:"BUILT ON<br><em>CURIOSITY.</em>", aboutBandLink:"Meet the team",
      focusIndexOne:"01 / DESIGN", focusIndexTwo:"02 / CODE", focusIndexThree:"03 / WORLDS", focusIndexFour:"04 / PEOPLE",
      roleOneMeta:"UNITY / UNREAL / TOOLS", roleTwoMeta:"MECHANICS / SYSTEMS", roleThreeMeta:"ART / ANIMATION", roleFourMeta:"WORLDS / ENVIRONMENTS", roleFiveMeta:"AUDIO / ATMOSPHERE", roleSixMeta:"IDEAS / COLLABORATION",
      contactText:"Have a project idea, want to join the team, or simply want to connect? Reach out through our public channels.", contactStart:"Email the studio", contactGithub:"GitHub organization", contactEmailLabel:"Studio email:",
      joinKicker:"OPEN CALL", joinTitle:"GOOD GAMES<br>NEED <em>GOOD PEOPLE.</em>", joinIntro:"We are building our crew. If you love making games, there may be a place for you here.",
      roleOne:"Programmers", roleTwo:"Game designers", roleThree:"3D & 2D artists", roleFour:"Level designers", roleFive:"Sound designers", roleSix:"Creative minds",
      joinNote:"Experience helps. Curiosity matters more. Beginners with commitment are welcome.", joinButton:"Apply by email", joinTermsKicker:"HOW WE COLLABORATE", joinTermsTitle:"BUILD TOGETHER.<br><em>SHARE THE SUCCESS.</em>", joinTermsText:"At this early stage, GARPYN does not offer a fixed salary. Team members receive a share only from the profit of the specific project they work on — not from the studio’s overall profit or other projects. Each project’s terms, contribution, responsibilities and profit distribution are discussed individually and documented before work begins.", joinTermsNote:"Profit is not guaranteed: it depends on the project's commercial results. We aim to agree on clear and fair terms before anyone commits their time.", joinEmailLabel:"Applications and questions:",
      established:"EST. 2026", heroArtTop:"FIG. 001 <span>—</span> THE UNKNOWN", heroArtBottom:"CREATION IN PROGRESS", heroSide:"GARPYN / INDEPENDENT BY DESIGN", homeExplore:"EXPLORE GARPYN", homeIndexOne:"01 / STUDIO", homeIndexTwo:"02 / CRAFT", homeIndexThree:"03 / WORK", homeIndexFour:"04 / PEOPLE", aboutBandKicker:"GARPYN GAME STUDIO", projectStamp:"G / 001", languageLabel:"Language", menuOpen:"Open menu", menuClose:"Close menu",
      contactKicker:"HAVE AN IDEA?", contactTitle:"LET'S MAKE<br><em>IT REAL.</em>"
    },
    ru: {
      navAbout:"О студии", navFocus:"Чем занимаемся", navProjects:"Проекты", navJoin:"К команде", navCta:"Сотрудничать",
      eyebrow:"НЕЗАВИСИМАЯ РАЗРАБОТКА ИГР", heroTitle:"МЫ СОЗДАЁМ<br><em>МИРЫ.</em>",
      heroLead:"Небольшая независимая студия с большими идеями. Мы превращаем воображение в игровой опыт — система за системой, прототип за прототипом, мир за миром.",
      heroButton:"Стать частью команды", heroExplore:"Познакомиться со студией", heroFoot:"ИДЕИ. СИСТЕМЫ. МИРЫ.",
      footerLine:"Независимые по духу. Создаём вместе.",
      aboutKicker:"КТО МЫ", aboutTitle:"НЕ ПРОСТО<br>ИГРАЕМ.<br><em>СОЗДАЁМ.</em>",
      aboutLead:"GARPYN GAME STUDIO — независимая инициатива по разработке игр, основанная на любознательности, экспериментах и убеждении, что великие игры начинаются с великих людей.",
      aboutBody:"Мы закладываем фундамент студии: исследуем идеи, создаём прототипы механик, учимся на практике и объединяем людей, которые хотят делать что-то значимое. Наша цель — вырасти в творческую студию, способную создавать оригинальные игры и переиспользуемые игровые технологии.",
      aboutLink:"Познакомиться с командой", statOne:"НЕЗАВИСИМОЕ МЫШЛЕНИЕ", statTwo:"ПРОСТРАНСТВО ДЛЯ ЭКСПЕРИМЕНТОВ", statThree:"КОМАНДА, КОТОРУЮ МЫ СОЗДАЁМ",
      focusKicker:"НАШЕ МАСТЕРСТВО", focusTitle:"ОТ ПЕРВОЙ ИДЕИ<br>ДО <em>ГОТОВОЙ ИГРЫ.</em>", focusIntro:"Для нас важны детали, из которых складывается незабываемый игровой опыт.",
      focusOne:"Геймдизайн", focusOneText:"Концепции, игровой опыт, развитие персонажа, баланс и правила, благодаря которым мир оживает.",
      focusTwo:"Игровые системы", focusTwoText:"Механики, инструменты, прототипы и надёжные системы, превращающие идеи в игровой продукт.",
      focusThree:"Создание миров", focusThreeText:"Уровни, окружение, визуальный стиль, атмосфера и пространства, которые хочется исследовать.",
      focusFour:"Творческое сотрудничество", focusFourText:"Культура команды, в которой разные навыки, взгляды и идеи делают проекты сильнее.",
      projectKicker:"НАШИ РАБОТЫ", projectStatus:"РАННЯЯ СТАДИЯ / В РАЗРАБОТКЕ", projectTitle:"НОВЫЙ<br>МИР УЖЕ<br><em>ЗАГРУЖАЕТСЯ.</em>",
      projectText:"Сейчас мы формируем первые направления разработки и проверяем идеи, которые могут вырасти во что-то большее. Впереди ещё много интересного — и мы хотим создавать это вместе с подходящими людьми.",
      projectButton:"Следить за разработкой",
      projectLogKicker:"ДНЕВНИК РАЗРАБОТКИ", projectLogTitle:"ЭТО ТОЛЬКО<br><em>НАЧАЛО.</em>", projectLogText:"Здесь будут появляться подробности проектов, скриншоты, прототипы и новости разработки по мере готовности.", projectVisualCaption:"ПРОСТРАНСТВО ПРОТОТИПОВ<br>БЕЗ ГРАНИЦ. ТОЛЬКО ЭКСПЕРИМЕНТЫ",
      homeCardAbout:"Узнайте нашу историю, цели и принципы работы студии.", homeCardFocus:"Познакомьтесь с нашими творческими и техническими направлениями.", homeCardProjects:"Следите за прототипами, экспериментами и будущими релизами.", homeCardJoin:"Познакомьтесь с направлениями, в которых мы ищем участников команды.",
      aboutBandTitle:"В ОСНОВЕ —<br><em>ЛЮБОЗНАТЕЛЬНОСТЬ.</em>", aboutBandLink:"Познакомиться с командой",
      focusIndexOne:"01 / ДИЗАЙН", focusIndexTwo:"02 / КОД", focusIndexThree:"03 / МИРЫ", focusIndexFour:"04 / ЛЮДИ",
      roleOneMeta:"UNITY / UNREAL / ИНСТРУМЕНТЫ", roleTwoMeta:"МЕХАНИКИ / СИСТЕМЫ", roleThreeMeta:"АРТ / АНИМАЦИЯ", roleFourMeta:"МИРЫ / ОКРУЖЕНИЕ", roleFiveMeta:"ЗВУК / АТМОСФЕРА", roleSixMeta:"ИДЕИ / СОТРУДНИЧЕСТВО",
      contactText:"Есть идея проекта, хотите присоединиться к команде или просто познакомиться? Напишите нам через открытые каналы связи.", contactStart:"Написать в студию", contactGithub:"Организация на GitHub", contactEmailLabel:"Почта студии:",
      joinKicker:"МЫ ИЩЕМ ЛЮДЕЙ", joinTitle:"ХОРОШИМ ИГРАМ<br>НУЖНЫ <em>ХОРОШИЕ ЛЮДИ.</em>", joinIntro:"Мы собираем команду. Если вы любите создавать игры, возможно, здесь найдётся место и для вас.",
      roleOne:"Программисты", roleTwo:"Геймдизайнеры", roleThree:"2D- и 3D-художники", roleFour:"Дизайнеры уровней", roleFive:"Звукорежиссёры", roleSix:"Креативные специалисты",
      joinNote:"Опыт будет плюсом. Любознательность важнее. Начинающие с серьёзным настроем тоже приветствуются.", joinButton:"Отправить заявку по почте", joinTermsKicker:"КАК МЫ СОТРУДНИЧАЕМ", joinTermsTitle:"СОЗДАЁМ ВМЕСТЕ.<br><em>ДЕЛИМ УСПЕХ.</em>", joinTermsText:"На начальном этапе GARPYN не предлагает фиксированную оплату. Участники команды получают долю только от прибыли конкретного проекта, над которым они работают, а не от общей прибыли студии или других проектов. Условия участия, вклад, обязанности и распределение прибыли согласовываются отдельно для каждого проекта и фиксируются до начала работы.", joinTermsNote:"Получение прибыли не гарантируется: оно зависит от коммерческих результатов проекта. Мы стремимся заранее согласовать понятные и справедливые условия, прежде чем кто-либо начнёт тратить своё время.", joinEmailLabel:"Заявки и вопросы: ",
      established:"ОСНОВАНА В 2026", heroArtTop:"РИС. 001 <span>—</span> НЕИЗВЕДАННОЕ", heroArtBottom:"СОЗДАНИЕ В ПРОЦЕССЕ", heroSide:"GARPYN / НЕЗАВИСИМОСТЬ В ДЕТАЛЯХ", homeExplore:"ЗНАКОМЬТЕСЬ С GARPYN", homeIndexOne:"01 / СТУДИЯ", homeIndexTwo:"02 / НАПРАВЛЕНИЯ", homeIndexThree:"03 / ПРОЕКТЫ", homeIndexFour:"04 / КОМАНДА", aboutBandKicker:"GARPYN GAME STUDIO", projectStamp:"G / 001", languageLabel:"Язык", menuOpen:"Открыть меню", menuClose:"Закрыть меню",
      contactKicker:"ЕСТЬ ИДЕЯ?", contactTitle:"ДАВАЙТЕ<br><em>ВОПЛОТИМ ЕЁ.</em>"
    },
    kk: {
      navAbout:"Студия туралы", navFocus:"Біздің жұмыс", navProjects:"Жобалар", navJoin:"Командаға қосылу", navCta:"Бірге жұмыс істеу",
      eyebrow:"ТӘУЕЛСІЗ ОЙЫН ӘЗІРЛЕУ", heroTitle:"БІЗ<br><em>ӘЛЕМДЕР ЖАСАЙМЫЗ.</em>",
      heroLead:"Үлкен идеялары бар шағын тәуелсіз студия. Біз қиялды ойын тәжірибесіне айналдырамыз — бір жүйе, бір прототип, бір әлем арқылы.",
      heroButton:"Команданың бір бөлігі болу", heroExplore:"Студиямен танысу", heroFoot:"ИДЕЯЛАР. ЖҮЙЕЛЕР. ӘЛЕМДЕР.",
      footerLine:"Тәуелсіз ойлаймыз. Бірге жасаймыз.",
      aboutKicker:"БІЗ КІМБІЗ", aboutTitle:"ТЕК<br>ОЙНАП ҚАНА<br><em>ҚОЙМАЙМЫЗ.</em>",
      aboutLead:"GARPYN GAME STUDIO — ізденіске, тәжірибеге және жақсы ойындар ең алдымен жақсы адамдардан басталатынына сенімге негізделген тәуелсіз ойын әзірлеу бастамасы.",
      aboutBody:"Біз студияның негізін қалыптастырып жатырмыз: идеяларды зерттейміз, механикалардың прототиптерін жасаймыз, тәжірибе арқылы үйренеміз және маңызды дүние жасағысы келетін адамдарды біріктіреміз. Мақсатымыз — бірегей ойындар мен қайта қолдануға болатын ойын технологияларын әзірлейтін шығармашылық студияға айналу.",
      aboutLink:"Командамен танысу", statOne:"ТӘУЕЛСІЗ КӨЗҚАРАС", statTwo:"ТӘЖІРИБЕ ЖАСАУҒА МҮМКІНДІК", statThree:"ҚҰРЫЛЫП ЖАТҚАН КОМАНДА",
      focusKicker:"БІЗДІҢ БАҒЫТ", focusTitle:"АЛҒАШҚЫ ИДЕЯДАН<br><em>ДАЙЫН ЖОБАҒА ДЕЙІН.</em>", focusIntro:"Есте қалатын ойын тәжірибесін қалыптастыратын әрбір бөлшек маңызды.",
      focusOne:"Ойын дизайны", focusOneText:"Тұжырымдамалар, ойыншы тәжірибесі, даму жүйесі, тепе-теңдік және әлемді жандандыратын ережелер.",
      focusTwo:"Ойын жүйелері", focusTwoText:"Механикалар, құралдар, прототиптер және идеяларды ойнауға болатын өнімге айналдыратын сенімді жүйелер.",
      focusThree:"Әлем құру", focusThreeText:"Деңгейлер, орта, визуалды бағыт, атмосфера және зерттеуге қызықты кеңістіктер.",
      focusFour:"Шығармашылық ынтымақтастық", focusFourText:"Әртүрлі дағдылар, көзқарастар мен идеялар жобаларды күшейтетін командалық мәдениет.",
      projectKicker:"ЖОБАЛАР", projectStatus:"БАСТАПҚЫ КЕЗЕҢ / ӘЗІРЛЕНУ ҮСТІНДЕ", projectTitle:"КЕЛЕСІ<br>ӘЛЕМ<br><em>ЖҮКТЕЛУДЕ.</em>",
      projectText:"Қазір біз алғашқы әзірлеу бағыттарын қалыптастырып, үлкен жобаға айналуы мүмкін идеяларды сынап жатырмыз. Алда әлі көп жаңалық бар — оны бірге жасайтын адамдарды іздейміз.",
      projectButton:"Әзірлеу барысын бақылау",
      projectLogKicker:"ӘЗІРЛЕУ КҮНДЕЛІГІ", projectLogTitle:"ӘЛІ ДЕ КӨП<br><em>ЖАҢАЛЫҚ БАР.</em>", projectLogText:"Жоба туралы мәліметтер, скриншоттар, прототиптер мен әзірлеу жаңалықтары дайын болған сайын осында жарияланады.", projectVisualCaption:"ПРОТОТИПТЕР КЕҢІСТІГІ<br>ШЕКТЕУ ЖОҚ. ТЕК ІЗДЕНІС",
      homeCardAbout:"Біздің тарихымызбен, мақсатымызбен және студия қағидаларымен танысыңыз.", homeCardFocus:"Шығармашылық және техникалық бағыттарымызды зерттеңіз.", homeCardProjects:"Прототиптер, тәжірибелер және алдағы шығарылымдар туралы біліңіз.", homeCardJoin:"Командаға шақырылатын мамандықтармен танысыңыз.",
      aboutBandTitle:"НЕГІЗІМІЗ —<br><em>ІЗДЕНІС ПЕН ҚЫЗЫҒУШЫЛЫҚ.</em>", aboutBandLink:"Командамен танысу",
      focusIndexOne:"01 / ДИЗАЙН", focusIndexTwo:"02 / КОД", focusIndexThree:"03 / ӘЛЕМДЕР", focusIndexFour:"04 / АДАМДАР",
      roleOneMeta:"UNITY / UNREAL / ҚҰРАЛДАР", roleTwoMeta:"МЕХАНИКАЛАР / ЖҮЙЕЛЕР", roleThreeMeta:"ӨНЕР / АНИМАЦИЯ", roleFourMeta:"ӘЛЕМДЕР / ОРТА", roleFiveMeta:"ДЫБЫС / АТМОСФЕРА", roleSixMeta:"ИДЕЯЛАР / ЫНТЫМАҚТАСТЫҚ",
      contactText:"Жоба идеяңыз бар ма, командаға қосылғыңыз келе ме немесе жай ғана байланысқыңыз келе ме? Ашық арналарымыз арқылы хабарласыңыз.", contactStart:"Студияға хат жазу", contactGithub:"GitHub ұйымы", contactEmailLabel:"Студия поштасы:",
      joinKicker:"КОМАНДАҒА ШАҚЫРУ", joinTitle:"ЖАҚСЫ ОЙЫНҒА<br><em>ЖАҚСЫ АДАМДАР КЕРЕК.</em>", joinIntro:"Біз командамызды қалыптастырып жатырмыз. Ойын жасауды ұнатсаңыз, сізге де орын табылуы мүмкін.",
      roleOne:"Бағдарламашылар", roleTwo:"Ойын дизайнерлері", roleThree:"2D және 3D суретшілер", roleFour:"Деңгей дизайнерлері", roleFive:"Дыбыс дизайнерлері", roleSix:"Шығармашыл мамандар",
      joinNote:"Тәжірибе артықшылық береді. Бірақ ізденімпаздық маңыздырақ. Ынталы жаңадан бастаушылар да қош келдіңіздер.", joinButton:"Өтінімді пошта арқылы жіберу", joinTermsKicker:"БІЗ ҚАЛАЙ ЫНТЫМАҚТАСАМЫЗ", joinTermsTitle:"БІРГЕ ЖАСАЙМЫЗ.<br><em>ТАБЫСТЫ БӨЛІСЕМІЗ.</em>", joinTermsText:"Бастапқы кезеңде GARPYN тұрақты жалақы ұсынбайды. Команда мүшелері тек өздері қатысқан нақты жобаның пайдасынан үлес алады, студияның жалпы пайдасынан немесе басқа жобалардан үлес алмайды. Әр жобаның шарттары, қатысушылардың үлесі, міндеттері және пайданы бөлу тәртібі жұмыс басталғанға дейін жеке талқыланып, жазбаша бекітіледі.", joinTermsNote:"Пайдаға кепілдік берілмейді: ол жобаның коммерциялық нәтижесіне байланысты. Әр қатысушы уақытын жұмсамас бұрын түсінікті әрі әділ шарттарды келісуге тырысамыз.", joinEmailLabel:"Өтінімдер мен сұрақтар: ",
      established:"ҚҰРЫЛҒАН ЖЫЛЫ — 2026", heroArtTop:"СУРЕТ 001 <span>—</span> БЕЛГІСІЗ ӘЛЕМ", heroArtBottom:"ЖАСАЛУ ҮСТІНДЕ", heroSide:"GARPYN / ТӘУЕЛСІЗ ШЫҒАРМАШЫЛЫҚ", homeExplore:"GARPYN СТУДИЯСЫМЕН ТАНЫСУ", homeIndexOne:"01 / СТУДИЯ", homeIndexTwo:"02 / БАҒЫТТАР", homeIndexThree:"03 / ЖОБАЛАР", homeIndexFour:"04 / КОМАНДА", aboutBandKicker:"GARPYN GAME STUDIO", projectStamp:"G / 001", languageLabel:"Тіл", menuOpen:"Мәзірді ашу", menuClose:"Мәзірді жабу",
      contactKicker:"ИДЕЯҢЫЗ БАР МА?", contactTitle:"ОНЫ БІРГЕ<br><em>ЖҮЗЕГЕ АСЫРАЙЫҚ.</em>"
    }
  };

  const supported = Object.keys(translations);
  const buttons = [...document.querySelectorAll(".lang-button[data-lang]")];

  function setLanguage(language) {
    const lang = supported.includes(language) ? language : "en";
    document.documentElement.lang = lang === "kk" ? "kk" : lang;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      const value = translations[lang][key];
      if (typeof value === "string") element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
      const key = element.dataset.i18nAria;
      if (translations[lang][key]) element.setAttribute("aria-label", translations[lang][key]);
    });
    buttons.forEach(button => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("garpyn-language", lang); } catch (_) {}
  }

  buttons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
  let saved = "en";
  try { saved = localStorage.getItem("garpyn-language") || "en"; } catch (_) {}
  setLanguage(saved);

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(opened));
      menuToggle.setAttribute("aria-label", translations[document.documentElement.lang][opened ? "menuClose" : "menuOpen"]);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", translations[document.documentElement.lang].menuOpen);
    }));
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".section-kicker,.about-layout,.stats-row,.focus-card,.project-visual,.project-copy,.join-heading,.roles>div,.contact-band,.contact-page h2,.contact-options");
  targets.forEach((element, index) => {
    element.classList.add("reveal");
    if (index % 3) element.classList.add("reveal-delay-" + (index % 3));
  });
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(element => observer.observe(element));
  } else targets.forEach(element => element.classList.add("is-visible"));

  const header = document.querySelector(".topbar");
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 24);
      ticking = false;
    });
  }, { passive: true });

  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) link.setAttribute("aria-current", "page");
  });
})();