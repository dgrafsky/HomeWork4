type DeliveryMethod = "pickup" | "courier";     //способ получения самовывоз или доставка

interface Order {
  name: string;
  price: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  urgent: boolean;
}

function calculateOrder(order: Order) {                                          //функция принимает заказ с полями
  const subtotal = order.price * order.quantity;                                 //цена одной единицы, умноженная на количество.
  const delivery = order.deliveryMethod === "courier" ? 300 : 0;                 // 300 - курьер, 0 - самовывоз
  const urgency = order.urgent ? 500 : 0;                                        // 500 - срочный заказ, 0 - обычный
  const total = subtotal + delivery + urgency;                                   // сложение сумм

  return { subtotal, delivery, urgency, total };                                 
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название не должно быть пустым";
  }

  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (
    !Number.isFinite(order.quantity) ||
    order.quantity <= 0 ||
    order.quantity % 1 !== 0
  ) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
   const error = validateOrder(order);

  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }
  const result = calculateOrder(order);

  console.log(
    `${order.name} | подытог: ${result.subtotal} | доставка: ${result.delivery} | срочность: ${result.urgency} | итого: ${result.total}`
  );
}

const badgeOrder: Order = {
  name: "Значок",
  price: 150,
  quantity: 0,
  deliveryMethod: "pickup",
  urgent: false,
};

const posterOrder: Order = {
  name: "Плакат",
  price: -100,
  quantity: 1,
  deliveryMethod: "courier",
  urgent: false,
};

const stickerOrder: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  deliveryMethod: "pickup",
  urgent: false,
};

const shirtOrder: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  deliveryMethod: "courier",
  urgent: true,
};

printOrder(stickerOrder);
printOrder(shirtOrder);
printOrder(badgeOrder);
printOrder(posterOrder);