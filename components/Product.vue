<script setup lang="ts">
import type { ProductProps } from "~/interfaces/product-cart.interface";
defineProps<ProductProps>();

const cartStore = useCartStore();
</script>

<template>
  <div class="product" :class="className">
    <div class="product__image">
      <img :src="image" :alt="name">
    </div>
    <div class="product__info">
      <Headling tag="h3">{{ name }}</Headling>
      <div class="product__description">{{ description }}</div>
      <div class="product__article-number">Артикул: {{ id }}</div>
    </div>
    <div class="product__buttons">
      <button class="button decrement" @click.prevent="cartStore.decrement(id)">
        <img src="/public/decrement.svg" alt="Убавить">
      </button>
      <div class="product__quantity">{{ quantity }}</div>
      <button class="button increment" @click.prevent="cartStore.increment(id)">
        <img src="/public/increment.svg" alt="Прибавить">
      </button>
      <div v-if="quantity > 1" class="product__price-piece">{{price}} ₽/шт</div>
    </div>
    <div class="product__price">{{ price * quantity }} ₽</div>
    <button class="product__remove" @click.prevent="cartStore.removeProduct(id)">
      <img src="../public/remove-icon.svg" alt="Удалить">
    </button>
  </div>
</template>

<style scoped>
  .product {
    padding: 25px 0 20px 15px;
    display: grid;
    grid-template-columns: [start] 100px [imageend] minmax(10px, 30px) [infostart] auto [infoend] minmax(10px, 80px) [btnsstart] auto [btnsend] minmax(10px, 80px) [pricestart] auto [priceend] minmax(10px, 35px) [removestart] min-content [end];
    align-items: center;
  }

  .product__image {
    width: 100px;
    height: 100px;
    grid-column: start / imageend;
  }

  .product__image img{
    width: 100%;
    height: auto;
    object-fit: cover;
  }

  .product__info {
    grid-column: infostart / infoend;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .product__description {
    font-size: 12px;
    line-height: 150%;
    color: #2c3242;
  }

  .product__article-number {
    font-size: 14px;
    line-height: 150%;
    color: var(--gray);
  }

  .product__buttons {
    grid-column: btnsstart / btnsend;
    display: flex;
    align-items: center;
    gap: 2px;
    position: relative;
  }

  .button,
  .product__quantity {
    background: var(--bg-section);
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border: none;
    transition: all 0.3s;
  }

  .button:hover {
    background: #e2e2e2;
  }

  .decrement {
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
  }

  .increment {
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
  }

  .product__price-piece {
    width: 100%;
    text-align: center;
    position: absolute;
    font-size: 12px;
    line-height: 145%;
    top: 100%;
    left: 50%;
    transform: translate(-50%, 8px);
  }

  .product__price {
    grid-column: pricestart / priceend;
    font-family: var(--second-family);
    font-weight: 500;
    font-size: 18px;
    line-height: 145%;
    color: #1f2432;
  }

  .product__remove {
    grid-column: removestart / end;
    width: 14px;
    height: 14px;
    border: none;
    background: none;
    align-self: flex-start;
  }
</style>