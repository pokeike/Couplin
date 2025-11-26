console.log(" hello external JS");
// sigle line comment
/* multy line comment */
// variable , data type and identifiers
// declaring variables let, var, const
/* data type: number, string, boolean ,null, undefined' array aobject*/ 
let frstman= "michael";//string  
let age ;// undefined
let height=10.3;// number
let mark=50;//number
let isRegistered=true;// boolean
let unit=null;//null
// chekinng for data types- typeof
console.log(typeof firstname);
//arrays
let namesofstudents = ["john", "joy","jack"];
// accesing array elements -array[index]
console.log("the third student is "+ namesofstudents[1]);
//objects have properties and methods
let student={
    //properties-name:value
    studentname:"grace",
    studentnumber: 12345,
    isEnrolled: true,
    //method
    studentDetails: function(){
        console.log(this.studentname+ "is studentnumber" + this.studentnumber + "is inrolled?" +this.isEnrolled);
    }
}
//accessing object properties -object.propertyname
console.log(student.studentname+"is student number"+student.studentnumber);
//accessing object method- object.methodname()
student.studentDetails();
// function
function Hello(){
    console.log("Hello function");
}
//caling a function
Hello();
// function with parameters
function helloUser(user){
    console.log("Hello "+user);
}
helloUser("michael njogu");
helloUser("mary");
//function with return
function product(num1,num2){
    return num1*num2;
}
let myproduct = product(20,40);
console.log(myproduct);
// if else statements
let myage = 18;
if (myage < 18){
    console.log("cannot vote");
} else if (myage > 18){
    console.log("can vote")
} else{
   console.log("first time voting");
}
// switch statements
let dayofweek = 4;
switch (dayofweek){
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday");
        break;  
    case 3:
        console.log("wed");
        break;
    default:
        console.log("between wed and mon");
}
//for loops
for(let i =0; i < 5; i++){
    console.log("statement" +i);
}
//while loop
let j =1;
while(j <= 6){
    console.log(j+ "times");
    j = j+2;
}
// const - constant variables
const pi =3.14;
console.log(dayofweek);

//block scope
{
    let myMarks = 70; //block scope
}
//console.log(myMarks); error