const btn = document.getElementById("readMoreBtn");
const text = document.getElementById("moreText");

btn.addEventListener("click", (e) => {
  e.preventDefault();

  text.classList.toggle("hidden");

  btn.textContent = text.classList.contains("hidden") ? "بیشتر" : "کمتر";
});

const carousel = document.querySelector("#mainCarousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll(".carousel-item")];
  const dots = [...document.querySelectorAll("#carouselPagination button")];

  let currentSlide = 0;
  let autoplay = null;
  let scrollTimer = null;

  const autoplayDelay = 3000;

  // Update pagination appearance
  function updatePagination(index) {
    currentSlide = index;

    dots.forEach((dot, i) => {
      const active = i === index;

      dot.classList.toggle("w-[25px]", active);
      dot.classList.toggle("w-[10px]", !active);

      dot.classList.add("border-black");
      dot.classList.remove("border-white");

      dot.classList.toggle("bg-white", active);
      dot.classList.toggle("bg-black/50", !active);
    });
  }

  // Go to selected slide
  function goToSlide(index) {
    currentSlide = index;

    carousel.scrollTo({
      left: slides[index].offsetLeft - slides[0].offsetLeft,
      behavior: "smooth",
    });

    updatePagination(index);
  }

  // Detect current slide based on its actual position
  function detectActiveSlide() {
    const carouselRect = carousel.getBoundingClientRect();

    let closestIndex = 0;
    let minDistance = Infinity;

    slides.forEach((slide, index) => {
      const slideRect = slide.getBoundingClientRect();

      const distance = Math.abs(slideRect.left - carouselRect.left);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    updatePagination(closestIndex);
  }

  // Sync pagination when scrolling
  carousel.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);

    scrollTimer = setTimeout(() => {
      detectActiveSlide();
    }, 3000);
  });

  // Next slide
  function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    goToSlide(nextIndex);
  }

  // Autoplay
  function stopAutoplay() {
    clearInterval(autoplay);
  }

  function startAutoplay() {
    stopAutoplay();

    autoplay = setInterval(() => {
      nextSlide();
    }, autoplayDelay);
  }

  // Pagination click
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToSlide(index);
      startAutoplay();
    });
  });

  // Pause on hover
  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);

  // Pause while touching
  carousel.addEventListener("touchstart", stopAutoplay, {
    passive: true,
  });

  carousel.addEventListener("touchend", startAutoplay, {
    passive: true,
  });

  // Initial setup
  updatePagination(0);
  startAutoplay();
}
const items = document.querySelectorAll(".item");

items.forEach((item) => {
  item.addEventListener("click", () => {
    // حذف استایل از همه دکمه‌ها
    items.forEach((btn) => {
      btn.classList.remove("bg-green400");
      btn.classList.add("bg-white");

      const text = btn.querySelector("span");

      if (text) {
        text.classList.remove("text-white");
        text.classList.add("text-black");
      }
    });

    // فعال کردن دکمه انتخاب‌شده
    item.classList.remove("bg-white");
    item.classList.add("bg-green400");

    const text = item.querySelector("span");

    if (text) {
      text.classList.remove("text-black");
      text.classList.add("text-white");
    }
  });
});

// swiper haye main
const swiperConfigs = [
  ".mySwiper-line-1-tablet",
  ".mySwiper-line-6-tablet",
  ".mySwiper-line-2",
  ".mySwiper-line-3",
  ".mySwiper-line-4",
  ".mySwiper-line-7",
  ".mySwiper-line-8",
  ".mySwiper-line-9",
  ".mySwiper-line-10",
  ".mySwiper-line-11",
];

swiperConfigs.forEach((selector) => {
  const swiperElement = document.querySelector(selector);

  if (!swiperElement) return;

  // والد مشترک اسلایدر و دکمه‌ها
  const parent = swiperElement.parentElement;

  const nextButton = parent.querySelector(".swiper-button-next");
  const prevButton = parent.querySelector(".swiper-button-prev");

  new Swiper(swiperElement, {
    slidesPerView:
      selector === ".mySwiper-line-1-tablet"
        ? 2
        : selector === ".mySwiper-line-11"
          ? 4
          : 5,

    spaceBetween: 15,
    loop: false,

    breakpoints: {
      // mobile
      360: {
        slidesPerView:
          selector === ".mySwiper-line-3"
            ? 3.6
            : selector === ".mySwiper-line-1-tablet"
              ? 1.9
              : selector === ".mySwiper-line-11"
                ? 1.3
                : 2,

        slidesOffsetAfter: 24,
        slidesOffsetBefore: 24,
      },
      // Tablet
      768: {
        slidesPerView:
          selector === ".mySwiper-line-3"
            ? 5.5
            : selector === ".mySwiper-line-1-tablet"
              ? 2.3
              : selector === ".mySwiper-line-11"
                ? 3.2
                : 4,

        slidesOffsetAfter: 28,
        slidesOffsetBefore: 28,
      },

      // Laptop
      1024: {
        slidesPerView:
          selector === ".mySwiper-line-3"
            ? swiperElement.querySelectorAll(".swiper-slide").length
            : selector === ".mySwiper-line-1-tablet"
              ? 2
              : selector === ".mySwiper-line-11"
                ? 4
                : 5,
      },
    },

    navigation: {
      nextEl: nextButton,
      prevEl: prevButton,
    },
  });
});

// swiper menu
// mega menu carousels
const brandCarousels = document.querySelectorAll(".brandCarousel");

