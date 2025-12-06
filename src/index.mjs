import "./styles.css";

const arr = [1, 2, 3, 4, 5, 7, 8, 9];

function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }
  return true;
}

console.log(isSorted(arr));

// second largest

// why we use -Infinity is if i use 0 [-4,-1,-3] largest is -1 here but if i 0 it willl be 0

function secondLargest(arr) {
  let first = -Infinity,
    second = -Infinity;

  for (let num of arr) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second && num < first) {
      second = num;
    }
  }
  return second;
}

console.log(secondLargest(arr, 3));

function rotateByk(nums, k) {
  k = k % nums.length;
  function reverse(arr, left, right) {
    while (left < right) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }

  reverse(nums, 0, nums.length - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, nums.length - 1);

  return nums;
}

// console.log(rotateByk(arr));

function findMissingNumber(nums) {
  let hash = {};
  for (let num of nums) {
    hash[num] = true;
  }

  console.log(hash);
  for (let i = 1; i <= nums.length; i++) {
    if (!hash[i]) {
      return i;
    }
  }
}

console.log(findMissingNumber(arr));

// move zero
const nums = [1, 2, 0, 3, 0, 5, 0];
function moveZero(nums) {
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[count] = nums[i];
      count++;
    }
  }

  while (count < nums.length) {
    nums[count++] = 0;
  }

  return nums;
}

console.log(moveZero(nums));

// polyfills map , filter , reduce

Array.prototype.myMap = function (callback) {
  let res = [];
  for (let i = 0; i < this.length; i++) {
    res.push(callback(this[i], i, this));
  }
  return res;
};

console.log(nums.myMap((item) => item + 1));

Array.prototype.myFilter = function (callback) {
  let res = [];

  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      res.push(this[i]);
    }
  }
  return res;
};

console.log(nums.myFilter((item) => item > 0));

Array.prototype.myReduce = function (callback, initialValue) {
  let acc = initialValue;

  for (let i = 0; i < this.length; i++) {
    if (acc !== undefined) {
      acc = callback(acc, this[i], i, this);
    } else {
      acc = this[i];
    }
  }
  return acc;
};

console.log(nums.myReduce((item, acc) => acc + item, 0));

// flatten Array

function flattenArray(arr) {
  let res = [];

  for (let ele of arr) {
    if (Array.isArray(ele)) {
      res.push(...flattenArray(ele));
    } else {
      res.push(ele);
    }
  }
  return res;
}

console.log(flattenArray([1, [3, 4, [6, 7]], [9, 10, [11, 12]]]));

// flatten object

function flattenObject(obj, parentKey, res = {}) {
  for (let key in obj) {
    let newKey = parentKey ? `${parentKey}.${key}` : key;

    if (
      obj[key] != null &&
      !Array.isArray(obj[key]) &&
      typeof obj[key] === "object"
    ) {
      flattenObject(obj[key], newKey, res);
    } else {
      res[newKey] = obj[key];
    }
  }
  return res;
}

console.log(
  flattenObject({
    a: "1",
    b: {
      b1: "1",
      b2: {
        b21: "1",
      },
    },
  })
);

// closure

function Outer() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const outerFun = Outer();

console.log(outerFun());
console.log(outerFun());
