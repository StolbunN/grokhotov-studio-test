import type { ProductProps } from "~/interfaces/product-cart.interface";

export const useCartStore = defineStore("cart", () => {
  const cart = ref<ProductProps[]>([
    {
      id: "G2H1065",
      image: "product-1.png",
      name: "Вытяжное устройство G2H",
      description: "12-72/168 м3/ч / гидрорегулируемый расход / от датчика присутствия",
      price: 12644,
      quantity: 1
    },
    {
      id: "G2H1066",
      image: "product-2.png",
      name: "Вытяжное устройство G2H",
      description: "12-72/168 м3/ч / гидрорегулируемый расход / от датчика присутствия",
      price: 12644,
      quantity: 2
    },
    {
      id: "G2H1067",
      image: "product-3.png",
      name: "Вытяжное устройство GHN",
      description: "12-72/168 м3/ч / гидрорегулируемый расход / от датчика присутствия",
      price: 12644,
      quantity: 1
    }
  ]);

  const checkbox = ref(false);

  function increment(id: string) {
    const product = cart.value.find(item => item.id === id);
    if(product) {
      product.quantity += 1;
    }
  }

  function decrement(id: string) {
    const product = cart.value.find(item => item.id === id);
    if(product) {
      product.quantity -= 1;
      if(product.quantity === 0) {
        removeProduct(product.id);
      }
    }
  }

  function removeProduct(id: string) {
    cart.value = cart.value.filter(p => p.id !== id);
  }

  function cleanCart() {
    cart.value = [];
  }

  function quantityProducts() {
    return cart.value.reduce((sum, item) => sum + item.quantity, 0);
  };

  function totalSum() {
    return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  return { cart, checkbox, quantityProducts, increment, decrement, removeProduct, cleanCart, totalSum};
});