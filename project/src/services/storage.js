// // fake database

// export const seedData = () => {
//   if (!localStorage.getItem("users")) {
//     localStorage.setItem(
//       "users",
//       JSON.stringify([
//         { username: "admin", password: "admin", role: "admin" },
//         { username: "sai", password: "123", role: "customer" },
//       ])
//     );

//     localStorage.setItem("products", JSON.stringify([]));
//     localStorage.setItem("orders", JSON.stringify([]));
//   }
// };

// export const getUsers = () =>
//   JSON.parse(localStorage.getItem("users"));

// export const getProducts = () =>
//   JSON.parse(localStorage.getItem("products"));

// export const saveProducts = (data) =>
//   localStorage.setItem("products", JSON.stringify(data));

// export const getOrders = () =>
//   JSON.parse(localStorage.getItem("orders"));

// export const saveOrders = (data) =>
//   localStorage.setItem("orders", JSON.stringify(data));
