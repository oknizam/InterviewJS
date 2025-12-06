function subArraySum(nums, target) {
  let j = 0,
    sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];

    while (sum > target) {
      sum -= nums[j];
      j++;
    }

    if (sum === target) {
      return [j, i];
    }
  }
  return -1;
}

// console.log(subArraySum([15, 2, 4, 8, 9, 5, 10, 23], 23));

function leadersInArray(nums) {
  let leaders = [],
    maxRight = nums[nums.length - 1];
  leaders.push(maxRight);

  for (let i = nums.length - 2; i >= 0; i--) {
    if (nums[i] > maxRight) {
      maxRight = nums[i];
      leaders.push(maxRight);
    }
  }
  return leaders.reverse();
}

// console.log(leadersInArray([16, 17, 4, 3, 5, 2]));

function productArray(nums) {
  let prefix = [],
    suffix = [],
    n = nums.length,
    res = [];

  prefix[0] = 1;
  suffix[n - 1] = 1;

  for (let i = 1; i < n; i++) {
    prefix[i] = prefix[i - 1] * nums[i - 1];
  }

  for (let i = n - 2; i >= 0; i--) {
    suffix[i] = suffix[i + 1] * nums[i + 1];
  }

  for (let i = 0; i < n; i++) {
    res[i] = prefix[i] * suffix[i];
  }
  return res;
}

// console.log(productArray([1, 2, 3, 4]));

function removeDuplicateFromStr(str) {
  let chars = {};

  for (let char of str) {
    chars[char] = 1;
  }
  return Object.keys(chars).join("");
}

// console.log(removeDuplicateFromStr("aabccdeff"));

function checkAnagrams(s1, s2) {
  let chars1 = {},
    chars2 = {};

  for (let char of s1) {
    chars1[char] = (chars1[char] || 0) + 1;
  }

  for (let char of s2) {
    chars2[char] = (chars2[char] || 0) + 1;
  }
  console.log(chars1);
  for (let char in chars1) {
    if (chars1[char] !== chars2[char]) {
      return false;
    }
  }

  return true;
}

// console.log(checkAnagrams("aaba", "abaa"));

function compressString(str) {
  let res = "",
    count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      res += str[i - 1] + count;
      count = 1;
    }
  }
  return res;
}

// console.log(compressString("aabccdeff"));

function longestPrefixString(str) {
  let firstStr = str[0],
    res = "";

  for (let i = 0; i < firstStr.length; i++) {
    for (let s of str) {
      if (firstStr[i] !== s[i]) {
        return res;
      }
    }
    res += firstStr[i];
  }
  return res;
}

// console.log(longestPrefixString(["flower", "flow", "flight"]));

function groupAnagram(arr) {
  let obj = {};

  for (let str of arr) {
    let newStr = str.split("").sort().join("");
    if (!obj[newStr]) {
      obj[newStr] = [];
    }
    obj[newStr].push(str);
  }

  return Object.values(obj);
}

// console.log(groupAnagram(["eat", "tea", "tan", "ate", "nat", "bat"]));

// productArray

function productArr(arr) {
  let left = [],
    right = [],
    res = [];
  left[0] = 1;
  right[arr.length - 1] = 1;

  for (let i = 1; i < arr.length; i++) {
    left[i] = left[i - 1] * arr[i - 1];
  }

  for (let i = arr.length - 2; i >= 0; i--) {
    right[i] = right[i + 1] * arr[i + 1];
  }

  console.log(left, right);
  for (let i = 0; i < arr.length; i++) {
    res[i] = left[i] * right[i];
  }
  return res;
}

// console.log(productArr([1, 2, 3, 4]));

function jumpGame(steps) {
  let goal = steps.length - 1;

  for (let i = steps.length - 2; i >= 0; i--) {
    if (i + steps[i] >= goal) {
      goal = i;
    }
  }

  return goal === 0;
}

