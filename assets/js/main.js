var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: ".swiper-btn-next",
    prevEl: ".swiper-btn-prev",
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});

const resultsSwiper = new Swiper(".results-swiper", {
  loop: true,
  pagination: {
    el: ".results-swiper .swiper-pagination",
    clickable: true
  },
  navigation: {
    nextEl: ".results-swiper .swiper-btn-next",
    prevEl: ".results-swiper .swiper-btn-prev"
  },
  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 0
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 20

    }
  },
  spaceBetween: 20
});
