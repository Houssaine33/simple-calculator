

let input = document.querySelector("input")
let ALLbutton = document.getElementById("ALLbutton")

allButton.onclick = function (e) {
    if (e.target.textContent === "=") {
        input.value = eval(input.value)

    } else if (e.target.textContent === "C") {
        input.value = ""
    } else if (e.target.textContent === "D") {
        input.value = input.value.slice(0, -1)
    } else if (e.target.tagName === "BUTTON") {
        input.value += e.target.textContent
    }
}