let swiperCards = new Swiper(".swiper-1", {
  loop: false,
  spaceBetween: 10,
  grabCursor: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    prevEl: ".swiper-button-next-1",
    nextEl: ".swiper-button-prev-1",
  },

  autoplay: {
    delay: 2000, 
    disableOnInteraction: false, 
  },

slidesPerView: 'auto',
  spaceBetween: 10,

});

let swiperCards2 = new Swiper(".swiper-2", {
  loop: true,
  spaceBetween: 10,
  grabCursor: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    prevEl: ".swiper-button-next-2",
    nextEl: ".swiper-button-prev-2",
  },

  autoplay: {
    delay: 2000, 
    disableOnInteraction: false, 
  },

slidesPerView: 'auto',
  spaceBetween: 10,

});

let swiperCards3 = new Swiper(".swiper-3", {
  loop: true,
  spaceBetween: 10,
  grabCursor: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    prevEl: ".swiper-button-next-3",
    nextEl: ".swiper-button-prev-3",
  },

  autoplay: {
    delay: 2000, 
    disableOnInteraction: false, 
  },

slidesPerView: 'auto',
  spaceBetween: 10,

});
let swiperCardsCustomer = new Swiper(".swiper-customer", {
  loop: true,
  spaceBetween: 10,
  grabCursor: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    prevEl: ".swiper-button-next-customer",
    nextEl: ".swiper-button-prev-customer",
  },

  autoplay: {
    delay: 2000, 
    disableOnInteraction: false, 
  },

  breakpoints: {
    400: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    968: {
      slidesPerView: 3,
      spaceBetween: 10,
    },
    1520: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
  },
});
