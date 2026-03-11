function openBooking(){

document.getElementById("bookingPopup").style.display="flex";

}

function closeBooking(){

document.getElementById("bookingPopup").style.display="none";

}
const input = document.getElementById("dogImage");
const preview = document.getElementById("preview");

input.addEventListener("change", function() {

const file = this.files[0];

if(file){
const reader = new FileReader();

reader.onload = function(){
preview.src = reader.result;
}

reader.readAsDataURL(file);
}

});

function showVideo() {

var video = document.getElementById("hotelVideo");

video.style.display = "block";

video.play();

}
function openBooking(){
document.getElementById("bookingPopup").style.display="block";
}

function closeBooking(){
document.getElementById("bookingPopup").style.display="none";
}
function showVideo(){
document.getElementById("hotelVideo").style.display = "block";
}
function openBooking(){
document.getElementById("bookingPopup").style.display="flex";
}

function closeBooking(){
document.getElementById("bookingPopup").style.display="none";
}

function sendBooking(){
alert("تم إرسال الحجز بنجاح");
closeBooking();
}


function openVet(){
document.getElementById("vetPopup").style.display="flex";
}

function closeVet(){
document.getElementById("vetPopup").style.display="none";
}

function sendService(){

let service = document.getElementById("service").value;

if(service==""){
alert("الرجاء اختيار الخدمة");
return;
}

alert("تم إرسال طلب: " + service);

closeVet();

}



function openBooking(){
document.getElementById("bookingPopup").style.display="flex";
}

function closeBooking(){
document.getElementById("bookingPopup").style.display="none";
}

function sendBooking(){

let activity = document.getElementById("activity").value;

if(activity==""){
alert("الرجاء اختيار النشاط");
return;
}

alert("تم حجز النشاط: " + activity);

closeBooking();

}
