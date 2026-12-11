//-------------------- Website  ---------------------------//
//--------- 2 pill Bag  --------//
document.getElementById("BTPC").onmouseover = function() {mouseOverBag1()};
document.getElementById("BTPC").onmouseout = function() {mouseOutBag1()};
function mouseOverBag1() {
  document.getElementById("BTPC").style.color = "#04fc08";
  document.getElementById("pillOne").style.width = "30rem";
  document.getElementById("BTPCContent").style.display = "flex";
  document.getElementById("showPillbag-h1-1").style.display = "none";
}
function mouseOutBag1() {
  document.getElementById("BTPC").style.color = "black";
  document.getElementById("pillOne").style.width = "20rem";
  document.getElementById("BTPCContent").style.display = "none";
  document.getElementById("showPillbag-h1-1").style.display = "block";
}
//--------- 3 pill Bag  --------//
document.getElementById("BTHPC").onmouseover = function() {mouseOverBag2()};
document.getElementById("BTHPC").onmouseout = function() {mouseOutBag2()};
function mouseOverBag2() {
  document.getElementById("BTHPC").style.color = "#04fc08";
  document.getElementById("pillTwo").style.width = "30rem";
  document.getElementById("BTHPCContent").style.display = "flex";
  document.getElementById("showPillbag-h1-2").style.display = "none";
  document.getElementById("BTHPC").style.marginLeft = "-40rem";
}
function mouseOutBag2() {
  document.getElementById("BTHPC").style.color = "black";
  document.getElementById("pillTwo").style.width = "20rem";
  document.getElementById("BTHPCContent").style.display = "none";
  document.getElementById("showPillbag-h1-2").style.display = "block";
  document.getElementById("BTHPC").style.marginLeft = "0rem";
}
//--------- 4 pill Bag  --------//
document.getElementById("BFPC").onmouseover = function() {mouseOverBag3()};
document.getElementById("BFPC").onmouseout = function() {mouseOutBag3()};
function mouseOverBag3() {
  document.getElementById("BFPC").style.color = "#04fc08";
  document.getElementById("pillThree").style.width = "30rem";
  document.getElementById("BFPCContent").style.display = "flex";
  document.getElementById("showPillbag-h1-3").style.display = "none";
}
function mouseOutBag3() {
  document.getElementById("BFPC").style.color = "black";
  document.getElementById("pillThree").style.width = "20rem";
  document.getElementById("BFPCContent").style.display = "none";
  document.getElementById("showPillbag-h1-3").style.display = "block";
}






















