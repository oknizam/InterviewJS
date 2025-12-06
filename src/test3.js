let arr = [
  ["nizam", 27],
  ["rahul", 27],
];

arr = arr.map(([name, age]) => {
  return { name, age };
});

// console.log(arr);

console.log([] === false); // type check -> false

// remove duplicates from sorted array
const nums = [1, 2, 3, 3, 5, 5, 6];

function removeDuplicate(nums) {
  let i = 1,
    j = 0;

  while (i < nums.length) {
    if (nums[i] !== nums[j]) {
      j++;
      nums[j] = nums[i];
    }
    i++;
  }
  return nums;
}

// console.log(removeDuplicate(nums));

function removeDuplicatePart(nums) {
  let i = 0;
  for (let num of nums) {
    if (num !== nums[i - 2]) {
      nums[i] = num;
      i++;
    }
  }
  return nums.slice(0, i);
}

// console.log(removeDuplicatePart([1, 1, 2, 2, 2, 3, 3, 4, 4, 4]));

function validParanthesis(params) {
  let map = {
    "}": "{",
    "]": "[",
    ")": "(",
  };
  let stack = [];
  for (let param of params) {
    if (param === "[" || param === "{" || param === "(") {
      stack.push(param);
    } else {
      let last = stack.pop();
      if (last !== map[param]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(validParanthesis("{([])}"));

function twoSum(arr, target) {
  let map = {};

  for (let i = 0; i < arr.length; i++) {
    let diff = target - arr[i];

    if (diff in map) {
      return [map[diff], i];
    }

    map[arr[i]] = i;
  }
  return -1;
}

console.log(twoSum([1, 2, 3, 4, 5], 5));
