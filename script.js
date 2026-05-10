const revealItems = document.querySelectorAll("[data-reveal]");
const scrollScaleSections = document.querySelectorAll(".hero, main > .section");
const navLinks = document.querySelectorAll(".site-nav a");
const heroCode = document.querySelector("#hero-code");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const projectModal = document.querySelector("[data-project-modal]");
const projectOpenButtons = document.querySelectorAll("[data-project-open]");
const projectCloseItems = document.querySelectorAll("[data-project-close]");
const projectForm = document.querySelector(".project-form");
const projectsTrack = document.querySelector(".projects-grid");
const pipelineTrack = document.querySelector(".pipeline-steps");
const pipelineItems = document.querySelectorAll(".pipeline-steps li");
const pipelineIndicators = document.querySelector(".pipeline-indicators");
const whyTrack = document.querySelector(".why-grid");
const whyItems = document.querySelectorAll(".why-item");
const whyIndicators = document.querySelector(".why-indicators");
const teamTrack = document.querySelector(".team-track");
const teamSlides = document.querySelectorAll(".team-slide");
const teamDots = document.querySelector(".team-dots");
const prevTeam = document.querySelector("[data-team-prev]");
const nextTeam = document.querySelector("[data-team-next]");
let lastFocusedElement = null;
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

document.getElementById("year").textContent = new Date().getFullYear();

const codeSamples = [
  [
    "function launchTikera() {",
    "  const tickets = new Platform();",
    "",
    "  tickets.busRoutes();",
    "  tickets.eventPasses();",
    "  tickets.mobilePayments();",
    "",
    "  return tickets.goLive();",
    "}",
  ],
  [
    "function buildLinguaBridge() {",
    "  const lessons = new LearningEngine();",
    "",
    "  lessons.useMotherTongue();",
    "  lessons.practiceEnglish();",
    "  lessons.trackProgress();",
    "",
    "  return learners.gainConfidence();",
    "}",
  ],
  [
    "function designClientSystem() {",
    "  const idea = intake.capture();",
    "",
    "  idea.mapWorkflows();",
    "  idea.secureData();",
    "  idea.planLaunch();",
    "",
    "  return product.prototype();",
    "}",
  ],
  [
    "function scaleCommunityTech() {",
    "  const platform = cloud.deploy();",
    "",
    "  platform.supportTeams();",
    "  platform.measureImpact();",
    "  platform.keepImproving();",
    "",
    "  return future.build();",
    "}",
  ],
];

const typeHeroCode = async () => {
  if (!heroCode) return;
  let sampleIndex = 0;

  while (true) {
    heroCode.textContent = "";
    const code = codeSamples[sampleIndex].join("\n");

    for (let index = 0; index < code.length; index += 1) {
      heroCode.textContent += code[index];
      await new Promise((resolve) => setTimeout(resolve, code[index] === "\n" ? 130 : 28));
    }

    sampleIndex = (sampleIndex + 1) % codeSamples.length;
    await new Promise((resolve) => setTimeout(resolve, 2400));
  }
};

if (prefersReducedMotion) {
  if (heroCode) heroCode.textContent = codeSamples.map((sample) => sample.join("\n")).join("\n\n");
} else {
  typeHeroCode();
}

if (projectsTrack && !prefersReducedMotion) {
  const clonedCards = [...projectsTrack.children].map((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.removeAttribute("data-reveal");
    clone.classList.add("is-visible");
    return clone;
  });
  projectsTrack.prepend(...clonedCards);
}

let pipelineIndex = 0;
let pipelineTimer = null;

const showPipelineStep = (index) => {
  if (!pipelineTrack || pipelineItems.length === 0) return;

  pipelineIndex = (index + pipelineItems.length) % pipelineItems.length;
  pipelineTrack.style.setProperty("--pipeline-index", pipelineIndex);
  pipelineItems.forEach((item, itemIndex) => {
    item.classList.toggle("is-active", itemIndex === pipelineIndex);
  });
  document.querySelectorAll(".pipeline-indicator").forEach((indicator, indicatorIndex) => {
    indicator.classList.toggle("is-active", indicatorIndex === pipelineIndex);
    indicator.setAttribute("aria-current", indicatorIndex === pipelineIndex ? "true" : "false");
  });
};