//-------------------- Mobile  ---------------------------//
//--------- Dark Mode --------//
var checkbox = document.getElementById('switch');
checkbox.addEventListener('change', function() {
  if (this.checked) {
    console.log("Checkbox is checked..");
    window.location.reload();
  } else {
    console.log("Checkbox is not checked..");
    DarkMode()
  
  }
});
var backgroundElement = document.getElementById('backgroundElement');
var backgroundElement2 = document.getElementById('backgroundElement2');
function DarkMode(){
  
  
  changeBackgroundcolor()
  changeNavlogo()
  changeOpenNavbtn()
  Darktext()
  changebackgroundImg()
  darkAboutUsTriangle()
  darkMobileBenefitsTriangle()
  darkMobileOurPromisTriangle()
  darkMobileBuyNowTriangle()
  darkMobileChooseTriangle()
  darkMobileContactTriangle()
  darkMobileResponsabilidadTriangle()
  DarkChooseblock()

  darkFooter()
  DarkHeroImg()

}
//--------- Nav Header --------//
function changeBackgroundcolor(){
  document.body.style.background = "#1E1E1E";
}
function changeNavlogo(){
  document.getElementsByClassName("slogo")[0].src = "Images/Logos/boostIcon.webp";
}
function changeOpenNavbtn(){
  document.getElementById("openNav").style.color = "#04fc08";
}
//--------- Hero Section --------//
function changebackgroundImg(){
document.getElementById("backgroundElement").style.backgroundImage="url(Images/Img/sunSet.webp)"; // specify the image path here
}
//--------- About Us Section --------//
function darkAboutUsTriangle(){
  const image = document.getElementById('About-Us-triangle-Right');
image.src = 'Images/Img/shape3.webp';
}
//--------- Benefits Section --------//
function darkMobileBenefitsTriangle(){
  const image = document.getElementById('Mobile-Benefits-triangle-left');
image.src = 'Images/Img/shape4.webp';
}
//--------- Our Promis Section --------//
function darkMobileOurPromisTriangle(){
  const image = document.getElementById('Mobile-Our-Promis-triangle-Right');
image.src = 'Images/Img/shape3.webp';
}
//--------- Buy Now Section --------//
function darkMobileBuyNowTriangle(){
  const image = document.getElementById('Mobile-Buy-Now-triangle-left');
image.src = 'Images/Img/shape4.webp';
}
//--------- Choose Section --------//
function darkMobileChooseTriangle(){
  const image = document.getElementById('Mobile-Choose-triangle-Right');
image.src = 'Images/Img/shape3.webp';
}
function DarkChooseblock(){
  document.getElementById("showPillbag-h1-1").style.color = "#ffffff";
  document.getElementById("showPillbag-h1-2").style.color = "#ffffff";
  document.getElementById("showPillbag-h1-3").style.color = "#ffffff";
}
//--------- Contact Section --------//
function darkMobileContactTriangle(){
  const image = document.getElementById('Mobile-Contact-triangle-left');
image.src = 'Images/Img/shape4.webp';
}
//--------- Responsabilidad Section --------//
function darkMobileResponsabilidadTriangle(){
  const image = document.getElementById('Mobile-Responsabilidad-triangle-Right');
image.src = 'Images/Img/shape3.webp';
}
function Darktext(){
  document.getElementById("Darktext").style.color = "#ffffff";
  document.getElementById("Darktext2").style.color = "#ffffff";
  document.getElementById("Darktext3").style.color = "#ffffff";
  document.getElementById("Darktext4").style.color = "#ffffff"; 
  document.getElementById("Darktext5").style.color = "#ffffff";
  document.getElementById("Darktext6").style.color = "#ffffff";
  document.getElementById("Darktext7").style.color = "#ffffff";
}
//--------- Footer Section --------//
function darkFooter(){
  var myElement = document.getElementById("Darkfooter");
  myElement.style.backgroundColor ="#7C7C7C";
}










//--------- Benefits  --------//
  const btn1 = document.getElementById('Mobile-Benefits-Btn-MDLEDC');
  const MDLEDCcontent = document.getElementById('Mobile-Benefits-Btn-MDLEDC-content');
  btn1.addEventListener("click", () => {
    MDLEDCcontent.style.display = "flex";
  });
  const btn2 = document.getElementById('Mobile-Benefits-Btn-RDE');
  const RDEcontent = document.getElementById('Mobile-Benefits-Btn-RDE-content');
  btn2.addEventListener("click", () => {
    RDEcontent.style.display = "flex";
  });
  const btn3 = document.getElementById('Mobile-Benefits-Btn-MDM');
  const MDMcontent = document.getElementById('Mobile-Benefits-Btn-MDM-content');
  btn3.addEventListener("click", () => {
    MDMcontent.style.display = "flex";
  });
  const btn4 = document.getElementById('Mobile-Benefits-Btn-ADLPDM');
  const ADLPDMcontent = document.getElementById('Mobile-Benefits-Btn-ADLPDM-content');
  btn4.addEventListener("click", () => {
    ADLPDMcontent.style.display = "flex";

  });
//------- Mobile-Choose ------//
  function rotateBtn(){
    var element = document.getElementById('twoPastillas');
    var element2 = document.getElementById('threePastillas');
    var element3 = document.getElementById('fourPastillas');

    element3.style.transform = 'rotate(0deg)';
    element2.style.transform = 'rotate(0deg)';
    element.style.transform = 'rotate(0deg)';
  }
