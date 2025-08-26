document.addEventListener("DOMContentLoaded", function () {
  const loadingMessage = document.getElementById("loadingMessage");
  const errorMessage = document.getElementById("errorMessage");
  const sliderContent = document.getElementById("sliderContent");
  const swiperWrapper = document.querySelector(".swiper-wrapper");
  const sliderList = document.querySelector(".slider__list");
  const sliderLinks = document.querySelectorAll(".slider__link");
  const navigationRounds = document.querySelectorAll(".slider__navigation-round");
  const prevBtn = document.querySelector(".slider__navigation-btn--prev");
  const nextBtn = document.querySelector(".slider__navigation-btn--next");

  let currentSlideIndex = 0;
  let projectsData = [];
  let swiper;

  async function loadData() {
    try {
      loadingMessage.style.display = "block";
      const response = await fetch("./data/data.json");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      projectsData = await response.json();
      createSlides();
      updateProjectInfo(0);
      loadingMessage.style.display = "none";
      sliderContent.style.display = "flex";
      initSwiper();
      setupArrowNavigation();
    } catch (error) {
      loadingMessage.style.display = "none";
      errorMessage.style.display = "block";
      console.error("Ошибка при загрузке данных:", error);
    }
  }

  function createSlides() {
    projectsData.forEach((project) => {
      const slide = document.createElement("div");
      slide.className = "slider__item-swiper swiper-slide";
      slide.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="slider__image">
            `;
      swiperWrapper.appendChild(slide);
    });
  }

  function updateProjectInfo(index) {
    const project = projectsData[index];

    sliderList.innerHTML = `
            <li class="slider__item">
                <span class="slider__top-text">City:</span>
                <span class="slider__bottom-text">${project.city.replace("\n", "<br>")}</span>
            </li>
            <li class="slider__item">
                <span class="slider__top-text">Apartment area:</span>
                <span class="slider__bottom-text">${project.area}</span>
            </li>
            <li class="slider__item">
                <span class="slider__top-text">Repair time:</span>
                <span class="slider__bottom-text">${project.time}</span>
            </li>
            <li class="slider__item">
                <span class="slider__top-text">Repair Cost:</span>
                <span class="slider__bottom-text">${project.cost}</span>
            </li>
        `;

    sliderLinks.forEach((link, i) => {
      link.classList.toggle("slider__link--active", i === index);
    });

    navigationRounds.forEach((round, i) => {
      round.classList.toggle("slider__navigation-round--active", i === index);
    });

    currentSlideIndex = index;
  }

  function initSwiper() {
    swiper = new Swiper(".swiper", {
      navigation: {
        nextEl: ".slider__navigation-btn--next",
        prevEl: ".slider__navigation-btn--prev",
      },
      loop: true,
      on: {
        slideChange: function () {
          updateProjectInfo(this.realIndex);
        },
      },
    });

    navigationRounds.forEach((round, index) => {
      round.addEventListener("click", () => {
        swiper.slideTo(index);
      });
    });

    sliderLinks.forEach((link, index) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        swiper.slideTo(index);
      });
    });
  }

  function setupArrowNavigation() {
    prevBtn.addEventListener("click", goToPreviousSlide);
    nextBtn.addEventListener("click", goToNextSlide);
  }

  function goToPreviousSlide() {
    swiper.slidePrev();
  }

  function goToNextSlide() {
    swiper.slideNext();
  }

  loadData();
});