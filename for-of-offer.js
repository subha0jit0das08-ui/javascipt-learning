let items = [743, 346, 546, 874, 234];
let i = 0;
for (let val of items) {
    let offer = val / 10;
    items[i] = items[i] - offer;
    console.log(`final value isn ${items[i]}`);
    i++;
}