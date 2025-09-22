const button = document.getElementById("button");

button.addEventListener("click", count);

function count() {
  let start = document.getElementById("start");
  let end = document.getElementById("end");
  let step = document.getElementById("step");
  let res = document.getElementById("res");

  if (start.value.length == 0 || end.value.length == 0) {
    alert("[ERROR] Missing data!");
    res.innerHTML = "Unable to count :(";
  } else {
    res.innerHTML = "Counting: ";
    let s = Number(start.value);
    let e = Number(end.value);
    let st = Number(step.value);

    if (st <= 0) {
      st = 1;
    }

    if (s < e) {
      //Ascending counting
      for (let c = s; c <= e; c += st) {
        res.innerHTML += `${c} \u{1F449}`;
      }
      res.innerHTML += `\u{1F3C1}`;
    } else {
      //Descending counting
      for (let c = s; c >= e; c -= st) {
        res.innerHTML += `${c} \u{1F449}`;
      }
      res.innerHTML += `\u{1F3C1}`;
    }
  }
}
