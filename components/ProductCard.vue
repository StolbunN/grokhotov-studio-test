<script setup lang="ts">
interface ProductCardProps {
  image: string
  name: string,
  description: string,
  minPriceRub: number,
  maxPriceRub: number,
  minPriceEur: number,
  maxPriceEur: number
}

defineProps<ProductCardProps>();
</script>

<template>
  <div class="product-card">
    <div class="product-card__img">
      <img :src="image" :alt="name">
    </div>
    <h2 class="product-card__name">{{ name }}</h2>
    <div class="product-card__description">{{ description }}</div>
    <div class="product-card__price-rub">
      {{ minPriceRub }} ₽ - {{ maxPriceRub }} ₽
    </div>
    <div class="product-card__price-eur">
      {{ minPriceEur }} € - {{ maxPriceEur }} €
    </div>
    <Button class="product-card__button">Подробнее</Button>
  </div>
</template>

<style scoped>
  .product-card {
    background: var(--bg-section);
    padding: 25px;
    border-radius: 5px;
    min-height: 500px;
    display: flex;
    flex-direction: column;
  }

  .product-card__img {
    width: 245px;
    height: 245px;
    margin-bottom: 5px;
  }

  .product-card__img img {
    width: 100%;
    object-fit: cover;
  }

  .product-card__name {
    font-weight: 700;
    font-size: 22px;
    line-height: 121%;
    margin-bottom: 10px;
  }

  .product-card__description {
    line-height: 145%;
  }

  .product-card__price-rub {
    font-family: var(--second-family);
    font-weight: 500;
    font-size: 22px;
    line-height: 130%;
    margin-bottom: 5px;
    margin-top: auto;
  }

  .product-card__price-eur {
    font-size: 16px;
    line-height: 145%;
    color: var(--gray);
    margin-bottom: 20px;
  }

  .product-card__button {
    width: 100%;
  }
</style>