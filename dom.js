//Document Object Model
/*access elements on the page (by id, class, tag, css selector) */

//by id - getElementById()
const myHeading = document.getElementById("heading");
console.log(myHeading);
// by class - getElement by classname
const myclass = document.getElementsByClassName("myclass")// array
console.log(myclass[1]);
// by tag - getElementByTagName()
const paragraphs = document.getElementsByTagName("p");
console.log(paragraphs[1]);
// by CSS selectors -queryselector()
const classselector = document.querySelector(".myclass");
console.log(classselector);
// removing element - element.remove()
myHeading.remove();
// create element - document.createelement()
let newheading = document.createElement("h1");
newheading.textContent = "New strathmore";
const mydiv = document.getElementById("mydiv");
//append()
mydiv.append(newheading)
//properties
//textcontent - get or set text iside element
paragraphs[1].textContent = "semester sept-dec";
//innnerHTML - get or set content insibe an element
paragraphs[0].innerHTML = "<button>Register</button>";
// get or set attribute of element- element.attr
const myimg = document.getElementById("myimg");
myimg.src = "https://twoplaidaprons.com/wp-content/uploads/2022/05/shrimp-fried-rice-on-plate-thumbnail.jpg"
//get or set CSS style - element.style.styleProperty
myimg.style.width="50%";
myimg.style.borderRadius = "25px";
newHeading.style.textDecoration = "underline";
//elements
function getproduct(){
    //get value of input element - element.value
    let num1 = document.getElementById('num1').Value;
    let num2 = document.getElementById('num2').Value;
    let product =num1*num2;
    console.log("product is "+product);
    let result = document.getElementById('result');
    result.textContent = "product is " +product;
    result.style.color = "red";
}