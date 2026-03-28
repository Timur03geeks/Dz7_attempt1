const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },
      { name: "Мышь", price: 1500, quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол", price: 1000, quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },
      { name: "Монитор", price: 12000, quantity: 1 }
    ]
  }
];

let totalRevenue = 0;
let maxOrder = { sum: 0, customer: "" };

orders.forEach(order => {
  let orderSum = 0;

  order.items.forEach(item => {
    orderSum += item.price * item.quantity;
  });

  console.log(`Заказ ${order.id} (${order.customer}): ${orderSum}`);

  totalRevenue += orderSum;

  if (orderSum > maxOrder.sum) {
    maxOrder.sum = orderSum;
    maxOrder.customer = order.customer;
  }
});

console.log("Общий доход:", totalRevenue);

console.log("Самый дорогой заказ у:", maxOrder.customer);

const productCount = {};

orders.forEach(order => {
  order.items.forEach(item => {
    if (!productCount[item.name]) {
      productCount[item.name] = 0;
    }
    productCount[item.name] += item.quantity;
  });
});

console.log("Все товары:", productCount);

let popularProduct = "";
let maxCount = 0;

for (let product in productCount) {
  if (productCount[product] > maxCount) {
    maxCount = productCount[product];
    popularProduct = product;
  }
}

console.log("Самый популярный товар:", popularProduct);