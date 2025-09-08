export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  return {
    message: "Заказ принят в обработку",
    result: body,
    orderId: Date.now()
  };
});