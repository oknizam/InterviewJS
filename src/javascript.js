//  pagination

function pagination(pageSize, currentPage, data) {
  return data.slice((currentPage - 1) * pageSize, currentPage * pageSize);
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// console.log(pagination(5, 2, arr));

//  slice and splice

// slice copy / extract portion of array , input array remain unchanged

let input1 = [1, 2, 3, 4, 5];
let newInput = input1.slice(0, 2);

// console.log("slice", input1, newInput);

//  splice replace/add/remove elements in array, modify input array

let input2 = [1, 2, 3, 4, 5];
let newInput2 = input2.splice(0, 2, "new1", "new2");

// console.log("splice", input2, newInput2);

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    } else {
      let val = this.cache.get(key);
      this.cache.delete(key);
      this.cache.set(key, val);
      return val;
    }
  }

  put(key, value) {
    if (this.cache.has(key)) {
      // Remove old value
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Remove least recently used (first item)
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    // Insert new value (most recently used)
    this.cache.set(key, value);
  }
}

const lru = new LRUCache(2);

lru.put(1, "nizam");
lru.put(2, "arun");
lru.put(3, "rahul");
lru.put(3, "next");

// console.log(lru.get(1));

// happy number

// 19 -> 1^2+9^2  = 82 => 8^2+2^2 = 68 => 6^2 + 8^2 => 100 -> 1+0+0 =>1

function isHappy(num) {
  let set = new Set();

  function getNum(n) {
    let sum = 0;
    while (n > 0) {
      let digit = n % 10;
      sum += digit * digit;
      n = Math.floor(n / 10);
    }
    return sum;
  }

  while (num !== 1 && !set.has(num)) {
    set.add(num);
    num = getNum(num);
  }

  return num === 1;
}

console.log(isHappy(19));
