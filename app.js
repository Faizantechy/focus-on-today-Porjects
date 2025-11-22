let checkIcon = document.querySelectorAll("i");
let goalInputs = document.querySelectorAll(".goal-input");
let container = document.querySelector(".container");

let progressValue = document.querySelector(".value");
let width = 0;

console.log(checkIcon);

// const checkValues=()=>{

//     console.log(container)
//     alert("clicked!")

//     // goalInputs.forEach((val)=>{

//     //     console.log(val)
//     // })

// }

container.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("ri-checkbox-blank-circle-line") &&
    e.target.nextElementSibling.value !== ""
  ) {
    e.target.classList.add("ri-checkbox-circle-fill");
    e.target.nextElementSibling.style.color = "green";
    e.target.nextElementSibling.style.fontWeight = "bold";
    e.target.nextElementSibling.style.textDecoration = "line-through";
    width += 33.33;
    progressValue.style.width = `${width}%`;
    saveGoals();
  } else {
    e.target.classList.add("");
    e.target.nextElementSibling.style.color = "";
    e.target.nextElementSibling.style.fontWeight = "";
    saveGoals();
  }
});

checkIcon.forEach((val) => {
  val.addEventListener("click", () => {
    goalInputs.forEach((val) => {
      if (val.value === "") {
        document.querySelector(".error-message").style.display = "flex";
        saveGoals();
      } else {
        document.querySelector(".error-message").style.display = "none";
        saveGoals();
      }
    });
  });
});

const saveGoals = () => {
  localStorage.setItem("goals", container.innerHTML);
};

const showSavedGoals = () => {
  let savedGoals = localStorage.getItem("goals");
  document.querySelector(".main-container").innerHTML = savedGoals;
};

showSavedGoals()