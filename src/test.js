function intersectionArrays(nums1, nums2) {
  let obj = {},
    res = [];

  for (let ele of [...nums1, ...nums2]) {
    obj[ele] = (obj[ele] || 0) + 1;
  }

  for (let key in obj) {
    if (obj[key] > 1) {
      res.push(key);
    }
  }
  return res;
}

// console.log(intersectionArrays([1, 2, 3], [1, 2]));

// majority ele

function findMajorityEle(arr) {
  let majorityEle = undefined,
    obj = {};

  for (let ele of arr) {
    obj[ele] = (obj[ele] || 0) + 1;
  }

  for (let key in obj) {
    majorityEle = obj[key] > (obj[majorityEle] || 0) ? key : majorityEle;
  }

  return [majorityEle, obj[majorityEle]];
}
const arr = [2, 2, 2, 3, 5, 5, 5, 5, 1];
// console.log(findMajorityEle(arr));

// re arrange postive and -ve inouts

function alternativePosandNeg(nums) {
  let pos = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < 0) {
      let temp = nums[i];
      nums[i] = nums[pos];
      nums[pos] = temp;
      pos++;
    }
  }

  let neg = 0;

  while (pos < nums.length && neg < pos && nums[neg] < 0) {
    let temp = nums[pos];
    nums[pos] = nums[neg];
    nums[neg] = temp;
    pos++;
    neg += 2;
  }

  return nums;
}

// console.log(alternativePosandNeg([-1, 2, -3, 4, 5, 6, -7, 8, 9]));

function sortZeroToTwo(nums) {
  let obj = {};

  for (let num of nums) {
    obj[num] = (obj[num] || 0) + 1;
  }

  let count = 0;
  for (let key in obj) {
    for (let i = 0; i < obj[key]; i++) {
      nums[count] = key;
      count++;
    }
  }
  return nums;
}

const nums = [3, 1, 2, 4, 5, 6];
// console.log(sortZeroToTwo(nums));

function mergeInterval(intrevals) {
  let res = [];
  intrevals.sort((a, b) => a[0] - b[0]);

  for (let interval of intrevals) {
    let lastInterval = res[res.length - 1];
    if (!lastInterval || interval[0] > lastInterval[1]) {
      res.push([...interval]);
    } else {
      lastInterval[1] = Math.max(lastInterval[1], interval[1]);
    }
  }
  return res;
}

// console.log(
//   mergeInterval([
//     [1, 3],
//     [2, 6],
//     [8, 10],
//     [15, 18],
//   ])
// );

// currying function

function multiply(a) {
  return function (b) {
    if (!b) return b;
    return multiply(a * b);
  };
}
// console.log(multiply(1)(2));

// function with arrguments

function display() {
  console.log(...arguments);
}

// display(1, 2, 3);

const arrowDisplay = () => console.log(arguments);
// arrowDisplay(1, 1, 1);

// generator special type of function pasuse functuion execution and resume from where it stopped
//  yeild return value and pasue function execution

function* display() {
  yield "Nizam";
  yield "Rahul";
  yield "Rohit";
}
const d = display();

console.log(d.next());
console.log(d.next());
console.log(d.next());
console.log(d.next());
