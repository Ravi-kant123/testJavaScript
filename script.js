// Question 1 and 2

const btn = document.getElementById("submitBtn");

btn.addEventListener("click", function(){
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const outp = document.getElementById("output");
 
const name = nameInput.value.trim();
const age = ageInput.value.trim();


    if (name === "") {
      alert("Please enter your name");
      return;
    }

    if (age < 1) {
      alert("Please enter a valid age");
      return;
    }

outp.innerText = `Hello, ${name} You are ${age} years old.`;





});




// Q:- 3 



const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const counterV = document.getElementById("counterValue");
let count = 0;

function updateCounter() {
  counterV.innerText = count;

  if (count > 0) {
    counterV.style.color = "green";
  } else if (count < 0) {
    counterV.style.color = "red";
  } else {
    counterV.style.color = "black";
  }


}

increaseBtn.addEventListener("click", () => {
  count++;
  updateCounter();
});

decreaseBtn.addEventListener("click", () => {
  count--;
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateCounter();
});




// Q :-8

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});


//Q:- 9
const imageUrl = document.getElementById("imageUrl");
const showImageBtn = document.getElementById("showImageBtn");
const previewImage = document.getElementById("previewImage");

showImageBtn.addEventListener("click", () => {
  const url = imageUrl.value.trim();

  if (url === "") return;

  previewImage.src = url;
  previewImage.style.display = "block";
});





// question 5

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  // Mark complete
  span.addEventListener("click", () => {
    span.style.textDecoration =
      span.style.textDecoration === "line-through" ? "none" : "line-through";
  });

  //Q:-6
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(delBtn);

  taskList.appendChild(li);

  taskInput.value = "";
}