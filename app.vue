<script setup lang="ts">
import {declensionOfNum} from "~/helpers/helpers";
const cartStore = useCartStore();
</script>

<template>
  <div class="app-wrapper cart">
    <Header class="cart__header">
      <Cart/>
    </Header>
    <Breadcrumbs class="breadcrumbs"/>
    <main class="cart__content content">
      <header class="content__header">
        <Headling tag="h1">
        Ваша корзина
        </Headling>
        <div class="cart__product-count">{{ cartStore.quantityProducts() }} {{declensionOfNum(cartStore.quantityProducts(), ["товаров", "товар", "товара"])}}</div>
        <button class="cart__clean-cart" @click.prevent="cartStore.cleanCart">Очистить корзину</button>
      </header>
      <section class="cart__info">
        <CartForm/>
      </section>
      <section class="cart__slider slider">
        <Headling tag="h2" class="slider__headling">Просмотренные товары</Headling>
        <Slider/>
      </section>
    </main>
  </div>
</template>

<style scoped>
  .app-wrapper {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 14px;
    color: var(--black);
    max-width: 1320px;
    margin: 0 auto;
    padding: 10px 20px;
  }

  .cart__header {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 30px;
  }

  .content__header {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: baseline;
    gap: 22px;
    margin-bottom: 25px;
  }

  .cart__product-count {
    font-weight: 400;
    font-size: 18px;
    line-height: 145%;
    color: var(--gray);
  }

  .cart__clean-cart {
    font-size: 14px;
    line-height: 150%;
    background: none;
    border: none;
    color: var(--gray);
    position: relative;
  }

  .cart__clean-cart::after {
    content: "";
    position: absolute;
    bottom: 2px;
    left: 0;
    width: 100%;
    height: 1px;
    background-color: var(--gray);
  }

  .cart__info {
    margin-bottom: 95px;
  }

  .cart__slider {
    margin-bottom: 100px;
  }

  .slider {
    position: relative;
  }

  .slider__headling {
    margin-bottom: 60px;
  }
</style>