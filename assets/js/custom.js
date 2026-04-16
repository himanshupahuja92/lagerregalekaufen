document.addEventListener("DOMContentLoaded", function () {
    new Swiper(".heroSwiper", {
        loop: true,
        effect: "fade",
        speed: 1000,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        }
    });
});

// Add an event listener to track scrolling
window.addEventListener("scroll", function () {
	var navbar = document.querySelector(".navbar");
	// Add the 'scrolled' class if user scrolls down 50px or more
	if (window.scrollY > 10) {
		navbar.classList.add("scrolled");
	} else {
		navbar.classList.remove("scrolled");
	}
});


// Slider 1
const swiper1 = new Swiper(".js-historySwiper1", {

  slidesPerView: 3.2,
  spaceBetween: 30,

  navigation: {
    nextEl: ".history-next1",
    prevEl: ".history-prev1",
  },

  breakpoints: {
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    992: { slidesPerView: 3.2 }
  },

  on: {
    init: function () {
      updateProgress(this);
    },
    slideChange: function () {
      updateProgress(this);
    }
  }

});


// Slider 2
const swiper2 = new Swiper(".js-historySwiper2", {

  slidesPerView: 3.2,
  spaceBetween: 30,

  navigation: {
    nextEl: ".history-next2",
    prevEl: ".history-prev2",
  },

  breakpoints: {
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    992: { slidesPerView: 3.2 }
  },

  on: {
    init: function () {
      updateProgress(this);
    },
    slideChange: function () {
      updateProgress(this);
    }
  }

});


function updateProgress(swiper) {
  const section = swiper.el.closest(".history-section");
  const progressLine = section.querySelector(".progress-line");

  let totalSlides = swiper.slides.length;
  let slidesPerView = swiper.params.slidesPerView;

  let currentIndex = swiper.activeIndex;

  let visibleProgress = currentIndex + slidesPerView;

  let progress = (visibleProgress / totalSlides) * 100;

  if (progress > 100) progress = 100;

  progressLine.style.width = progress + "%";
}


// ✅ INNER IMAGE SWIPERS (AUTO + FADE)
const innerSwipers = document.querySelectorAll(".innerSwiper");

innerSwipers.forEach((el) => {
  new Swiper(el, {
    slidesPerView: 1,
    loop: true,

    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },

    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },

    speed: 600,

    nested: true,
    touchStartPreventDefault: false,

    pagination: {
      el: el.querySelector(".inner-pagination"),
      clickable: true,
    },
  });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();

      const headerHeight = document.querySelector('#mainNavbar')?.offsetHeight || 100;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // 👉 Offcanvas close after click (mobile)
      const offcanvasElement = document.getElementById('offcanvasNavbar');
      const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);

      if (offcanvas) {
        offcanvas.hide();
      }
    }
  });
});


document.addEventListener("DOMContentLoaded", function () {

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu-items .nav-link");

  function activateMenu() {
    let scrollY = window.pageYOffset;
    let foundActive = false;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150;
      const sectionId = current.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {

        navLinks.forEach(link => {
          link.classList.remove("active");

          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
            foundActive = true;
          }
        });

      }
    });

    if (!foundActive) {
      navLinks.forEach(link => link.classList.remove("active"));
    }
  }

  window.addEventListener("scroll", activateMenu);

});

new WOW().init();

function openPDF(url) {
  document.getElementById("pdfViewer").src = url;
  document.getElementById("pdfModal").style.display = "block";
}

function closePDF() {
  document.getElementById("pdfModal").style.display = "none";
  document.getElementById("pdfViewer").src = "";
}