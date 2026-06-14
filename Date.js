var Vari = new Date()
var gets = ["January", "February", "March", "April", "May", "June"]
document.getElementById("Important").innerHTML=Vari
document.getElementById("CurrentMonth").innerHTML="The current month is "+gets[Vari.getMonth()]
var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var d = Vari.getDay()
var dayname = days[d]
document.body.innerHTML += "<br>Today is " + dayname + ", Time is " + Vari.toLocaleTimeString()