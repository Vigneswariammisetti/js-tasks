let button0=document.getElementById("g_btn")
let button1=document.getElementById("b_btn")
let button2=document.getElementById("p_btn")
let button3=document.getElementById("o_btn")

let array=["green","skyblue","purple","orange"]

button0.style.backgroundColor=array[0]
button1.style.backgroundColor=array[1]
button2.style.backgroundColor=array[2]
button3.style.backgroundColor=array[3]


document.body.style.backgroundColor="black"


function colorpick(color){
    document.body.style.backgroundColor=color
}
