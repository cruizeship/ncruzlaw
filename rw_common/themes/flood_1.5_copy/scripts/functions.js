function clock() {
var digital = new Date();
var day=new Date();
    var weekday=new Array(7);
    weekday[0]="Sunday";
    weekday[1]="Monday";
    weekday[2]="Tuesday";
    weekday[3]="Wednesday";
    weekday[4]="Thursday";
    weekday[5]="Friday";
    weekday[6]="Saturday";
var date = digital.getDate();
var m=new Date();
    var month=new Array(12);
    month[0]="January";
    month[1]="February";
    month[2]="March";
    month[3]="April";
    month[4]="May";
    month[5]="June";
    month[6]="July";
    month[7]="August";
    month[8]="September";
    month[9]="October";
    month[10]="November";
    month[11]="December";
var year = digital.getFullYear();
var hours = digital.getHours();
var minutes = digital.getMinutes();
var seconds = digital.getSeconds();
var amOrPm = "AM";
if (hours > 11) amOrPm = "PM";
if (hours > 12) hours = hours - 12;
if (hours == 0) hours = 12;
if (minutes <= 9) minutes = "0" + minutes;
if (seconds <= 9) seconds = "0" + seconds;

dispTime = ''+weekday[day.getDay()] + " " +date + " " +month[m.getMonth()] + " " +year + " &nbsp;&nbsp; " +hours + ":" + minutes + ":" + seconds + " " + amOrPm+'';
document.getElementById('dateTimeFunction').innerHTML = dispTime;
setTimeout("clock()", 1000);
}

function date() {
var digital = new Date();
var day=new Date();
    var weekday=new Array(7);
    weekday[0]="Sunday";
    weekday[1]="Monday";
    weekday[2]="Tuesday";
    weekday[3]="Wednesday";
    weekday[4]="Thursday";
    weekday[5]="Friday";
    weekday[6]="Saturday";
var date = digital.getDate();
var m=new Date();
    var month=new Array(12);
    month[0]="January";
    month[1]="February";
    month[2]="March";
    month[3]="April";
    month[4]="May";
    month[5]="June";
    month[6]="July";
    month[7]="August";
    month[8]="September";
    month[9]="October";
    month[10]="November";
    month[11]="December";
var year = digital.getFullYear();

dispTime = ''+weekday[day.getDay()] + " " +date + " " +month[m.getMonth()] + " " +year+'';
document.getElementById('dateFunction').innerHTML = dispTime;
setTimeout("date()", 1000);
}

window.onload=function(){
clock();
date();
}