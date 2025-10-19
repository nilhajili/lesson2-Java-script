

const orders = [
    { id: 1, customer: "Alice", items: ["laptop", "mouse"], total: 1200, status: "pending" },
    { id: 2, customer: "Bob", items: ["phone"], total: 800, status: "completed" },
    { id: 3, customer: "Charlie", items: ["keyboard", "mouse"], total: 150, status: "pending" },
    { id: 4, customer: "David", items: ["monitor"], total: 300, status: "completed" },
    { id: 5, customer: "Eve", items: ["tablet"], total: 400, status: "pending" },
  ];
  
  // TASKS
  
  // BASIC OPERATIONS
  // 1. Add a new order:
  orders.push({id:2,customer:"Nilufer",items:["komp"],total:1200,status:"completed"})
  console.log(orders)
  // 2. The order with ID 3 got canceled.
  // Use splice() or filter() to remove it from the list.
  orders.splice(2,1)
  console.log(orders)
  // 3. Display the total number of orders.
  const totalOrders = orders.length
  console.log( totalOrders);
  
  // SEARCHING AND FILTERING
  // 1. Find the first completed order.
  const firstCompletedOrder = orders.find(order => order.status === "completed")
  console.log( firstCompletedOrder);
  // 2. Create a new array "pendingOrders" that contains only orders with status "pending".
  const pendingOrders = orders.filter(order => order.status === "pending")
  console.log( pendingOrders);
  // 3. Create a list of customers who bought a "mouse".
  // → Use filter() + includes() on items.
  const customersBoughtMouse = orders
  .filter(order => order.items.includes("mouse"))
  console.log( customersBoughtMouse);
  
  // CALCULATIONS
  // 1. Get the total sales amount (sum of all totals).
  const sum = orders.reduce((acc, order) => {
    return acc + order.total;
  }, 0);
  console.log(sum)
  // 2. Check if all orders are completed.
  const allCompletedOrders = orders.every((order) => order.status===" completed")
  console.log(allCompletedOrders)
  // TRANSFORMING AND REPORTING
  // 1. Create a new array "orderSummaries" that looks like:
  // ["Alice ordered 2 items ($1200)", "Bob ordered 1 item ($800)", ...]
  // → Use map()
  const orderSummaries = orders.map(order => {
    const itemCount = order.items.length;
    const itemLabel = itemCount === 1 ? "item" : "items";
    return `${order.customer} ordered ${itemCount} ${itemLabel} ($${order.total})`
  });
  console.log(orderSummaries)
  // 2. Sort all orders by total amount (highest to lowest).
  orders.sort((a, b) => b.total - a.total)
  console.log(orders)
  // 3. Create a string of all customer names separated by commas.
  const namesString = orders.map(order => order.customer).join(", ")
  console.log(namesString);
  
  // REAL LIFE USE
  // 1. You received a refund for all orders under $200.
  // Use filter() to find them and forEach() to log:
  // "Refund issued for <custom
  const ordersTotalUnder200 = orders.filter(order => order.total < 200);
  ordersTotalUnder200.forEach(order => {
    console.log(`Refund issued for ${order.customer}`);
  });




