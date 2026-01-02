// ============================================
// TEAM DATA
// ============================================

const teamMembers = [
  {
    id: 1,
    name: "Aditya",
    role: "Vice President",
    description: "Passionate about AR development and user experience design",
    initials: "PP",
    avatarGradient: "bg-gradient-to-br from-blue-400 to-purple-500",
  },
  {
    id: 2,
    name: "Abhishek Ranjan",
    role: "Technical Head",
    description: "VR developer with expertise in Unity and Unreal Engine",
    initials: "RK",
    avatarGradient: "bg-gradient-to-br from-blue-500 to-purple-600",
  },
  {
    id: 3,
    name: "Harshit",
    role: "Research & Development Head",
    description: "Organizing amazing events and workshops for the community",
    initials: "AS",
    avatarGradient: "bg-gradient-to-br from-purple-400 to-pink-500",
  },
  {
    id: 4,
    name: "Arjun Verma",
    role: "Content Creator",
    description: "Creating engaging VR and AR educational content",
    initials: "AV",
    avatarGradient: "bg-gradient-to-br from-cyan-400 to-blue-500",
  },
  {
    id: 5,
    name: "Neha Sharma",
    role: "UI/UX Designer",
    description: "Designing intuitive interfaces for immersive experiences",
    initials: "NS",
    avatarGradient: "bg-gradient-to-br from-pink-400 to-purple-500",
  },
  {
    id: 6,
    name: "Vikram Singh",
    role: "Research Lead",
    description: "Researching latest trends in VR and AR technology",
    initials: "VS",
    avatarGradient: "bg-gradient-to-br from-yellow-400 to-orange-500",
  },
]

// ============================================
// HAMBURGER MENU
// ============================================

const hamburger = document.getElementById("hamburger")
const mobileMenu = document.getElementById("mobileMenu")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  mobileMenu.classList.toggle("active")
})

// Close menu when a link is clicked
document.querySelectorAll(".nav-link-mobile").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    mobileMenu.classList.remove("active")
  })
})

// ============================================
// TEAM CAROUSEL LOGIC
// ============================================

const carouselContainer = document.getElementById("carouselContainer");
const indicatorsContainer = document.getElementById("indicators");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

function initCarousel() {
    // 1. Render all members ONCE to avoid DOM thrashing
    carouselContainer.innerHTML = "";
    teamMembers.forEach((member, index) => {
        const memberEl = createTeamMemberElement(member, index);
        carouselContainer.appendChild(memberEl);
    });

    renderIndicators();
    setupIntersectionObserver();
}

function createTeamMemberElement(member, index) {
    const div = document.createElement("div");
    // Initial class is side; observer will fix this
    div.className = `team-member side`; 
    div.dataset.index = index;

    div.innerHTML = `
        <div class="glossy-card team-card">
            <div class="team-avatar ${member.avatarGradient}">
                ${member.initials}
            </div>
            <h3 class="team-name">${member.name}</h3>
            <div class="team-role">${member.role}</div>
            <p class="team-description">${member.description}</p>
            <div class="team-socials">
                <button class="social-btn linkedin">in</button>
                <button class="social-btn dribbble">🎨</button>
                <button class="social-btn mail">✉</button>
            </div>
        </div>
    `;
    return div;
}

function renderIndicators() {
    indicatorsContainer.innerHTML = "";
    teamMembers.forEach((_, index) => {
        const btn = document.createElement("button");
        btn.className = `indicator ${index === currentIndex ? "active" : ""}`;
        btn.onclick = () => goToMember(index);
        indicatorsContainer.appendChild(btn);
    });
}

// Logic: Use native scrollBy for lag-free movement
function smoothScroll(direction) {
    const cardWidth = carouselContainer.querySelector('.team-member').offsetWidth + 20;
    if (direction === "next") {
        carouselContainer.scrollBy({ left: cardWidth, behavior: 'smooth' });
    } else {
        carouselContainer.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    }
}

function goToMember(index) {
    const cards = carouselContainer.querySelectorAll('.team-member');
    const targetCard = cards[index];
    if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
}

// Performance Logic: Use an observer to update indicators and "center" classes
function setupIntersectionObserver() {
    const options = {
        root: carouselContainer,
        threshold: 0.6 // Card must be 60% visible to be "active"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const index = parseInt(entry.target.dataset.index);
            const dots = indicatorsContainer.querySelectorAll('.indicator');

            if (entry.isIntersecting) {
                currentIndex = index;
                entry.target.classList.add('center');
                entry.target.classList.remove('side');
                
                // Update dots
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
            } else {
                entry.target.classList.add('side');
                entry.target.classList.remove('center');
            }
        });
    }, options);

    carouselContainer.querySelectorAll('.team-member').forEach(card => observer.observe(card));
}

