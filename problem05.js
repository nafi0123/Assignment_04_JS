function resultReport(marks) {
  // You have to write your code here
  if (Array.isArray(marks) === false) {
    return "Invalid";
  } else {
    let pass = 0;
    let fail = 0;
    let avgOfmarks = 0;
    for (let mark of marks) {
      avgOfmarks += mark;
      if (mark < 40) {
        fail += 1;
      } else if (mark >= 40) {
        pass += 1;
      }
    }
    if (avgOfmarks === 0) {
      return { finalScore: 0, pass: 0, fail: 0 };
    } else {
      return {
        finalScore: Math.round(avgOfmarks / marks.length),
        pass: pass,
        fail: fail,
      };
    }
  }
}

console.log(resultReport([]));
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12, 87]));
console.log(resultReport([99]));
console.log(resultReport(100));
