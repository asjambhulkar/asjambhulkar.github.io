document.addEventListener('DOMContentLoaded', function () {
  // ===== Menu Toggle for Small Screens =====
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('nav-open');
      menuToggle.textContent = navLinks.classList.contains('nav-open') ? '✖' : '☰';
    });

    // Close menu on link click (mobile)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('nav-open');
        menuToggle.textContent = '☰';
      });
    });
  }

  // ===== Smooth Scroll =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== Scroll Reveal Animation =====
  const revealElements = document.querySelectorAll('.panel, .hero-inner, .skills-grid, .projects-grid, .contact-form');
  const revealOnScroll = () => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add('visible');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // Function to start slideshow for a given image element and image list
function startSlideshow(imgElement, images) {
  let index = 0;
  setInterval(() => {
    index = (index + 1) % images.length;
    imgElement.src = images[index].trim();
  }, 3000); // 3 seconds interval
}

// Slideshow for project cards
document.querySelectorAll('.project-card').forEach(card => {
  const imgElement = card.querySelector('img');
  const images = card.dataset.images.split(',');
  if (images.length > 1) {
    startSlideshow(imgElement, images);
  }
});

// Modal functionality
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalImg = document.getElementById('modalImg');
const modalDesc = document.getElementById('modalDesc');
const sourceLink = document.getElementById('sourceLink');
const demoLink = document.getElementById('demoLink');
let modalImages = [];
let modalIndex = 0;
let modalInterval;

document.querySelectorAll('.open-project').forEach(button => {
  button.addEventListener('click', () => {
    modalTitle.textContent = button.dataset.title;
    modalDesc.innerHTML = button.dataset.desc;
    sourceLink.href = button.dataset.source;
    demoLink.href = button.dataset.demo;

    modalImages = button.dataset.images.split(',');
    modalIndex = 0;
    modalImg.src = modalImages[modalIndex].trim();

    // Clear previous interval if any
    clearInterval(modalInterval);
    if (modalImages.length > 1) {
      modalInterval = setInterval(() => {
        modalIndex = (modalIndex + 1) % modalImages.length;
        modalImg.src = modalImages[modalIndex].trim();
      }, 3000);
    }

    modal.setAttribute('aria-hidden', 'false');
    // modal.style.display = 'block';
  });
});

// Close modal
  modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal') || e.target.classList.contains('modal-close')) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });

document.querySelector('#resume-link-1').addEventListener("click", () => {
    window.open("https://drive.google.com/file/d/1ghwBB3FxMA0BcvvLdr6lstLn3H-m8CIj/view?usp=sharing", "_blank");
})


  // ===== Contact Form Success Message =====
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Create success toast
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = '✅ Thanks! Your message was sent (demo mode)';
      document.body.appendChild(toast);
      
      setTimeout(() => toast.classList.add('show'), 50);
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
      }, 2500);

      form.reset();
    });
  }


// Resume download tracking + display
const resumeLink = document.querySelector('#resume-link-1');
const countDisplay = document.getElementById('downloadCount');
const downloadCountKey = 'resumeDownloadCount';

// Get current count or set to 0
let downloadCount = parseInt(localStorage.getItem(downloadCountKey)) || 0;
countDisplay.textContent = `Downloaded ${downloadCount} times`;

// On click, increase count and update
resumeLink.addEventListener("click", () => {
  downloadCount++;
  localStorage.setItem(downloadCountKey, downloadCount);
  countDisplay.textContent = `Downloaded ${downloadCount} times`;

  // Open the Google Drive link
  window.open(
    "https://drive.google.com/file/d/1ghwBB3FxMA0BcvvLdr6lstLn3H-m8CIj/view?usp=sharing",
    "_blank"
  );
});


// Visitor count
const visitCountKey = 'portfolioVisitCount';
let visitCount = parseInt(localStorage.getItem(visitCountKey)) || 0;
visitCount++;
localStorage.setItem(visitCountKey, visitCount);
console.log(`Portfolio visited ${visitCount} times`);

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('light-theme');
  themeToggle.textContent = document.documentElement.classList.contains('light-theme') ? '🌞' : '🌙';
});

// Theme toggle with switch
const themeCheckbox = document.getElementById('themeToggle');

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
  document.documentElement.classList.add('light-theme');
  themeCheckbox.checked = true;
}

themeCheckbox.addEventListener('change', () => {
  if (themeCheckbox.checked) {
    document.documentElement.classList.add('light-theme');
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.classList.remove('light-theme');
    localStorage.setItem('theme', 'dark');
  }
});


document.getElementById('visitCounter').textContent =
  `Visits: ${visitCount}`;

});
