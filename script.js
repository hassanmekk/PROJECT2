let scores = [12, 8, 15, 17, 10, 19, 7, 13];
function calculateSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

function calculateAverage(arr) {
  let average = calculateSum(scores) / arr.length;

  return average;
}

function countPassed(arr) {
  let passed = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= 10) {
      passed++;
    }
  }
  return passed;
}

function getMaxScore(arr) {
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (max < arr[i]) {
      max = arr[i];
    }
  }
  return max;
}

console.log(" total : " + calculateSum(scores));
console.log(" average est : " + calculateAverage(scores));
console.log(" qui sera passer : " + countPassed(scores) + " personnes. ");
console.log(" la meilleure note : " + getMaxScore(scores));
