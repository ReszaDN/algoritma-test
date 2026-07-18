function countOccurrences(input, query) {
    return query.map((q) => {
        return input.filter((i) => i === q).length;
    });
}

const INPUT = ['xc', 'dz', 'bbb', 'dz'];
const QUERY = ['bbb', 'ac', 'dz'];

const OUTPUT = countOccurrences(INPUT, QUERY);
console.log("OUTPUT =", OUTPUT);