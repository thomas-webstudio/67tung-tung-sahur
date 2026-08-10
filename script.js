/* ==========================================================
   CONFIGURATION RAPIDE
   Modifie seulement cette zone pour personnaliser le mini-jeu.
   ========================================================== */

const CONFIG = {
  // TEST 01 : date officielle.
  // Toutes ces variantes seront acceptées.
  relationshipDateAnswers: [
    "10/02/2026",
    "10-02-2026",
    "10 02 2026",
    "10022026",
    "10/02/26",
    "100226"
  ],

  // TEST 02 : mets ici le surnom que TU lui donnes le plus souvent.
  nicknameAnswer: "mon coeur",

  // La question affichée peut aussi être changée.
  nicknameQuestion: "Quel surnom je t'appelle le plus souvent ?",

  // TEST 03 : valeurs possibles : "toi", "moi", "egalite", "impossible"
  // Ici "egalite" est la réponse validée par défaut.
  annoyingAnswer: "egalite",

  // CODE FINAL affiché morceau par morceau.
  // 1002 = 10/02 sans le slash.
  finalPin: "1002"
};


/* ==========================================================
   ÉLÉMENTS
   ========================================================== */

const body = document.body;

const accessBtn = document.getElementById("accessBtn");
const classifiedContent = document.getElementById("classifiedContent");

const clearanceText = document.getElementById("clearanceText");
const clearanceStatus = document.getElementById("clearanceStatus");

const deniedModal = document.getElementById("deniedModal");
const hackModal = document.getElementById("hackModal");
const hackerCard = document.getElementById("hackerCard");

const question2Text = document.getElementById("question2Text");
const answer1 = document.getElementById("answer1");
const answer2 = document.getElementById("answer2");

const hackStepLabel = document.getElementById("hackStepLabel");
const validatePin = document.getElementById("validatePin");
const finishHack = document.getElementById("finishHack");

const progressBar = document.getElementById("progressBar");
const loadPercent = document.getElementById("loadPercent");
const galleryLoader = document.getElementById("galleryLoader");
const galleryError = document.getElementById("galleryError");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const renewActions = document.getElementById("renewActions");
const renewResult = document.getElementById("renewResult");

const toast = document.getElementById("toast");
const lastBtn = document.getElementById("lastBtn");
const finalSurprise = document.getElementById("finalSurprise");
const finalSection = document.getElementById("final");
const floatingHearts = document.getElementById("floatingHearts");

question2Text.textContent = CONFIG.nicknameQuestion;


/* ==========================================================
   ÉTAT
   ========================================================== */

let accreditationGranted = false;
let currentHackStep = 1;
let countersDone = false;
let galleryStarted = false;
let hackerRevealed = false;


/* ==========================================================
   OUTILS
   ========================================================== */

function normalize(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}


function formatDateInput(value) {
  // Garde uniquement les chiffres
  const digits = String(value).replace(/\D/g, "").slice(0, 8);

  // Construit automatiquement JJ/MM/AAAA
  if (digits.length <= 2) {
    return digits;
  }

  if (digits.length <= 4) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function openModal(modal) {
  modal.classList.remove("hidden");
  body.classList.add("modal-open");
}

function closeModal(modal) {
  modal.classList.add("hidden");

  if (
    deniedModal.classList.contains("hidden") &&
    hackModal.classList.contains("hidden")
  ) {
    body.classList.remove("modal-open");
  }
}

function setFeedback(id, message, type) {
  const element = document.getElementById(id);
  element.textContent = message;
  element.classList.remove("good", "bad");
  element.classList.add(type);
}

function showHackStep(step) {
  currentHackStep = step;

  document.querySelectorAll(".hack-step").forEach((panel) => {
    panel.classList.toggle(
      "active",
      Number(panel.dataset.step) === step
    );
  });

  if (step <= 4) {
    hackStepLabel.textContent = `ÉTAPE ${step}/4`;
  } else {
    hackStepLabel.textContent = "TERMINÉ";
  }
}

function nextHackStep() {
  setTimeout(() => {
    showHackStep(currentHackStep + 1);
  }, 650);
}

function showToast(message = "Bien essayé 😭") {
  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 1100);
}