// console.log(jumpGame([2, 1, 1, 4]));

function flattenObj(obj, parentKey, res = {}) {
  for (let key in obj) {
    let newKey = parentKey ? `${parentKey}.${key}` : key;
    if (
      typeof obj[key] === "object" &&
      !Array.isArray(obj[key]) &&
      obj[key] !== null
    ) {
      flattenObj(obj[key], newKey, res);
    } else {
      res[newKey] = obj[key];
    }
  }
  return res;
}

// console.log(flattenObj({ a: "10", b: { b1: "20", c1: 30 } }));

function MyPromise(executor) {
  this.status = "pending";
  this.success = [];
  this.err = [];
  this.val = null;

  this.resolve = (val) => {
    if (this.status !== "pending") return;
    this.status = "fulfilled";
    this.val = val;
    this.success.forEach((fn) => fn(val));
  };

  this.reject = (error) => {
    if (this.status !== "pending") return;
    this.status = "rejected";
    this.val = error;
    this.err.forEach((fn) => fn(val));
  };

  try {
    executor(this.resolve.bind(this), this.reject.bind(this));
  } catch (err) {
    reject(err);
  }
}

MyPromise.prototype.then = function (callback) {
  if (this.status === "fullfilled") {
    callback(this.val);
  } else {
    this.success.push(callback);
  }
};

MyPromise.prototype.catch = function (callback) {
  if (this.status === "reject") {
    callback(this.val);
  } else {
    this.err.push(callback);
  }
};

function findMissingNum(arr) {
  let sum = 0,
    n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    sum += arr[i];
  }

  let total = (n * (n + 1)) / 2;

  return total - sum;
}

// console.log(findMissingNum([1, 2, 3]));

// closure

function outer() {
  let count = 0;

  function inner() {
    let count = 6;
    count++;
    return count;
  }
  return inner;
}

const n = outer();

// console.log(n());
// console.log(n());

function findMissingElements(arr) {
  const min = Math.max(...arr);
  const max = Math.max(...arr);
  const set = new Set(arr);
  let res = [];
  for (let i = min; i <= max; i++) {
    if (!set.has(i)) res.push(i);
  }
  return res;
}

const words = ["bana", "apple", "banaba", "bahadaba"];

function findOneMisMatch(words, target) {
  let map = {};
  words = words.filter((word) => word.length === target.length);

  console.log(words);

  for (let word of words) {
    for (let i = 0; i < target.length; i++) {
      if (word[i] !== target[i]) {
        map[word] = (map[word] || 0) + 1;
      }
    }
  }

  for (let key in map) {
    if (map[key] === 1) return true;
  }
  return false;
}

// console.log(findOneMisMatch(words, "banana"));

// undo redo

let history = [],
  currentIndex = -1;

function addState(value) {
  history = history.slice(0, currentIndex + 1);
  history.push(value);
  currentIndex++;
}

function undo() {
  if (currentIndex > 0) {
    currentIndex--;
    return history[currentIndex];
  }
}

function redo() {
  if (currentIndex < history.length - 1) {
    currentIndex++;
    return history[currentIndex];
  }
}
// two sum

function twoSum(nums, target) {
  let map = {};

  for (let i = 0; i < nums.length; i++) {
    let diff = target - nums[i];

    if (diff in map) {
      return [map[diff], i];
    }

    map[nums[i]] = i;
  }
  return [];
}

console.log(twoSum([1, 2, 3, 4, 5], 9));

//undo redo

let undoStack = [],
  redoStack = [];

function addNewState(value) {
  redoStack = [];
  undoStack.push(value);
}

function undo() {
  if (undoStack.length === 0) return "nothing";

  let state = undoStack.pop();
  redoStack.push(state);
  return undoStack[undoStack.length - 1] || "";
}

function redo() {
  if (redoStack.length === 0) return "nothing";

  let state = redoStack.pop();
  redoStack.push(state);
  return state;
}
