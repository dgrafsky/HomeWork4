type DeliveryMethod = "pickup" | "courier";     //способ получения самовывоз или доставка

interface Order {
  name: string;
  price: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  urgent: boolean;
}