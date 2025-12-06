function A(callback) {
  console.log("A");
  callback();
}

function B(callback) {
  console.log("B");
  callback();
}

function C() {
  console.log("C");
}

// callback hell
// A(() => {
//   B(() => {
//     C();
//   });
// });

// promises

function A_Promise() {
  return new Promise((resolve) => resolve("A"));
}

function B_Promise(data) {
  return new Promise((resolve) => resolve(data + "->B"));
}

function C_Promise(data) {
  return new Promise((resolve) => resolve(data + "->C"));
}

// handling callback using promises -> promise nested
A_Promise().then((resA) =>
  B_Promise(resA).then((resB) =>
    C_Promise(resB).then((resC) => console.log(resC))
  )
);

// promise chaining
A_Promise()
  .then((resA) => B_Promise(resA))
  .then((resB) => C_Promise(resB))
  .then((res) => {
    console.log(res);
  });

//   handle promise chaining

async function run() {
  console.log("asyn await");
  const resA = await A_Promise();
  const resB = await B_Promise(resA);
  await B_Promise(resB);
}

// run();

const promiseA = new Promise((resolve) => {
  setTimeout(() => {
    resolve("success A");
  }, 500);
});

const promiseB = new Promise((_resolve, reject) => {
  reject("reject");
});

const promiseC = new Promise((resolve) => {
  resolve("success C");
});

Promise.allSettled([promiseA, promiseB]).then((res) => console.log(res));
Promise.race([promiseA, promiseB]).then((res) => console.log(res)); // allways which rseults first
// no matterif it rejet or resolve

Promise.any([promiseA, promiseB, promiseC]).then((res) => console.log(res)); // return only sccuess which first
