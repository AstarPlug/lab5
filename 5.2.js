function array() {
    const items = [];

    function result(index) {
        return items[index];
    }

    result.push = function(value) {
        items.push(value);
    };

    result.pop = function() {
        return items.pop();
    };

    return result;
}

// Перевірка
const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); // first
console.log(arr(1)); // second
console.log(arr(2)); // third

console.log(arr.pop()); // third
console.log(arr.pop()); // second
console.log(arr.pop()); // first
console.log(arr.pop()); // undefined