function burstHearts(amount = 25) {
  for (let i = 0; i < amount; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");

      heart.className = "heart-particle";
      heart.textContent = Math.random() > 0.3 ? "♥" : "♡";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${12 + Math.random() * 28}px`;
      heart.style.animationDuration = `${2.8 + Math.random() * 2.5}s`;

      floatingHearts.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 6000);
    }, i * 45);
  }
}


/* ==========================================================
   ACCÈS AU DOSSIER
   ========================================================== */

accessBtn.addEventListener("click", () => {
  if (!accreditationGranted) {
    openModal(deniedModal);
    return;
  }

  classifiedContent.classList.remove("locked-content");

  setTimeout(() => {
    document.getElementById("stats").scrollIntoView({
      behavior: "smooth"
    });
  }, 80);
});

function revealCornerHacker() {
  if (accreditationGranted || hackerRevealed) return;

  hackerRevealed = true;

  setTimeout(() => {
    hackerCard.classList.remove("hidden");
    hackerCard.classList.add("glitch");

    setTimeout(() => {
      hackerCard.classList.remove("glitch");
    }, 700);
  }, 420);
}

document.querySelectorAll("[data-close-denied]").forEach((button) => {
  button.addEventListener("click", () => {
    closeModal(deniedModal);
    revealCornerHacker();
  });
});


/* ==========================================================
   CONTACT LOUCHE / DÉBUT DU MINI ESCAPE GAME
   ========================================================== */

hackerCard.addEventListener("click", () => {
  hackerCard.classList.add("hidden");
  showHackStep(1);
  openModal(hackModal);
});


/* ==========================================================
   TEST 01 — DATE
   ========================================================== */


answer1.addEventListener("input", () => {
  const oldValue = answer1.value;
  const formatted = formatDateInput(oldValue);

  if (oldValue !== formatted) {
    answer1.value = formatted;
  }
});

answer1.addEventListener("paste", () => {
  setTimeout(() => {
    answer1.value = formatDateInput(answer1.value);
  }, 0);
});


document.querySelector('[data-check="1"]').addEventListener("click", () => {
  const value = normalize(answer1.value);

  const accepted = CONFIG.relationshipDateAnswers
    .map(normalize)
    .includes(value);

  if (!accepted) {
    setFeedback(
      "feedback1",
      "⛔ Refusé. T'es sûre que t'es bien sa copine là ? 😭",
      "bad"
    );
    return;
  }

  setFeedback(
    "feedback1",
    "✓ Identité partiellement confirmée. Fragment récupéré : 1",
    "good"
  );

  nextHackStep();
});

answer1.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.querySelector('[data-check="1"]').click();
  }
});


/* ==========================================================
   TEST 02 — SURNOM
   ========================================================== */

document.querySelector('[data-check="2"]').addEventListener("click", () => {
  const answer = normalize(answer2.value);
  const expected = normalize(CONFIG.nicknameAnswer);

  if (answer !== expected) {
    setFeedback(
      "feedback2",
      "⛔ Mauvaise réponse. Le hacker commence à douter de toi.",
      "bad"
    );
    return;
  }

  setFeedback(
    "feedback2",
    "✓ Validé. Deuxième fragment récupéré : 0",
    "good"
  );

  nextHackStep();
});

answer2.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.querySelector('[data-check="2"]').click();
  }
});


/* ==========================================================
   TEST 03 — QUESTION TROLL
   ========================================================== */

document.querySelectorAll(".choice-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.choice;

    if (choice !== CONFIG.annoyingAnswer) {
      const messages = {
        toi: "⛔ Impossible. Emmagnifique ne peut évidemment pas être la plus chiante.",
        moi: "⛔ Très tentant, mais le système exige une réponse diplomatique.",
        impossible: "⛔ Le système refuse cette esquive diplomatique."
      };

      setFeedback(
        "feedback3",
        messages[choice] || "⛔ Non.",
        "bad"
      );

      return;
    }

    setFeedback(
      "feedback3",
      "✓ Réponse diplomatiquement acceptable. Fragments restants récupérés : 0 2",
      "good"
    );

    nextHackStep();
  });
});


/* ==========================================================
   TEST 04 — PIN FINAL
   ========================================================== */

const pinInputs = [...document.querySelectorAll("#pinInputs input")];

pinInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 1);

    if (input.value && index < pinInputs.length - 1) {
      pinInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (
      event.key === "Backspace" &&
      !input.value &&
      index > 0
    ) {
      pinInputs[index - 1].focus();
    }

    if (event.key === "Enter") {
      validatePin.click();
    }
  });
});

validatePin.addEventListener("click", () => {
  const code = pinInputs.map((input) => input.value).join("");

  if (code !== CONFIG.finalPin) {
    setFeedback(
      "feedback4",
      "⛔ Code incorrect. Utilisateur_404 : « brooo je t'ai littéralement donné les chiffres 😭 »",
      "bad"
    );
    return;
  }

  setFeedback(
    "feedback4",
    "✓ Signature cryptographique acceptée...",
    "good"
  );

  setTimeout(() => {
    showHackStep(5);
    burstHearts(18);
  }, 850);
});


/* ==========================================================
   ACCRÉDITATION OBTENUE
   ========================================================== */

finishHack.addEventListener("click", () => {
  accreditationGranted = true;
  hackerCard.classList.add("hidden");

  clearanceText.textContent = "LOVE-6";
  clearanceStatus.textContent = "AUTORISÉ";
  clearanceStatus.classList.remove("denied");
  clearanceStatus.classList.add("allowed");

  accessBtn.innerHTML = `
    <span>🔓</span>
    Accéder au dossier
  `;

  closeModal(hackModal);

  document.getElementById("hero").scrollIntoView({
    behavior: "smooth"
  });

  showToast("Accréditation installée ✓");
});


/* ==========================================================
   ANIMATIONS D'APPARITION
   ========================================================== */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

window.addEventListener("load", () => {
  document.querySelectorAll("#hero .reveal").forEach((element, index) => {
    setTimeout(() => {
      element.classList.add("visible");
    }, index * 150);
  });
});


/* ==========================================================
   COMPTEURS
   ========================================================== */

const statsObserver = new IntersectionObserver(
  (entries) => {
    if (
      !entries[0].isIntersecting ||
      countersDone ||
      classifiedContent.classList.contains("locked-content")
    ) {
      return;
    }

    countersDone = true;

    document.querySelectorAll("[data-count]").forEach((element) => {
      const target = Number(element.dataset.count);
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        element.textContent = Math.floor(target * eased);

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          element.textContent = target;
        }
      }

      requestAnimationFrame(tick);
    });
  },
  {
    threshold: 0.45
  }
);

statsObserver.observe(document.getElementById("stats"));


/* ==========================================================
   FAUSSE RECHERCHE DE PHOTOS
   ========================================================== */

const galleryObserver = new IntersectionObserver(
  (entries) => {
    if (
      !entries[0].isIntersecting ||
      galleryStarted ||
      classifiedContent.classList.contains("locked-content")
    ) {
      return;
    }

    galleryStarted = true;
    let progress = 0;

    const timer = setInterval(() => {
      if (progress < 88) {
        progress += Math.floor(Math.random() * 7) + 2;
      } else if (progress < 99) {
        progress += 1;
      }

      progress = Math.min(progress, 99);

      progressBar.style.width = `${progress}%`;
      loadPercent.textContent = `${progress}%`;

      if (progress >= 99) {
        clearInterval(timer);

        setTimeout(() => {
          galleryLoader.classList.add("hidden");
          galleryError.classList.remove("hidden");
          galleryError.classList.add("visible");
        }, 700);
      }
    }, 130);
  },
  {
    threshold: 0.5
  }
);

galleryObserver.observe(galleryLoader);


/* ==========================================================
   BOUTON REFUSER QUI S'ÉCHAPPE
   ========================================================== */

function moveNoButton() {
  const area = renewActions.getBoundingClientRect();
  const button = noBtn.getBoundingClientRect();

  const padding = 8;
  const maxX = Math.max(area.width - button.width - padding * 2, 10);
  const maxY = Math.max(area.height - button.height - padding * 2, 10);

  const x = padding + Math.random() * maxX;
  const y = padding + Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.margin = "0";
  noBtn.style.zIndex = "3";

  showToast("NON indisponible. Décision administrative définitive 😭");
}

["mouseenter", "pointerenter", "touchstart", "pointerdown"].forEach((eventName) => {
  noBtn.addEventListener(
    eventName,
    (event) => {
      event.preventDefault();
      moveNoButton();
    },
    { passive: false }
  );
});

yesBtn.addEventListener("click", () => {
  renewActions.classList.add("hidden");
  renewResult.classList.remove("hidden");
  burstHearts(28);

  // La partie sérieuse n'existe visuellement qu'après AUTORISER
  finalSection.classList.remove("hidden-final");
  finalSection.classList.add("final-unlocked");

  setTimeout(() => {
    finalSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 650);
});


/* ==========================================================
   FIN
   ========================================================== */

lastBtn.addEventListener("click", () => {
  lastBtn.classList.add("hidden");
  finalSurprise.classList.remove("hidden");
  burstHearts(45);
});