//------- Mobile-Choose-Block-One ------//
  function showhidenOne(){
    var element = document.getElementById('Hidden-child-div-one');
    element.style.display = 'flex';
  }
  function hideOne(){
    var element = document.getElementById('Title-Btn-child-div-one');
    element.style.display = 'none';
  }
  function ul2pills(){
    // Create a new ul element
    var ul = document.createElement('ul');
    
    // Get the parent element where you want to append the ul
    var parentElement = document.getElementById('CheckList-child-div-one'); // Replace 'parentElementId' with the ID of the parent element
    
    // Append the ul to the parent element
    parentElement.appendChild(ul);
    
    // Create list items (li) and append them to the ul
    var listItem1 = document.createElement('li');
    var listItem2 = document.createElement('li');
    var listItem3 = document.createElement('li');
    var listItem4 = document.createElement('li');
    var listItem5 = document.createElement('li');

    // Set text content for list items
    listItem1.textContent = '✓ TRATA(112Lt-150Lt) 2 TANQUES';
    listItem2.textContent = '✓ Ahorra dinero en la gasolinera';
    listItem3.textContent = '✓ Reduce emisiones y gases';
    listItem4.textContent = '✓ Aumentar el poder y el rendimiento';
    listItem5.textContent = '✓ Reducir los costos de mantenimiento';

    // Append list items to the ul
    ul.appendChild(listItem1);
    ul.appendChild(listItem2);
    ul.appendChild(listItem3);
    ul.appendChild(listItem4);
    ul.appendChild(listItem5);
  
  }
  function render2pills(){
    hideOne()
    ul2pills()
    rotateBtn()
    showhidenOne()
  }
  let called = false; 
  function calledOnce() {
      if (!called) {
          // Your code here
          render2pills()
          console.log("Function called!");
          called = true;
      }
  }
  const Xclose = document.getElementById('fa-solid fa-x');
  Xclose.addEventListener("click", () => {
    closePopup()
  });
  const OpenCbtn = document.getElementById('Btn-child-div-contianer-one');
  OpenCbtn.addEventListener("click", () => {
    openPopup()
  });

  function openPopup() {
    document.getElementById('overlay').style.display = 'block';
    document.getElementById('popup').style.display = 'block';
  }
  function closePopup() {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('popup').style.display = 'none';
  }
  function buyFromPlace(place) {
    alert('You chose to buy from ' + place + '.');
    closePopup();
  }
  const webOpenCbtnTwo = document.getElementById('Bag-pills-container-content-two');
  webOpenCbtnTwo.addEventListener("click", () => {
    webopenPopupTwo()
  });
  function webopenPopupTwo() {
    document.getElementById('webPopupTwo').style.display = 'flex';
  }
  const webXcloseTwo = document.getElementById('fa-solid-fa-x-web');
  webXcloseTwo.addEventListener("click", () => {
    webClosePopupTwo()
  });
  function webClosePopupTwo() {
    document.getElementById('webPopupTwo').style.display = 'none';
  }
