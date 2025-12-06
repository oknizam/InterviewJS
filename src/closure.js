function add(a) {
  function addition(b) {
    console.log(a + b);
  }
  return addition;
}

// const a = add(10);
// const b = add(20);

// a(10);
// b(10);
// b(20);

// lexical scope

const fname = "Nizam";
function displayname() {
  function helloName() {
    const fname = "def";
    function getName() {
      const fname = "abc";
      console.log(fname);
    }
    return getName;
  }
  return helloName;
}

// const d = displayname();
// const g = d();

// g();

// prototype
// inheritance every object in javscript has proto and class / function has prototype

let p1 = {
  namex: "Hello P1",
};

let p2 = {
  namey: "Hello p2",
  __proto__: p1,
};

let p3 = {
  namez: "Hello p3",
  __proto__: p2,
};

console.log(p3.__proto__.__proto__.__proto__.__proto__); // protype chaing

let s = "Nizam"; // s = new String("Nizam")

console.log(s.__proto__ === String.prototype);

function ConstructorFunc(name) {
  this.name = name;
}

const constObj = new ConstructorFunc("nizam");

const constObj2 = {
  __proto__: constObj,
};

console.log(ConstructorFunc.prototype, constObj === constObj2.__proto__);

// function currying
function multiply(a) {
  return function (b) {
    if (!b) return a;
    return multiply(a * b);
  };
}
const mul = multiply(2)(4)(5)(7);
console.log(mul());
