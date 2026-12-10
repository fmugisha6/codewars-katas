function digitize(n) {
    const num = n.toString().split('').reverse().map(Number);
    return num;
}