<script setup>
const cartStore = useCartStore();
const pending = ref(false);
const isOrdered = ref(false);

const submitForm = async () => {
  pending.value = true;

  try {
    const data = await $fetch("/api/cart", {
      method: "POST",
      body: {
        cart: cartStore.cart,
        total: cartStore.totalSum(),
        quantity: cartStore.quantityProducts(),
        installation: cartStore.checkbox
      }
    });
    
    console.log("Данные с сервера:", data);
    console.log("Result:", data.result);
    console.log(data.message);
    alert("Заказ успешно оформлен!");
    cartStore.cleanCart();
    isOrdered.value = true;
    
  } catch (error) {
    console.error("Ошибка:", error);
    alert("Ошибка при оформлении заказа");
  } finally {
    pending.value = false;
  }
};
</script>

<template>
  <form class="cart-form" @submit.prevent="submitForm">
    <div v-if="isOrdered" class="cart-form__ordered">Заказ успешно оформлен!</div>
    <div v-if="!isOrdered" class="cart-form__list">
      <Product
        v-for="product in cartStore.cart"
        :id="product.id"
        :key="product.id"
        class="cart-form__item"
        :image="product.image"
        :name="product.name"
        :description="product.description"
        :price="product.price"
        :quantity="product.quantity"
      />
    </div>
    <div class="total-wrapper">
      <div class="cart-form__total total">
        <h2 class="total__title">Итого</h2>
        <div class="total__info info">
          <div class="info__item">
            <div class="info__category">Сумма заказа</div>
            <div class="info__result">{{ cartStore.totalSum() }} ₽</div>
          </div>
          <div class="info__item">
            <div class="info__category">Количество</div>
            <div class="info__result">{{ cartStore.quantityProducts() }} шт</div>
          </div>
          <div class="info__item">
            <div class="info__category">Установка</div>
            <div class="info__result">{{ cartStore.checkbox ? "Да" : "Нет" }}</div>
          </div>
        </div>
        <div class="total__sum sum">
          <div class="sum__text">Стоимость товаров</div>
          <div class="sum__price">{{ cartStore.totalSum() }} ₽</div>
        </div>
        <div class="total__buttons">
          <Button type="submit" :disabled="cartStore.cart.length === 0">Оформить заказ</Button>
          <Button appearance="white" disabled>Купить в 1 клик</Button>
        </div>
      </div>
    </div>
    <div v-if="!isOrdered" class="checkbox-wrapper">
        <input id="installation" v-model="cartStore.checkbox" type="checkbox" class="cart-form__checkbox checkbox">
        <label for="installation" class="checkbox-label">
          <div class="checkbox-label__img">
            <img src="/public/installation.svg" alt="Установка">
          </div>
          <div class="checkbox-label__content">
            <Headling tag="h3" class="checkbox-label__title">Установка</Headling>
            <span class="checkbox-label__text">Отметьте, если Вам необходима консультация профессионала по монтажу выбранных товаров.</span>
          </div>
        </label>
      </div>
  </form>
</template>

<style scoped>
  .cart-form {
    display: grid;
    grid-template-columns: 1fr minmax(auto, 425px);
    column-gap: 55px;
  }

  .cart-form__item:not(:last-child) {
    border-bottom: 1px solid #c4c4c4;
  }

  .checkbox-wrapper {
    margin-top: 45px;
    background: var(--bg-section);
    border-radius: 5px;
    padding: 25px;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .checkbox {
    cursor: pointer;
  }

  .checkbox-label {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .checkbox-label__img {
    width: 50px;
    height: 50px;
    background: var(--white);
    display: grid;
    place-items: center;
  }

  .checkbox-label__title {
    margin-bottom: 2px;
  }

  .checkbox-label__text {
    color: var(--gray);
  }

  .total {
    background: var(--bg-section);
    padding: 30px 35px;
    border-radius: 5px;
  }

  .total__title {
    font-weight: 600;
    font-size: 24px;
    line-height: 121%;
    color: #1f2432;
    margin-bottom: 30px;
  }

  .info {
    display: flex;
    flex-direction: column;
    gap: 17px;
    padding-bottom: 30px;
    border-bottom: 1px solid #aeb0b6;
    margin-bottom: 10px;
  }

  .info__item {
    font-size: 16px;
    line-height: 145%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  .info__category {
    font-family: var(--font-family);
    font-weight: 500;
  }

  .info__result {
    font-family: var(--second-family);
    font-weight: 400;
  }

  .sum {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 30px;
  }

  .sum__text {
    font-weight: 600;
    font-size: 18px;
    line-height: 145%;
  }

  .sum__price {
    font-family: var(--second-family);
    font-weight: 700;
    font-size: 26px;
    line-height: 130%;
  }

  .total__buttons {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .cart-form__ordered {
    font-size: 40px;
    font-weight: 700;
    text-align: center;
    padding-top: 50px;
  }
</style>