let input = document.getElementById("box");

function addvalue(value) {
  input.value += value;
}

function finish(value) {
  input.value = "";
}

function result(){
  input.value = eval(input.value);
}