// Event Listeners
prevBtn.addEventListener("click", () => smoothScroll("prev"));
nextBtn.addEventListener("click", () => smoothScroll("next"));

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = Number.parseInt(entry.target.dataset.delay || 0)
      setTimeout(() => {
        entry.target.classList.add("visible")
      }, delay)
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".scroll-animate").forEach((el) => {
  observer.observe(el)
})

// ============================================
// COUNTER ANIMATION
// ============================================

const counterObserverOptions = {
  threshold: 0.5,
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll(".counter")
      counters.forEach((counter) => {
        animateCounter(counter)
      })
      counterObserver.unobserve(entry.target)
    }
  })
}, counterObserverOptions)

document.querySelectorAll(".stats-grid").forEach((el) => {
  counterObserver.observe(el)
})

function animateCounter(element) {
  const target = Number.parseInt(element.dataset.target)
  const duration = 2000 // 2 seconds
  const startTime = Date.now()

  const animate = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)

    const current = Math.floor(target * progress)
    element.textContent = current

    if (progress < 1) {
      requestAnimationFrame(animate)
    } else {
      element.textContent = target
    }
  }

  animate()
}

// ============================================
// STAT CARD HOVER EFFECTS
// ============================================

document.querySelectorAll(".stat-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.05)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1)"
  })
})

/* Added scroll-based background transition to white at footer */
let tick = false;
window.addEventListener("scroll", () => {
  if (!tick) {
    window.requestAnimationFrame(() => {
      updateBackgroundOnScroll();
      tick = false;
    });
    tick = true;
  }
}, { passive: true });

// ============================================
// REGISTRATION MODAL & GOOGLE SHEETS INTEGRATION
// ============================================

// 👉 Replace with your deployed Google Apps Script Web App URL


// DOM elements
const registerBtn = document.getElementById("registerBtn");
const modalOverlay = document.getElementById("modalOverlay");
const closeBtn = document.getElementById("closeBtn");
const registrationForm = document.getElementById("registrationForm");
const successOverlay = document.getElementById("successOverlay");
const errorOverlay = document.getElementById("errorOverlay");
const successCloseBtn = document.getElementById("successCloseBtn");
const errorCloseBtn = document.getElementById("errorCloseBtn");
const submitBtn = document.querySelector(".modal-submit-btn");

// =====================
// Modal Open / Close Logic
// =====================

registerBtn.addEventListener("click", () => {
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// Success & Error modal close handlers
successCloseBtn.addEventListener("click", () => {
  successOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

errorCloseBtn.addEventListener("click", () => {
  errorOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

successOverlay.addEventListener("click", (e) => {
  if (e.target === successOverlay) {
    successOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

errorOverlay.addEventListener("click", (e) => {
  if (e.target === errorOverlay) {
    errorOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// =====================
// Form Submission Logic
// =====================
registrationForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = "Registering...";

  const data = {
    fullName: document.getElementById("fullName").value,
    enrollment: document.getElementById("enrollment").value,
    email: document.getElementById("email").value,
  };

  const scriptURL = "https://sheetdb.io/api/v1/z3n3wo5sx797"; // your unique endpoint place small z

  try {
    const res = await fetch(scriptURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: data }),
    });

    if (res.ok) {
      showSuccessModal(data.fullName);
    } else {
      showErrorModal("Failed to submit data.");
    }
  } catch (err) {
    console.error(err);
    showErrorModal("Network or connection error.");
  }
});


// =====================
// Success / Error Modals
// =====================

function showSuccessModal(fullName) {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "hidden";

  const successMessage = document.getElementById("successMessage");
  successMessage.textContent = `Thank you, ${fullName}! Your registration was successful.`;

  successOverlay.classList.add("active");
  registrationForm.reset();
}

function showErrorModal(message) {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "hidden";

  const errorMessage = document.getElementById("errorMessage");
  errorMessage.textContent = message;

  errorOverlay.classList.add("active");
}


// Pause Spline when Off-Screen

const spline = document.querySelector('spline-viewer');
const splineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      spline.play(); // Or leave default
    } else {
      spline.pause(); // Stops the 3D engine from drawing
    }
  });
}, { threshold: 0.1 });

splineObserver.observe(document.getElementById('home'));

     
// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  initCarousel()
})



