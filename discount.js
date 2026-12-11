let price = [300, 200, 250, 320, 190];

for (let val of price) {
  console.log(val);

  let discount = val / 10;
  let newPrice = val - discount;
  console.log(newPrice);
}