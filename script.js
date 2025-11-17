// ===== Hero fade-in =====
function revealHeroText() {
  const heroText = document.querySelector('.hero-text');
  if (!heroText) return;

  if (heroText.getBoundingClientRect().top < window.innerHeight - 100) {
    heroText.classList.add('visible');
  }
}

window.addEventListener('load', revealHeroText);
window.addEventListener('scroll', revealHeroText);

// ===== Scroll to Nestora section =====
const scrollDownBtn = document.querySelector('.scroll-down');
if (scrollDownBtn) {
  scrollDownBtn.addEventListener('click', () => {
    const nestoraSection = document.querySelector('#nestora-section');
    if (nestoraSection) {
      nestoraSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// ===== Number Counting Animation (second section) =====
function animateCounters() {
  const counters = document.querySelectorAll('.count');

  counters.forEach(counter => {
    const target = +counter.dataset.target;
    let value = 0;
    const speed = target / 60;

    const update = () => {
      value += speed;
      if (value < target) {
        counter.textContent = Math.floor(value);
        requestAnimationFrame(update);
      } else {
        // add "+" only for 56
        counter.textContent = target + (counter.dataset.target === "56" ? "+" : "");
      }
    };

    update();
  });
}

let started = false;
window.addEventListener('scroll', () => {
  const section = document.querySelector('.nestora-content');
  if (!section) return;

  if (!started && section.getBoundingClientRect().top < window.innerHeight - 150) {
    started = true;
    animateCounters();
  }
});

// ===== FOURTH SECTION: TABS (text only, image stays same) =====
const properties = [
  {
    year: "2024",
    title: "Haig",
    location: "Van buren st quincy,<br>illinois(il), 62301",
    area: "925 Sq.ft",
    bath: "3 Bath",
    bed: "2 Bed",
    price: "$24,458 USD"
  },
  {
    year: "2023",
    title: "Myrtle Pool House",
    location: "405 Green Lake Lane,<br>Miami, Florida",
    area: "1120 Sq.ft",
    bath: "4 Bath",
    bed: "3 Bed",
    price: "$36,900 USD"
  },
  {
    year: "2024",
    title: "Clifton",
    location: "91 Harbor Street,<br>Los Angeles, CA",
    area: "840 Sq.ft",
    bath: "2 Bath",
    bed: "2 Bed",
    price: "$18,200 USD"
  },
  {
    year: "2022",
    title: "Sidney House",
    location: "17 Baker Street,<br>Austin, Texas",
    area: "1230 Sq.ft",
    bath: "5 Bath",
    bed: "4 Bed",
    price: "$49,450 USD"
  },
  {
    year: "2025",
    title: "Sweetman",
    location: "122 Maple Oaks,<br>New York, NY",
    area: "980 Sq.ft",
    bath: "3 Bath",
    bed: "3 Bed",
    price: "$30,050 USD"
  }
];

const tabs = document.querySelectorAll('.tab');

if (tabs.length) {
  const yearEl = document.getElementById('property-year');
  const titleEl = document.getElementById('property-title');
  const locationEl = document.getElementById('property-location');
  const areaEl = document.getElementById('property-area');
  const bathEl = document.getElementById('property-bath');
  const bedEl = document.getElementById('property-bed');
  const priceEl = document.getElementById('property-price');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const i = parseInt(tab.dataset.index, 10);
      const p = properties[i];

      if (!p) return;

      yearEl.textContent = p.year;
      titleEl.textContent = p.title;
      locationEl.innerHTML = p.location;
      areaEl.textContent = p.area;
      bathEl.textContent = p.bath;
      bedEl.textContent = p.bed;
      priceEl.textContent = p.price;
    });
  });
}
// ===== FIFTH SECTION: INFINITE FORWARD LOOP SLIDER =====
const fifthTrack = document.querySelector('.fifth-slider-track');
const fifthSlides = document.querySelectorAll('.fifth-card');
const fifthPrev = document.querySelector('.fifth-arrow.prev');
const fifthNext = document.querySelector('.fifth-arrow.next');

