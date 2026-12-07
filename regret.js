const onMeow = new Audio("sounds/meow.mp3")
const onClick = new Audio("sounds/click.mp3")
const yuckyDrake = new Audio("sounds/yucky_drake.mp3")
const coverBox = document.getElementById("cover")
const secretBox = document.getElementById("secret")

yuckyDrake.volume = .2

const meowAll = document.querySelectorAll(".meow")
meowAll.forEach((press) => {
    press.addEventListener("click", function() {
        onMeow.play()
})})


const coverTrigger = document.getElementById("cover_trigger")
    coverTrigger.addEventListener("click", function() {
        onClick.play()
        yuckyDrake.play()
        coverBox.style.display = "none"; 
        secretBox.style.display = "flex"; 
        
})

const dialogAll = document.querySelectorAll(".dialog")

let dragCondition = false;
let selectedDialog = null;
let offsetX = 0
let offsetY = 0

dialogAll.forEach((self) => {
    self.addEventListener ("mousedown", (event) => {
        dragCondition = true
        selectedDialog = self
        offsetX = event.clientX - self.offsetLeft
        offsetY = event.clientY - self.offsetTop
    })
})

document.addEventListener ("mousemove", (event) => {
    if(dragCondition && selectedDialog){
        selectedDialog.style.left = `${event.clientX - offsetX}px`
        selectedDialog.style.top = `${event.clientY - offsetY}px`
    }
})

document.addEventListener ("mouseup", (event) => {
    dragCondition = false
    selectedDialog = null;
})