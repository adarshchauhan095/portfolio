const PROJECTS = {
  biz2x: {
    kicker: "FinTech · Digital Lending",
    title: "Biz2X",
    subtitle: "Digital Lending Platform",
    tech: ["Flutter","Dart","REST APIs","Clean Architecture","Dynamic Forms","KYC","Cross-Platform"],
    overview: "Fully functional digital lending application developed within a 6-member engineering team. The mobile experience covers loan applications, borrower onboarding, financial information, document workflows, KYC, identity verification and credit verification. The public mobile-store release was not yet uploaded at the time of the provided project information.",
    sections: [
      ["My contribution", [
        "Architected and implemented a backend-driven dynamic form engine capable of rendering configurable fields, sections, validations, dependencies, conditional logic, document uploads and backend-defined form schemas.",
        "Developed a reusable Flutter FinTech/KYC library supporting Aadhaar upload and verification, PAN verification, selfie verification, address verification, CIBIL/credit verification, document handling, API integration and error management.",
        "Implemented REST APIs, asynchronous state management, multipart document uploads, validation, error handling and multi-step application workflows.",
        "Designed reusable modules so the dynamic-form and verification functionality could be integrated into other Flutter applications."
      ]],
      ["Dynamic form engine", [
        "Backend-defined fields and sections",
        "Configurable validations",
        "Dependencies and conditional logic",
        "Document-upload fields",
        "Multi-step application workflows"
      ]],
      ["Reusable KYC library", [
        "Aadhaar upload / verification",
        "PAN verification",
        "Selfie verification",
        "Address verification",
        "CIBIL / credit verification",
        "Document handling and API/error workflows"
      ]]
    ]
  },
  yespay: {
    kicker: "FinTech · Payments · Banking",
    title: "YES PAY Biz",
    subtitle: "Merchant Digital Payments Platform",
    tech: ["Flutter","Dart","REST APIs","FinTech","UPI","Android","iOS"],
    overview: "Production-grade merchant payment application for YES BANK, supporting merchant onboarding, digital payment workflows, transaction management, settlement-related flows and merchant operations.",
    links: [
      ["Google Play","https://play.google.com/store/apps/details?id=com.yespaybiz"],
      ["App Store","https://apps.apple.com/in/app/yes-pay-biz/id6504474039"]
    ],
    sections: [
      ["My contribution", [
        "Contributed to Flutter-based mobile workflows and responsive interfaces across Android and iOS.",
        "Integrated REST APIs and handled asynchronous request/response workflows, validation, loading states, failures and application-level error handling.",
        "Worked on payment-related and merchant-management workflows including transaction history, terminal management, sub-user functionality, reporting and notification-driven experiences.",
        "Debugged cross-platform UI and application issues and contributed to production stability and performance improvements."
      ]],
      ["Engineering focus", [
        "Merchant onboarding and operations",
        "Digital payment workflows",
        "Transaction-related functionality",
        "Responsive Android/iOS UI",
        "Asynchronous API handling",
        "Cross-platform debugging"
      ]]
    ]
  },
  alright: {
    kicker: "OTT · Video · Subscription",
    title: "Alright! TV",
    subtitle: "OTT / Micro-Drama Streaming Platform",
    tech: ["Flutter","Dart","REST APIs","Video Streaming","Subscriptions","Android","iOS"],
    overview: "Publicly deployed entertainment platform focused on premium short-form micro-dramas across comedy, romance and drama.",
    scale: "1M+ Google Play downloads",
    links: [
      ["Google Play","https://play.google.com/store/apps/details?id=com.app.alright&hl=en_IN"],
      ["App Store","https://apps.apple.com/in/app/alright-tv/id6748399271"]
    ],
    sections: [
      ["My contribution", [
        "Developed Flutter-based content discovery, story/episode browsing, video-content and responsive UI workflows for Android and iOS.",
        "Integrated REST APIs for dynamic content, user data, video metadata, application configuration and subscription-related workflows.",
        "Implemented and maintained subscription and premium-content access flows, including trial/subscription states and entitlement-based content access.",
        "Worked on asynchronous loading, error handling, cross-platform UI behavior, performance optimization and production stability."
      ]],
      ["Product engineering", [
        "Content discovery",
        "Story / episode browsing",
        "Video-content workflows",
        "Subscription and premium-content access",
        "Asynchronous loading and error states",
        "Android/iOS cross-platform behavior"
      ]]
    ]
  },
  jumpcc: {
    kicker: "Coaching · Video · Scheduling",
    title: "JumpCC",
    subtitle: "Coaching & Professional Development Platform",
    tech: ["Flutter","Dart","REST APIs","GetX","Video","Scheduling","iPhone/iPad"],
    overview: "Role-based coaching platform supporting separate Client and Coach workflows, coach discovery, category/core-value filtering, availability, calendar-based session scheduling, booking, session management and feedback.",
    links: [
      ["App Store","https://apps.apple.com/us/app/jumpcc/id1524448008"],
      ["Project website","https://www.jumpcc.com/"]
    ],
    sections: [
      ["My contribution", [
        "Developed a role-based coaching platform supporting separate Client and Coach workflows.",
        "Implemented coach discovery, category/core-value filtering, coach availability, calendar-based session scheduling, booking, session status management and feedback workflows.",
        "Integrated video-session workflows and notification-driven booking/session experiences.",
        "Implemented REST APIs, asynchronous state management, reusable Flutter components and responsive interfaces for iPhone/iPad.",
        "Worked on cross-platform Android/iOS behavior, error handling, navigation and production stability."
      ]],
      ["Core workflows", [
        "Client and Coach roles",
        "Coach discovery and filtering",
        "Availability and calendar scheduling",
        "Booking and session status",
        "Video sessions",
        "Feedback and notifications"
      ]]
    ]
  },
  heat: {
    kicker: "Fitness · Subscription",
    title: "Heat Dance",
    subtitle: "Personalized Fitness Platform",
    tech: ["Flutter","Dart","GetX","Clean Architecture","REST APIs","Android","iOS"],
    overview: "Personalized fitness application offering dance and yoga training courses, subscription-based fitness content, program selection and BMI-driven meal-plan workflows.",
    links: [
      ["Google Play","https://play.google.com/store/apps/details?id=com.heat.dance&hl=en_US"],
      ["App Store","https://apps.apple.com/us/app/heat-dance/id1595597968"]
    ],
    sections: [
      ["My contribution", [
        "Developed a cross-platform personalized fitness application using Flutter, Clean Architecture and GetX.",
        "Implemented dance and yoga training programs, subscription-based fitness content, program selection and personalized meal-plan workflows.",
        "Integrated BMI-based personalization and REST APIs for user profiles, fitness programs, subscriptions and content.",
        "Built reusable responsive UI components and asynchronous state/error handling across Android and iOS.",
        "Maintained separation between presentation, domain and data layers to support scalable feature development."
      ]]
    ]
  },
  dsp: {
    kicker: "Independent R&D · Native Audio",
    title: "Adaptive Sound Desync",
    subtitle: "Modular Real-Time Audio / DSP Framework",
    tech: ["Flutter","C++17","Android NDK","Oboe","Dart FFI","Real-Time DSP","PCM Audio"],
    overview: "Modular open-core framework for adaptive sound modulation and real-time desynchronization processes. The public portion provides interfaces, utilities, basic DSP and examples, while advanced engines and commercial optimization logic remain proprietary.",
    sections: [
      ["Native DSP engine", [
        "Implemented a high-performance C++17 audio-processing pipeline under the Android native engine.",
        "Designed the engine for real-time execution through Oboe and subsequent integration with Flutter using Dart FFI.",
        "Implemented five modular DSP generators: PhaseBreaker, AntiCorrelation, ContrastRemap, SalienceScrambler and NullModel."
      ]],
      ["DSP generators", [
        "PhaseBreaker — phase jitter, small frequency drift, randomized phase movement and smooth modulation.",
        "AntiCorrelation — delay line, negative correlation, adjustable delay and gain control.",
        "ContrastRemap — contrast scaling, dynamic amplitude mapping, smooth transitions and envelope modulation.",
        "SalienceScrambler — noise bursts, timing jitter, random modulation and salience disruption.",
        "NullModel — constant synthesis, no adaptive modulation and deterministic baseline output."
      ]],
      ["Validation & tests", [
        "3-second simulations at 48,000 Hz with floating-point PCM samples.",
        "Validated NaN and infinite values, sample bounds, stable output, buffer generation and continuous signal production.",
        "Required samples to remain within -1.0 ≤ sample ≤ 1.0.",
        "Generated WAV files for waveform continuity, modulation, delay, phase movement and signal-stability inspection.",
        "Testing framework confirms successful generator execution, numerical stability, clipping bounds, WAV export and deterministic behavior where expected."
      ]],
      ["Open-core architecture", [
        "Public: core interfaces, utilities, basic DSP, examples, documentation, tests and tools.",
        "Proprietary: adaptive engine, profiling engine, therapy logic, premium app, clinical suite and advanced optimization.",
        "The separation protects commercial algorithms while maintaining a clean public API surface."
      ]]
    ]
  }
};