brandCarousels.forEach((carousel) => {
  const originalItems = [...carousel.querySelectorAll(".carousel-item")];

  // فقط کاروسل‌هایی که حداقل 4 کارت دارند
  if (originalItems.length < 4) return;

  // کپی کارت‌ها برای حرکت بی‌نهایت
  originalItems.forEach((item) => {
    carousel.appendChild(item.cloneNode(true));
  });

  let position = 0;
  let isPaused = false;

  const speed = 1;

  function animate() {
    if (!isPaused) {
      position += speed;

      const loopWidth = carousel.scrollWidth / 2;

      if (position >= loopWidth) {
        position = 0;
      }

      carousel.scrollLeft = position;
    }

    requestAnimationFrame(animate);
  }

  animate();

  // توقف هنگام هاور
  carousel.addEventListener("mouseenter", () => {
    isPaused = true;
  });

  carousel.addEventListener("mouseleave", () => {
    isPaused = false;
  });
});

// menuuuuuuuuuuu
// mega menu
const mega = document.querySelector(".megamenu");

if (mega) {
  const items = mega.querySelectorAll("[data-menu]");
  const lefts = mega.querySelectorAll("[data-left]");
  const subs = mega.querySelectorAll("[data-sub]");

  function activate(key) {
    items.forEach((li) =>
      li.classList.toggle("is-active", li.dataset.menu === key),
    );
    lefts.forEach((p) => p.classList.toggle("hidden", p.dataset.left !== key));
    subs.forEach((p) => p.classList.toggle("hidden", p.dataset.sub !== key));
  }

  items.forEach((li) =>
    li.addEventListener("click", () => activate(li.dataset.menu)),
  );

  // پیش‌فرض: آیتم اول فعال باشه
  if (items[0]) activate(items[0].dataset.menu);
}

// footer read more tablet
// const readMoreBtn = document.getElementById("tabletReadMoreBtn");
// const moreText = document.getElementById("tabletMoreText");
// const introText = document.getElementById("tabletIntroText");
// const readMoreText = document.getElementById("tabletReadMoreText");
// const readMoreArrow = document.getElementById("tabletReadMoreArrow");

// if (readMoreBtn && moreText && introText) {
//   let isExpanded = false;

//   moreText.style.maxHeight = "0px";
//   moreText.style.opacity = "0";

//   readMoreBtn.addEventListener("click", (e) => {
//     e.preventDefault();

//     if (!isExpanded) {
//       moreText.style.maxHeight = moreText.scrollHeight + "px";
//       moreText.style.opacity = "1";
//       introText.style.opacity = "1";

//       readMoreText.textContent = "کمتر";
//       readMoreArrow.style.transform = "rotate(180deg)";

//       isExpanded = true;
//     } else {
//       moreText.style.maxHeight = moreText.scrollHeight + "px";

//       requestAnimationFrame(() => {
//         moreText.style.maxHeight = "0px";
//         moreText.style.opacity = "0";
//       });

//       introText.style.opacity = "0.3";

//       readMoreText.textContent = "بیشتر";
//       readMoreArrow.style.transform = "rotate(0deg)";

//       isExpanded = false;
//     }
//   });
// }

// footer read more tablet
const readMoreBtn = document.getElementById("tabletReadMoreBtn");
const moreText = document.getElementById("tabletMoreText");
const introText = document.getElementById("tabletIntroText");
const readMoreText = document.getElementById("tabletReadMoreText");
const readMoreArrow = document.getElementById("tabletReadMoreArrow");

if (readMoreBtn && moreText && introText) {
  let isExpanded = false;

  const isTablet = () => {
    return window.innerWidth >= 360 && window.innerWidth <= 1023;
  };

  // نمایش فقط یک خط در حالت بسته
  function updateIntroText() {
    if (isTablet() && !isExpanded) {
      introText.style.display = "-webkit-box";
      introText.style.webkitLineClamp = "1";
      introText.style.webkitBoxOrient = "vertical";
      introText.style.overflow = "hidden";
      introText.style.textOverflow = "ellipsis";
    } else {
      introText.style.display = "";
      introText.style.webkitLineClamp = "";
      introText.style.webkitBoxOrient = "";
      introText.style.overflow = "";
      introText.style.textOverflow = "";
    }
  }

  moreText.style.maxHeight = "0px";
  moreText.style.opacity = "0";

  updateIntroText();

  // هماهنگی با تغییر سایز صفحه
  window.addEventListener("resize", updateIntroText);

  readMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (!isExpanded) {
      moreText.style.maxHeight = moreText.scrollHeight + "px";
      moreText.style.opacity = "1";
      introText.style.opacity = "1";

      isExpanded = true;
      updateIntroText();

      if (readMoreText) {
        readMoreText.textContent = "کمتر";
      }

      if (readMoreArrow) {
        readMoreArrow.style.transform = "rotate(180deg)";
      }
    } else {
      moreText.style.maxHeight = moreText.scrollHeight + "px";

      requestAnimationFrame(() => {
        moreText.style.maxHeight = "0px";
        moreText.style.opacity = "0";
      });

      introText.style.opacity = "0.3";

      isExpanded = false;
      updateIntroText();

      if (readMoreText) {
        readMoreText.textContent = "بیشتر";
      }

      if (readMoreArrow) {
        readMoreArrow.style.transform = "rotate(0deg)";
      }
    }
  });
}
