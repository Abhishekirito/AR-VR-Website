// ============================================
// TEAM DATA
// ============================================

const teamMembers = [
  {
    id: 1,
    name: "Priya Patel",
    role: "Vice President",
    description: "Passionate about AR development and user experience design",
    initials: "PP",
    avatarGradient: "bg-gradient-to-br from-blue-400 to-purple-500",
  },
  {
    id: 2,
    name: "Rohan Kumar",
    role: "Technical Head",
    description: "VR developer with expertise in Unity and Unreal Engine",
    initials: "RK",
    avatarGradient: "bg-gradient-to-br from-blue-500 to-purple-600",
  },
  {
    id: 3,
    name: "Ananya Singh",
    role: "Events Coordinator",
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
// CAROUSEL FUNCTIONALITY
// ============================================

let currentIndex = 0
let isScrolling = false

const carouselContainer = document.getElementById("carouselContainer")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
const indicatorsContainer = document.getElementById("indicators")

// Initialize carousel
function initCarousel() {
  renderTeamMembers()
  renderIndicators()
}

function renderTeamMembers() {
  carouselContainer.innerHTML = ""

  // Show 3 members: previous, current, next
  for (let i = -1; i < 2; i++) {
    const index = (currentIndex + i + teamMembers.length) % teamMembers.length
    const member = teamMembers[index]
    const position = i

    const memberEl = createTeamMemberElement(member, position)
    carouselContainer.appendChild(memberEl)
  }
}

function createTeamMemberElement(member, position) {
  const div = document.createElement("div")
  div.className = `team-member ${position === 0 ? "center" : "side"}`

  div.innerHTML = `
        <div class="glossy-card team-card">
            <div class="team-avatar ${member.avatarGradient}">
                ${member.initials}
            </div>
            <h3 class="team-name">${member.name}</h3>
            <div class="team-role">${member.role}</div>
            <p class="team-description">${member.description}</p>
            <div class="team-socials">
                <button class="social-btn linkedin" title="LinkedIn">in</button>
                <button class="social-btn dribbble" title="Dribbble">🎨</button>
                <button class="social-btn mail" title="Email">✉</button>
            </div>
        </div>
    `

  return div
}

function renderIndicators() {
  indicatorsContainer.innerHTML = ""

  teamMembers.forEach((_, index) => {
    const btn = document.createElement("button")
    btn.className = `indicator ${index === currentIndex ? "active" : ""}`
    btn.addEventListener("click", () => goToMember(index))
    indicatorsContainer.appendChild(btn)
  })
}

/* Updated carousel animation with smooth horizontal scroll effect */
function smoothScroll(direction) {
  if (isScrolling) return

  isScrolling = true

  const newIndex =
    direction === "next"
      ? (currentIndex + 1) % teamMembers.length
      : (currentIndex - 1 + teamMembers.length) % teamMembers.length

  animateToIndex(currentIndex, newIndex, direction)
}

function animateToIndex(start, target, direction) {
  const duration = 700 // milliseconds
  const startTime = Date.now()

  const animate = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)

    // Easing function: cubic-bezier(0.34, 1.56, 0.64, 1) for smooth scroll
    const easeOutElastic = (t) => {
      const c5 = (2 * Math.PI) / 4.5
      return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c5) + 1
    }

    const easedProgress = easeOutElastic(progress)
    const currentValue = start + (target - start) * easedProgress
    currentIndex = Math.round(currentValue)

    renderTeamMembers()
    renderIndicators()

    if (progress < 1) {
      requestAnimationFrame(animate)
    } else {
      currentIndex = target
      isScrolling = false
      renderTeamMembers()
      renderIndicators()
    }
  }

  requestAnimationFrame(animate)
}

function goToMember(index) {
  if (index !== currentIndex && !isScrolling) {
    const direction = index > currentIndex ? "next" : "prev"
    animateToIndex(currentIndex, index, direction)
  }
}

prevBtn.addEventListener("click", () => smoothScroll("prev"))
nextBtn.addEventListener("click", () => smoothScroll("next"))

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
function updateBackgroundOnScroll() {
  const footer = document.querySelector(".footer")
  const body = document.body

  if (!footer) return

  const footerRect = footer.getBoundingClientRect()
  const windowHeight = window.innerHeight

  // Calculate how close we are to the footer (0 to 1)
  const distanceToFooter = footerRect.top - windowHeight
  const scrollProgress = Math.max(0, Math.min(1, 1 - distanceToFooter / windowHeight))

  // Transition background from gradient to white
  if (scrollProgress > 0) {
    const gradientStart = `radial-gradient(circle at 0% 100%, #00d4ff 0%, #0066ff 20%, #6600ff 40%, #1a0033 60%, #000000 100%)`
    const whiteGradient = `radial-gradient(circle at 0% 100%, #ffffff 0%, #ffffff 100%)`

    

    // Simpler approach: adjust the background color based on scroll
    body.style.backgroundImage = `radial-gradient(circle at 0% 100%, 
      hsl(186, 100%, ${50 - scrollProgress * 50}%), 
      hsl(217, 100%, ${33 - scrollProgress * 33}%), 
      hsl(270, 100%, ${40 - scrollProgress * 40}%), 
      hsl(270, 100%, ${10 - scrollProgress * 10}%), 
      hsl(0, 0%, ${scrollProgress * 100}%))`
  }
}

window.addEventListener("scroll", updateBackgroundOnScroll, { passive: true })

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
//will be putoong the api at project completion
  const scriptURL = "https://sheetdb.io/api/v1/XXXXXXX"; // your unique endpoint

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



// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  initCarousel()
})