const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

function openProject(key){
  const p = PROJECTS[key];
  if(!p) return;
  modalContent.innerHTML = `
    <div class="modal-kicker">${p.kicker}</div>
    <h2 id="modalTitle">${p.title}</h2>
    <p style="font-weight:800;color:var(--text);margin-top:0">${p.subtitle}</p>
    <div class="modal-tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
    <p>${p.overview}</p>
    ${p.scale ? `<div class="modal-box" style="margin-top:18px"><h4>Application scale</h4><p style="margin:0;color:var(--text);font-weight:900">${p.scale}</p></div>` : ""}
    ${p.links ? `<div class="link-row" style="margin-top:15px">${p.links.map(([label,url]) => `<a class="text-link" target="_blank" rel="noopener" href="${url}">${label} ↗</a>`).join("")}</div>` : ""}
    <div class="modal-grid">
      ${p.sections.map(([title,items]) => `
        <div class="modal-box">
          <h4>${title}</h4>
          <ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>
        </div>
      `).join("")}
    </div>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
  setTimeout(()=>document.querySelector(".modal-close")?.focus(),50);
}
document.querySelectorAll("[data-project]").forEach(btn => btn.addEventListener("click",()=>openProject(btn.dataset.project)));
document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click",closeModal));
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
}
document.addEventListener("keydown",e=>{ if(e.key==="Escape" && modal.classList.contains("open")) closeModal(); });

filters.forEach(filter=>{
  filter.addEventListener("click",()=>{
    filters.forEach(f=>f.classList.remove("active"));
    filter.classList.add("active");
    const wanted=filter.dataset.filter;
    projectCards.forEach(card=>{
      const categories=card.dataset.category.split(" ");
      card.classList.toggle("hidden",wanted!=="all" && !categories.includes(wanted));
    });
  });
});

menuToggle?.addEventListener("click",()=>{
  const open=mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
mobileNav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  mobileNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));

const savedTheme=localStorage.getItem("adarsh-theme");
if(savedTheme==="dark") document.documentElement.setAttribute("data-theme","dark");
themeToggle?.addEventListener("click",()=>{
  const dark=document.documentElement.getAttribute("data-theme")==="dark";
  document.documentElement.toggleAttribute("data-theme",!dark);
  if(!dark) document.documentElement.setAttribute("data-theme","dark");
  localStorage.setItem("adarsh-theme",dark?"light":"dark");
});

document.getElementById("year").textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
},{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
