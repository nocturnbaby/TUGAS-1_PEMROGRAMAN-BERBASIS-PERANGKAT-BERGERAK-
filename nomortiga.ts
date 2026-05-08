const nim = "048426045";
const batas = parseInt(nim.slice(-2)) + 10;
function isPrima(n: number): boolean {
    if (n < 2) return false;

    for (let i = 2; i <= Math.sqrt(n); i++)
    {
        if (n % i === 0) return false;
    }

    return true;
}

let hasil: number[] = [];

for (let i = 1; i <= batas; i++) {
    if (isPrima(i)) {
        hasil.push(i);
    }
}

console.log(hasil.join(", "));