const startPipelineTimer = () => {
  if (prefersReducedMotion || pipelineItems.length < 2) return;

  pipelineTimer = window.setInterval(() => {
    showPipelineStep(pipelineIndex + 1);
  }, 3200);
};

const stopPipelineTimer = () => {
  if (pipelineTimer) {
    window.clearInterval(pipelineTimer);
    pipelineTimer = null;
  }
};

if (pipelineTrack && pipelineIndicators) {
  pipelineItems.forEach((_, index) => {
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.className = "pipeline-indicator";
    indicator.setAttribute("aria-label", `Show process step ${index + 1}`);
    indicator.addEventListener("click", () => {
      showPipelineStep(index);
      stopPipelineTimer();
      startPipelineTimer();
    });
    pipelineIndicators.appendChild(indicator);
  });

  pipelineTrack.closest(".product-pipeline")?.addEventListener("mouseenter", stopPipelineTimer);
  pipelineTrack.closest(".product-pipeline")?.addEventListener("mouseleave", startPipelineTimer);
  showPipelineStep(0);
  startPipelineTimer();
}

let whyIndex = 0;
let whyTimer = null;

const showWhyItem = (index) => {
  if (!whyTrack || whyItems.length === 0) return;

  whyIndex = (index + whyItems.length) % whyItems.length;
  whyTrack.style.setProperty("--why-index", whyIndex);
  whyItems.forEach((item, itemIndex) => {
    item.classList.toggle("is-active", itemIndex === whyIndex);
  });
  document.querySelectorAll(".why-indicator").forEach((indicator, indicatorIndex) => {
    indicator.classList.toggle("is-active", indicatorIndex === whyIndex);
    indicator.setAttribute("aria-current", indicatorIndex === whyIndex ? "true" : "false");
  });
};

const startWhyTimer = () => {
  if (prefersReducedMotion || whyItems.length < 2) return;

  whyTimer = window.setInterval(() => {
    showWhyItem(whyIndex + 1);
  }, 3400);
};

const stopWhyTimer = () => {
  if (whyTimer) {
    window.clearInterval(whyTimer);
    whyTimer = null;
  }
};

if (whyTrack && whyIndicators) {
  whyItems.forEach((_, index) => {
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.className = "why-indicator";
    indicator.setAttribute("aria-label", `Show why choose us highlight ${index + 1}`);
    indicator.addEventListener("click", () => {
      showWhyItem(index);
      stopWhyTimer();
      startWhyTimer();
    });
    whyIndicators.appendChild(indicator);
  });

  whyTrack.closest(".why-slider")?.addEventListener("mouseenter", stopWhyTimer);
  whyTrack.closest(".why-slider")?.addEventListener("mouseleave", startWhyTimer);
  showWhyItem(0);
  startWhyTimer();
}

const updateScrollDriver = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  document.documentElement.style.setProperty("--scroll-progress", Math.min(1, Math.max(0, progress)).toFixed(4));
};

const updateScrollScale = () => {
  if (prefersReducedMotion) {
    scrollScaleSections.forEach((section) => {
      section.style.setProperty("--section-scale", "1");
      section.style.setProperty("--section-opacity", "1");
    });
    return;
  }

  const viewportCenter = window.innerHeight / 2;
  scrollScaleSections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const itemCenter = rect.top + Math.min(rect.height, window.innerHeight) / 2;
    const distance = Math.abs(viewportCenter - itemCenter);
    const influence = Math.max(0, 1 - distance / (window.innerHeight * 0.72));
    const scale = 0.88 + influence * 0.12;
    const opacity = 0.58 + influence * 0.42;
    section.style.setProperty("--section-scale", scale.toFixed(3));
    section.style.setProperty("--section-opacity", opacity.toFixed(3));
  });
};