//------- Mobile-Choose-Block-Two ------//
  function showhidenTwo(){
    var element = document.getElementById('Hidden-child-div-Two');
    element.style.display = 'flex';
  }
  function hideTwo(){
    var element = document.getElementById('Title-Btn-child-div-Two');
    element.style.display = 'none';
  }
  function ul3pills(){
    // Create a new ul element
    var ul = document.createElement('ul');
    
    // Get the parent element where you want to append the ul
    var parentElement = document.getElementById('CheckList-child-div-Two'); // Replace 'parentElementId' with the ID of the parent element
    
    // Append the ul to the parent element
    parentElement.appendChild(ul);
    
    // Create list items (li) and append them to the ul
    var listItem1 = document.createElement('li');
    var listItem2 = document.createElement('li');
    var listItem3 = document.createElement('li');
    var listItem4 = document.createElement('li');
    var listItem5 = document.createElement('li');

    // Set text content for list items
    listItem1.textContent = '✓ TRATA(168Lt-225Lt) 3 TANQUES';
    listItem2.textContent = '✓ Ahorra dinero en la gasolinera';
    listItem3.textContent = '✓ Reduce emisiones y gases';
    listItem4.textContent = '✓ Aumentar el poder y el rendimiento';
    listItem5.textContent = '✓ Reducir los costos de mantenimiento';

    // Append list items to the ul
    ul.appendChild(listItem1);
    ul.appendChild(listItem2);
    ul.appendChild(listItem3);
    ul.appendChild(listItem4);
    ul.appendChild(listItem5);
  
  }
  function render3pills(){
    hideTwo()
    ul3pills()
    rotateBtn()
    showhidenTwo()
  }
  let ShowTwo = false; 
  function calledOnceTwo() {
      if (!ShowTwo) {
          // Your code here
          render3pills()
          console.log("Function called!");
          ShowTwo = true;
      }
  }
  const Xclose2 = document.getElementById('fa-solid fa-x-2');
  Xclose2.addEventListener("click", () => {
    closePopup2()
  });
  const OpenCbtn2 = document.getElementById('Btn-child-div-contianer-Two');
  OpenCbtn2.addEventListener("click", () => {
    openPopup2()
  });
  function openPopup2() {
    document.getElementById('overlay2').style.display = 'block';
    document.getElementById('popup2').style.display = 'block';
  }
  function closePopup2() {
    document.getElementById('overlay2').style.display = 'none';
    document.getElementById('popup2').style.display = 'none';
  }
  const webOpenCbtn = document.getElementById('Bag-pills-container-content-one');
  webOpenCbtn.addEventListener("click", () => {
    webopenPopup()
  });
  function webopenPopup() {
    document.getElementById('webPopupOne').style.display = 'flex';
  }
  const webXclose = document.getElementById('fa-solid-fa-x-web-two');
  webXclose.addEventListener("click", () => {
    webClosePopup()
  });
  function webClosePopup() {
    document.getElementById('webPopupOne').style.display = 'none';
  }
//------- Mobile-Choose-Block-Three ------//
  function showhidenThree(){
    var element = document.getElementById('Hidden-child-div-Three');
    element.style.display = 'flex';
  }
  function hideThree(){
    var element = document.getElementById('Title-Btn-child-div-Three');
    element.style.display = 'none';
  }
  function ul4pills(){
    // Create a new ul element
    var ul = document.createElement('ul');
    
    // Get the parent element where you want to append the ul
    var parentElement = document.getElementById('CheckList-child-div-Three'); // Replace 'parentElementId' with the ID of the parent element
    
    // Append the ul to the parent element
    parentElement.appendChild(ul);
    
    // Create list items (li) and append them to the ul
    var listItem1 = document.createElement('li');
    var listItem2 = document.createElement('li');
    var listItem3 = document.createElement('li');
    var listItem4 = document.createElement('li');
    var listItem5 = document.createElement('li');

    // Set text content for list items
    listItem1.textContent = '✓ TRATA(224Lt-300Lt) 4 TANQUES';
    listItem2.textContent = '✓ Ahorra dinero en la gasolinera';
    listItem3.textContent = '✓ Reduce emisiones y gases';
    listItem4.textContent = '✓ Aumentar el poder y el rendimiento';
    listItem5.textContent = '✓ Reducir los costos de mantenimiento';

    // Append list items to the ul
    ul.appendChild(listItem1);
    ul.appendChild(listItem2);
    ul.appendChild(listItem3);
    ul.appendChild(listItem4);
    ul.appendChild(listItem5);
  
  }
  function render4pills(){
    hideThree()
    ul4pills()
    rotateBtn()
    showhidenThree()
  }
  let called3 = false;
  function calledOnce4() {
    
    if (!called3) {
        // Your code here
        render4pills()
        console.log("Function called!");
        called3 = true;
    }
  }
  const Xclose3 = document.getElementById('fa-solid fa-x-3');
  Xclose3.addEventListener("click", () => {
    closePopup3()
  });
  const OpenCbtn3 = document.getElementById('Btn-child-div-contianer-Three');
  OpenCbtn3.addEventListener("click", () => {
    console.log("it works")
    openPopup3()
  });
  function openPopup3() {
    document.getElementById('overlay3').style.display = 'block';
    document.getElementById('popup3').style.display = 'block';
  }
  function closePopup3() {
    document.getElementById('overlay3').style.display = 'none';
    document.getElementById('popup3').style.display = 'none';
  }
  const webOpenCbtnThree = document.getElementById('Bag-pills-container-content-three');
  webOpenCbtnThree.addEventListener("click", () => {
    webopenPopupThree()
  });

  function webopenPopupThree() {
    document.getElementById('webPopupThree').style.display = 'flex';
  }
  const webXcloseThree = document.getElementById('fa-solid-fa-x-web-three');
  webXcloseThree.addEventListener("click", () => {
    webClosePopupThree()
  });
  function webClosePopupThree() {
    document.getElementById('webPopupThree').style.display = 'none';
  }
