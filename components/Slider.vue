<script setup>
  import { register } from "swiper/element/bundle";
  import products from "../data/viewed-products.json";
  register();

  const swiperInstance = ref(null);
  const activeSlide = ref(0);
  const slidesPerGroup = ref(4);
  const pageNumber = ref(1);
  const maxPageNumber = Math.ceil(products.length / slidesPerGroup.value);

  onMounted(() => {
    const swiperEl = document.querySelector("swiper-container");
    swiperInstance.value = swiperEl.swiper;

    swiperEl.addEventListener("slidechange", (e) => {
      activeSlide.value = e.detail[0].activeIndex;
      console.log(e.detail[0]);
    });
  });


  const slideNext = () => {
    if (swiperInstance.value) {
      swiperInstance.value.slideNext();
    }
    if(pageNumber.value == maxPageNumber) {
      return;
    }
    pageNumber.value += 1;
  };

  const slidePrev = () => {
    if (swiperInstance.value) {
      swiperInstance.value.slidePrev();
    }
    if(pageNumber.value == 1) {
      return;
    }
    pageNumber.value -= 1;
  };
</script>

<template>
  <swiper-container
    slides-per-view="4"
    :slides-per-group="slidesPerGroup"
    speed="500"
    css-mode="true"
    auto-height="true"
    space-between="20"
  >
    <swiper-slide
      v-for="product in products"
      :key="product.id"
    >
      <ProductCard
        :image="product.image"
        :name="product.name"
        :description="product.description"
        :min-price-rub="product.minPriceRub"
        :max-price-rub="product.maxPriceRub"
        :min-price-eur="product.minPriceEur"
        :max-price-eur="product.maxPriceEur"
      />
    </swiper-slide>
  </swiper-container>
  <div class="navigation">
    <button class="custom-prev slider__button" @click="slidePrev">
      <img src="/public/prev-icon.svg" alt="Предыдущий слайд">
    </button>
    <div class="pagination">
      <span class="pagination__current">{{ pageNumber }}</span>&nbsp;&nbsp;/&nbsp;&nbsp;<span class="pagination__max">{{ maxPageNumber }}</span>
    </div>
    <button class="custom-next slider__button" @click="slideNext">
      <img src="/public/next-icon.svg" alt="Следующий слайд">
    </button>
  </div>
</template>

<style>
@import 'swiper/swiper-bundle.css';

.navigation {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 20px;
}

.pagination,
.pagination__max {
  font-size: 18px;
  color: var(--gray)
}

.pagination__current {
  font-weight: 500;
  font-size: 24px;
  line-height: 150%;
  color: #212121;
}

.slider__button {
  width: 50px;
  height: 50px;
  display: grid;
  place-items: center;
  border-radius: 100%;
  background: var(--gray-dark);
  border: none;
  transition: background 0.3s;
}

.slider__button:hover {
  background: var(--gray-dark-hover);
}
</style>