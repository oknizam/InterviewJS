// calculate sum , if u find sum is getting negtive start new sum sub array
function maximumSubarray(arr) {
  let currentSum = 0,
    maxSum = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    currentSum += arr[i];

    if (currentSum > maxSum) {
      maxSum = currentSum;
    }
    console.log(currentSum);
    if (currentSum < 0) {
      currentSum = 0;
    }
  }

  return maxSum;
}

// console.log(maximumSubarray([2, 3, -8, 7, -1, 2, 3]));

//merge sorted array
const arr1 = [3, 7, 8, 11],
  arr2 = [2, 5, 6];

function mergreArrays(arr1, arr2) {
  let i = 0,
    j = 0,
    res = [];

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      res.push(arr1[i]);
      i++;
    } else {
      res.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    res.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    res.push(arr2[i]);
    j++;
  }

  return res;
}

// console.log(mergreArrays(arr1, arr2));

// buy and sell stock

function buySellStock(prices) {
  let bestBuy = prices[0],
    maxProfit = 0;

  for (let price of prices) {
    maxProfit = Math.max(maxProfit, price - bestBuy);
    bestBuy = Math.min(bestBuy, price);
  }
  return maxProfit;
}

// console.log(buySellStock([7, 1, 5, 36, 4]));

// longest substring with non repeat

function longestSubString(str) {
  let left = 0,
    res = 0;
  let set = new Set(),
    longest = "";

  for (let right = 0; right < str.length; right++) {
    while (set.has(str[right])) {
      set.delete(str[left]);
      left++;
    }

    set.add(str[right]);

    if (right - left + 1 > res) {
      res = right - left + 1;
      longest = str.slice(left, right + 1);
    }
  }
  return res;
}

// console.log(longestSubString("geeksforgeeks"));

function nextGreaterElement(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    let found = -1;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] > arr[i]) {
        found = arr[j];
        break;
      }
    }
    result.push(found);
  }

  return result;
}

console.log(nextGreaterElement([4, 5, 2, 25]));
