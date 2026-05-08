const nim = "048426045"
const start = parseInt(nim.slice(-2));
const beda = parseInt(nim[nim.length - 3]) + 1;
let hasil: number[] = [];
for (let i = 0; i < 10; i++) {
    hasil.push(start + i * beda);
}

console.log(hasil.join(" "));