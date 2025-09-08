<script setup lang="ts">
import {declensionOfNum} from "~/helpers/helpers";
const cartStore = useCartStore();
</script>

<template>
  <div class="cart">
    <img src="../public/cart-icon.svg" alt="Корзина" class="cart__img">
    <div class="cart__title">Ваша корзина</div>
    <div class="cart__product-count">{{ cartStore.quantityProducts() }} {{declensionOfNum(cartStore.quantityProducts(), ["товаров", "товар", "товара"])}}</div>
    <div class="cart__price">{{ cartStore.totalSum() }} ₽</div>
  </div>
</template>

<style scoped>
  .cart {
    display: grid;
    grid-template-columns: repeat(2, max-content);
    column-gap: 10px;
    align-items: center;
  }

  .cart__img {
    grid-row: 1 / span 3;
  }
  
  .cart__title {
    line-height: 150%;
  }

  .cart__product-count {
    font-size: 12px;
    line-height: 145%;
    color: #797b86;
  }

  .cart__price {
    line-height: 145%;
  }
</style>