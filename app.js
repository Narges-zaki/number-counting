const currentNum = document.getElementById("number");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const increaseBtn = document.getElementById("increase");

let newNum;
// increase button
decreaseBtn.addEventListener('click', function () {
    newNum = Number(currentNum.innerHTML) - 1;
    currentNum.innerHTML = newNum;
    
});
resetBtn.addEventListener('click', function () {
    currentNum.innerHTML = 0;
})
increaseBtn.addEventListener("click", function () {
    newNum = Number(currentNum.innerHTML) + 1;
    currentNum.innerHTML = newNum;
});