updateScrollDriver();
updateScrollScale();
window.addEventListener("scroll", updateScrollDriver, { passive: true });
window.addEventListener("scroll", updateScrollScale, { passive: true });
window.addEventListener("resize", () => {
  updateScrollDriver();
  updateScrollScale();
});

if (prefersReducedMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
);

sections.forEach((section) => navObserver.observe(section));

const testimonialTrack = document.querySelector(".testimonial-track");
const testimonialSlides = document.querySelectorAll(".testimonial-slide");
const testimonialDots = document.querySelector(".testimonial-dots");
const prevTestimonial = document.querySelector("[data-testimonial-prev]");
const nextTestimonial = document.querySelector("[data-testimonial-next]");
let testimonialIndex = 0;

const showTestimonial = (index) => {
  if (!testimonialTrack || testimonialSlides.length === 0) return;

  testimonialIndex = (index + testimonialSlides.length) % testimonialSlides.length;
  testimonialTrack.style.setProperty("--testimonial-index", testimonialIndex);
  document.querySelectorAll(".testimonial-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === testimonialIndex);
    dot.setAttribute("aria-current", dotIndex === testimonialIndex ? "true" : "false");
  });
};

if (testimonialTrack && testimonialDots) {
  testimonialSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "testimonial-dot";
    dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
    dot.addEventListener("click", () => showTestimonial(index));
    testimonialDots.appendChild(dot);
  });

  prevTestimonial?.addEventListener("click", () => showTestimonial(testimonialIndex - 1));
  nextTestimonial?.addEventListener("click", () => showTestimonial(testimonialIndex + 1));
  showTestimonial(0);
}

let teamIndex = 0;

const showTeamMember = (index) => {
  if (!teamTrack || teamSlides.length === 0) return;

  teamIndex = (index + teamSlides.length) % teamSlides.length;
  teamTrack.style.setProperty("--team-index", teamIndex);
  document.querySelectorAll(".team-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === teamIndex);
    dot.setAttribute("aria-current", dotIndex === teamIndex ? "true" : "false");
  });
};

if (teamTrack && teamDots) {
  teamSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "team-dot";
    dot.setAttribute("aria-label", `Show team member ${index + 1}`);
    dot.addEventListener("click", () => showTeamMember(index));
    teamDots.appendChild(dot);
  });

  prevTeam?.addEventListener("click", () => showTeamMember(teamIndex - 1));
  nextTeam?.addEventListener("click", () => showTeamMember(teamIndex + 1));
  showTeamMember(0);
}

const openProjectModal = () => {
  if (!projectModal) return;

  lastFocusedElement = document.activeElement;
  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  projectModal.querySelector("input, textarea, select, button")?.focus();
};

const closeProjectModal = () => {
  if (!projectModal) return;

  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  lastFocusedElement?.focus?.();
};

projectOpenButtons.forEach((button) => button.addEventListener("click", openProjectModal));
projectCloseItems.forEach((item) => item.addEventListener("click", closeProjectModal));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectModal?.classList.contains("is-open")) {
    closeProjectModal();
  }
});

const meetingDate = projectForm?.querySelector('input[name="meetingDate"]');
if (meetingDate) {
  meetingDate.min = new Date().toISOString().split("T")[0];
}

projectForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = event.currentTarget.querySelector(".project-status");
  const title = new FormData(event.currentTarget).get("projectTitle");
  status.textContent = `Project request for "${title}" prepared with the selected meeting time.`;
  event.currentTarget.reset();
  if (meetingDate) {
    meetingDate.min = new Date().toISOString().split("T")[0];
  }
});

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = event.currentTarget.querySelector(".form-status");
  status.textContent = "Message prepared. CASS Technologies can connect this to the preferred official channel next.";
  event.currentTarget.reset();
});

document.querySelector(".question-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = event.currentTarget.querySelector(".question-status");
  status.textContent = "Question prepared. CASS Technologies can connect this to an official inquiry system next.";
  event.currentTarget.reset();
});