if (fifthTrack && fifthSlides.length && fifthPrev && fifthNext) {
  const GAP_PX = 20;
  
  // Clone all slides and append them for infinite loop
  fifthSlides.forEach(slide => {
    const clone = slide.cloneNode(true);
    fifthTrack.appendChild(clone);
  });
  
  // Clone again for smoother loop
  fifthSlides.forEach(slide => {
    const clone = slide.cloneNode(true);
    fifthTrack.appendChild(clone);
  });

  let currentIndex = 0;
  const originalSlideCount = fifthSlides.length;
  const allSlides = document.querySelectorAll('.fifth-card');

  function getStep() {
    if (!allSlides.length) return 0;
    const cardWidth = allSlides[0].getBoundingClientRect().width;
    return cardWidth + GAP_PX;
  }

  function updateFifthSlider(smooth = true) {
    const step = getStep();
    const offset = currentIndex * step;
    fifthTrack.style.transition = smooth ? 'transform 0.7s ease' : 'none';
    fifthTrack.style.transform = `translateX(-${offset}px)`;
  }

  function goNext() {
    currentIndex++;
    updateFifthSlider(true);
    
    // Reset to start when reaching cloned section
    if (currentIndex >= originalSlideCount * 2) {
      setTimeout(() => {
        currentIndex = originalSlideCount;
        updateFifthSlider(false);
      }, 700);
    }
  }

  // Both arrows move forward
  fifthNext.addEventListener('click', () => {
    goNext();
    resetAuto();
  });

  fifthPrev.addEventListener('click', () => {
    goNext();
    resetAuto();
  });

  // Auto-slide forward every 4 seconds
  let autoTimer = setInterval(goNext, 4000);

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(goNext, 4000);
  }

  window.addEventListener('resize', updateFifthSlider);
  
  // Start at first original slide
  currentIndex = 0;
  updateFifthSlider(false);
}
// ===== SIXTH SECTION: TESTIMONIAL SLIDER =====
const testimonialTrack = document.querySelector('.testimonial-track');
const navDots = document.querySelectorAll('.nav-dot');

if (testimonialTrack && navDots.length) {
  let currentTestimonial = 0;

  function updateTestimonial(index) {
    currentTestimonial = index;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    
    navDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  navDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.dataset.index);
      updateTestimonial(index);
    });
  });

  // Auto-slide every 6 seconds
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % navDots.length;
    updateTestimonial(currentTestimonial);
  }, 6000);
}
// ===== SEVENTH SECTION: ANIMATE LOGOS ON SCROLL =====
const partnerLogos = document.querySelectorAll('.partner-logo');

function animateLogos() {
  const section = document.querySelector('.seventh-section');
  if (!section) return;

  const sectionTop = section.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 100) {
    partnerLogos.forEach(logo => {
      logo.classList.add('animate');
    });
    // Remove listener after animation triggers once
    window.removeEventListener('scroll', animateLogos);
  }
}

window.addEventListener('scroll', animateLogos);
window.addEventListener('load', animateLogos);
// ===== EIGHTH SECTION: FORM SUBMISSION =====
const subscriptionForm = document.querySelector('.subscription-form');

if (subscriptionForm) {
  subscriptionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const budget = document.getElementById('budget').value;
    
    // Here you would typically send this data to your server
    console.log('Subscription:', { email, budget });
    
    // Show success message
    alert('Thank you for subscribing! We will keep you informed about new listings.');
    
    // Reset form
    subscriptionForm.reset();
  });
}

// Action buttons
const buyBtn = document.querySelector('.buy-btn');
const sellBtn = document.querySelector('.sell-btn');

if (buyBtn) {
  buyBtn.addEventListener('click', () => {
    console.log('Buy action clicked');
    // Add your buy action logic here
  });
}

if (sellBtn) {
  sellBtn.addEventListener('click', () => {
    console.log('Sell action clicked');
    // Add your sell action logic here
  });
}