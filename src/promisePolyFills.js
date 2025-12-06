// promise all
function myAllPromise(promises) {
  return new Promise((resolve, reject) => {
    let results = [];
    let count = 0;

    promises.forEach((p, i) => {
      Promise.resolve(p)
        .then((res) => {
          results[i] = res;
          count++;
          if (results.length === count) {
            resolve(results);
          }
        })
        .catch(reject);
    });

    if (promises.length === 0) {
      resolve([]);
    }
  });
}

//promise race

function promiseRace(promises) {
  new Promise((resolve, reject) => {
    promises.forEach((p) => {
      Promise.resolve(p).then(resolve).catch(reject);
    });
  });
}

// promise any

function promiseAny(promises) {
  new Promise((resolve, reject) => {
    let errors = [];
    let count = 0;
    promises.forEach((p) => {
      Promise.resolve(p, i)
        .then(resolve)
        .catch((err) => {
          errors[i] = err;
          count++;
          if (errors.length === count) {
            reject(errors);
          }
        });
    });
  });
}

// promises all allSettled

function myPromiseAllsettled(promises) {
  new Promise((resolve) => {
    let results = [];
    let count = 0;

    promises.forEach((p, i) => {
      Promise.resolve(p)
        .then((res) => {
          results[i] = { status: "fulfilled", res };
        })
        .catch((reason) => {
          results[i] = { status: "reject", reason };
        })
        .finally(() => {
          count++;
          if (promises.length === count) {
            resolve(results);
          }
        });
    });
    if (promises.length === 0) {
      resolve([]);
    }
  });
}
