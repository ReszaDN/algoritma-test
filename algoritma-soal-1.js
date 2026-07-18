function reverseStringKeepNumber(str) {
    const letters = str.replace(/[0-9]/g, '').split('').reverse().join('');
    const numbers = str.replace(/[^0-9]/g, '');
    return letters + numbers;
}

const hasil = reverseStringKeepNumber("NEGIE1");
console.log(`Hasil = "${hasil}"`); 