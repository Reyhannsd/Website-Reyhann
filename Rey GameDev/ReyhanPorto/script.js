// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Change icon based on menu state
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// Animate skill bars on scroll
const skillCards = document.querySelectorAll('.skill-card');
const certCards = document.querySelectorAll('.cert-card');
const sections = document.querySelectorAll('section');
const navLinksItems = document.querySelectorAll('.nav-links a');

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

// Create an Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            entry.target.classList.remove('fade-out');
        } else {
            entry.target.classList.add('fade-out');
            entry.target.classList.remove('fade-in');
        }
    });
}, observerOptions);

// Observe all sections for fade-in and fade-out animation
sections.forEach(section => {
    observer.observe(section);
});

// Observe the Skills and Certificates sections for fade-in and fade-out animation
const skillsSection = document.querySelector('#skills');
const certSection = document.querySelector('#certificates');

observer.observe(skillsSection);
observer.observe(certSection);

// Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinksItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Trigger animations for nav and hero sections
    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('fade-in');
            element.style.opacity = 1;
        }, index * 300);
    });

    // Trigger animations for skill and cert cards
    setTimeout(() => {
        skillCards.forEach(card => {
            card.style.opacity = 1;
        });
        certCards.forEach(card => {
            card.style.opacity = 1;
        });
    }, 500);

    // Trigger fade-in animation for profile photo
    const profilePhoto = document.querySelector('.profile-photo img');
    if (profilePhoto) {
        profilePhoto.classList.add('fade-in');
    }

    // Trigger fade-in animation for contact buttons
    const contactButtons = document.querySelectorAll('.contact-btn');
    contactButtons.forEach((button, index) => {
        setTimeout(() => {
            button.classList.add('fade-in');
        }, index * 300);
    });
});

// Navbar hide/show on scroll
let lastScrollTop = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop) {
        navbar.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
    }
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// Add click event to profile image for rotation
const profileImage = document.querySelector('.profile-photo img');
if (profileImage) {
    profileImage.addEventListener('click', () => {
        profileImage.classList.add('rotate');
        setTimeout(() => {
            profileImage.classList.remove('rotate');
        }, 600);
    });
}

// Observe the About Me section for fade-in and fade-out animation
const aboutSection = document.querySelector('#about');

// Create an Intersection Observer for the About Me section
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            entry.target.classList.remove('fade-out');
        } else {
            entry.target.classList.add('fade-out');
            entry.target.classList.remove('fade-in');
        }
    });
}, observerOptions);

// Observe the About Me section
if (aboutSection) {
    aboutObserver.observe(aboutSection);
}

// Smooth scroll effect
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = { x: 50, y: 50, size: 30, speed: 3 };
let coin = { x: 200, y: 150, size: 15 };
let score = 0;

let keys = {}; // 🔹 untuk menampung tombol yang ditekan

// Gambar player
function drawPlayer() {
  ctx.fillStyle = "magenta";
  ctx.shadowColor = "magenta";
  ctx.shadowBlur = 20;
  ctx.fillRect(player.x, player.y, player.size, player.size);
  ctx.shadowBlur = 0;
}

// Gambar coin
function drawCoin() {
  ctx.beginPath();
  ctx.arc(coin.x, coin.y, coin.size, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.shadowColor = "yellow";
  ctx.shadowBlur = 20;
  ctx.fill();
  ctx.closePath();
  ctx.shadowBlur = 0;
}

// Update layar
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 🔹 Gerakan berdasarkan tombol yang ditekan
  if (keys["w"]) player.y -= player.speed;
  if (keys["s"]) player.y += player.speed;
  if (keys["a"]) player.x -= player.speed;
  if (keys["d"]) player.x += player.speed;

  // batas canvas
  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;
  if (player.x + player.size > canvas.width) player.x = canvas.width - player.size;
  if (player.y + player.size > canvas.height) player.y = canvas.height - player.size;

  drawPlayer();
  drawCoin();

  // cek tabrakan dengan coin
  if (
    player.x < coin.x + coin.size &&
    player.x + player.size > coin.x - coin.size &&
    player.y < coin.y + coin.size &&
    player.y + player.size > coin.y - coin.size
  ) {
    score++;
    document.getElementById("score").innerText = "Score: " + score;
    // coin muncul acak
    coin.x = Math.random() * (canvas.width - 40) + 20;
    coin.y = Math.random() * (canvas.height - 40) + 20;
  }

  requestAnimationFrame(update);
}

// 🔹 Deteksi tombol ditekan / dilepas
document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});
document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

update();
