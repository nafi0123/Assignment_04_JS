function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  } else {
    let fine = fare + fare * (20 / 100) + 30;
    return fine;
  }
}

// console.log(totalFine(200));
// console.log(totalFine(0));
// console.log(totalFine(50));
// console.log(totalFine(552));
// console.log(totalFine(-35));
// console.log(totalFine("65"));
// console.log(totalFine("Gorib tai ticket katinai"));

function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  } else {
    let ans = str.split(" ");
    return ans.join("").toUpperCase();
  }
}

// console.log(onlyCharacter( "  h e llo wor   ld"));
// console.log(onlyCharacter( "Cy   bar- At  tac k  " ));
// console.log(onlyCharacter( " ha ck m e 1 @ru.c  n  " ));
// console.log(onlyCharacter( "Serv er : : Do wn" ));
// console.log(onlyCharacter(["hack", "me"] ));
// console.log(onlyCharacter(true));

function bestTeam(player1, player2) {
  // You have to write your code here
  if (Array.isArray(player1) === true || Array.isArray(player2) === true) {
    return "Invalid";
  }
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  } else {
    let win1 = player1.foul + player1.cardY + player1.cardR;
    let win2 = player2.foul + player2.cardY + player2.cardR;

    if (win1 < win2) {
      return player1.name;
    } else if (win1 > win2) {
      return player2.name;
    } else if (win1 === win2) {
      return "Tie";
    }
  }
}

// player1 = { name: "Brazil", foul: 5, cardY: 1, cardR: 0 };
// player2 = { name: "Argentina", foul: 7, cardY: 0, cardR: 0 };
// console.log(bestTeam(player1, player2));

// console.log(
//   bestTeam(
//     { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
//     { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
//   )
// );

// console.log(
//   bestTeam(
//     { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
//     { name: "France", foul: 10, cardY: 2, cardR: 1 }
//   )
// );

// console.log(
//   bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, "France")
// );

function isSame(arr1, arr2) {
  // You have to write your code here
  if (Array.isArray(arr1) === false || Array.isArray(arr2) === false) {
    return "Invalid";
  } else if (arr1.length !== arr2.length) {
    return false;
  } else {
    for (let i = 0; i <= arr1.length; i++) {
      if (arr1[i] === arr2[i]) {
        continue;
      } else {
        return false;
      }
    }
    return true;
  }
}

// console.log(isSame([1, 2, 3], [1, 2, 3]));
// console.log(isSame([34, 5, 7, 9], [34, 5, 7]));
// console.log(isSame([1, undefined, 3], [1, null, 3]));
// console.log(isSame([1, 4, 5], [1, 4, 5]));
// console.log(isSame([1, "4", 4], [1, 4, 4]));
// console.log(isSame([2, 5, 6], 256));

// console.log(isSame({ data: [2, 5, 6] }, [2, 5, 6]));
// console.log(isSame(256, [256, 2, 5]));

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

// console.log(resultReport([]));
// console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
// console.log(resultReport([99, 87, 67, 12, 87]));
// console.log(resultReport([99]));
// console.log(resultReport(100));
