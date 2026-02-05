{
  retailerId: "123",
  type: "Premium",
  price: 3000,
  startDate: "2026-02-01",
  expiry: "2026-03-01",
  active: true
}
setInterval(() => {
  data.shelves.forEach(shelf => {
    if (new Date() > new Date(shelf.expiry)) {
      shelf.active = false;
    }
  });
}, 3600000);
