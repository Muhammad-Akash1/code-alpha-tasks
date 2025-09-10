let keys = document.querySelectorAll(".box");
let val = document.querySelector("input");
let str = "";
let equal = document.querySelector(".equalBox");

function clearExpression(expression) {
  console.log(expression);
  str = "";
  val.value = str;
}

equal.addEventListener("click", () => {
  const ans = eval(str);
  val.value = ans;
});

keys.forEach((key) => {
  key.addEventListener("click", () => {
    if (key.innerHTML === "C") {
      clearExpression(str);
    } else if (key.innerHTML === "X") {
      str = str.slice(0, -1);
      val.value = str;
    } else {
      str += key.innerHTML;
      val.value = str;
    }
  });
});

let shiftPressed = false;

onkeydown = (event) => {
  if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
    shiftPressed = true;
    return;
  }
  if (shiftPressed) {
    if (event.code.charAt(event.code.length - 1) === "l") {
      str += "+";
      val.value = str;
    }
    if (event.code.charAt(event.code.length - 1) === "5") {
      str += "%";
      val.value = str;
    }
    if (event.code.charAt(event.code.length - 1) === "8") {
      str += "*";
      val.value = str;
    }
    return;
  }

  let stri = event.code;

  if (stri.charAt(stri.length - 1) >= 0 && stri.charAt(stri.length - 1) <= 9) {
    str += stri.charAt(stri.length - 1);
    val.value = str;
  } else if (stri.charAt(stri.length - 1) === "l") {
    val.value = eval(str);
  } else if (stri.charAt(stri.length - 1) === "s") {
    str += "-";
    val.value = str;
  } else if (stri.charAt(stri.length - 3) === "l") {
    str += "+";
    val.value = str;
  } else if (stri.charAt(stri.length - 1) === "h") {
    str += "/";
    val.value = str;
  } else if (stri.charAt(stri.length - 1) === "e") {
    str = str.slice(0, -1);
    val.value = str;
  } else if (stri.charAt(stri.length - 1) === "C") {
    clearExpression(str);
  } else if (stri.charAt(stri.length - 1) === "d") {
    str += ".";
    val.value = str;
  }
};

onkeyup = (event) => {
  if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
    shiftPressed = false;
  }
};