//------- Mobile-Choose-Block-Three ------//
  // Get the parent div
  const parentDiv = document.querySelector('.parent-div');
  // Get all child divs
  const childDivs = parentDiv.querySelectorAll('.child-div');
  // Add event listener to each child div
  childDivs.forEach(childDiv => {
    childDiv.addEventListener('click', function(event) {
      // Reset background color for all child divs
      childDivs.forEach(div => {
        div.classList.remove('clicked');
      });

      // Add class to the clicked div
      event.target.classList.add('clicked');

      // Log the text content of the clicked child div
      rotateBtn()

      let choosen = event.target.textContent
    
      let done =(parseInt(choosen))

      if (done === 2) {
      calledOnce()
      }else if(done === 3){
      calledOnceTwo()
          
      }else if(done === 4){
        calledOnce4()
      }



      // Perform another action on the other two child divs
      
    });
  });
//------- Mobile-Popup-Block ------//
   // Function to check if an element is in the viewport
   function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }
  // Function to handle scroll event
  function handleScroll() {
    const animatedButton = document.getElementById('animatedButton');

    if (isInViewport(animatedButton)) {
      animatedButton.classList.add('active');
    } else {
      animatedButton.classList.remove('active');
    }
  }
  // Add event listener for scroll event
  window.addEventListener('scroll', handleScroll);
  //------- Mobile-Popup-Block ------//
  function ShowProduct() {
    var x = document.getElementById("Mobile-Product-Hiden-Content");
    if (x.style.display === "none") {
      x.style.display = "block";
    } else {
      x.style.display = "none";
    }
  }
  const Product = document.getElementById('Mobile-Product-Btn');
  Product.addEventListener("click", () => {
    console.log("it works")
    ShowProduct()
  });
  function ShowLearn() {
    var x = document.getElementById("Learn-Hiden-Content");
    if (x.style.display === "none") {
      x.style.display = "block";
    } else {
      x.style.display = "none";
    }
  }
  const Learn = document.getElementById('mobile-Learn-Btn');
  Learn.addEventListener("click", () => {
    ShowLearn()
  });
  function ShowResources() {
    var x = document.getElementById("Resources-Hiden-Content");
    if (x.style.display === "none") {
      x.style.display = "block";
    } else {
      x.style.display = "none";
    }
  }
  const Resources = document.getElementById('mobile-Resources-Btn');
  Resources.addEventListener("click", () => {
    ShowResources()
  });





  const modal = document.getElementById('modal')
  const modalCloseBtn = document.getElementById('modal-close-btn')
  const consentForm = document.getElementById('consent-form')
  const modalText = document.getElementById('modal-text')
  const declineBtn = document.getElementById('decline-btn')
  const modalChoiceBtns = document.getElementById('modal-choice-btns')
  
  setTimeout(function(){
      modal.style.display = 'flex'
  })
  
  modalCloseBtn.addEventListener('click', function(){
      modal.style.display = 'none'
  }) 
  
  declineBtn.addEventListener('click', function(){
         modal.style.display = 'none'
  }) 
  

  




