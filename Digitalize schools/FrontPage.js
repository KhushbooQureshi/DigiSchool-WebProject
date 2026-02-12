const principalImg = document.querySelector('#image img'); 

//hoverand zoon affect 


function zoomIn(){
    principalImg.style.transform = 'scale(1.05)'; 
    principalImg.style.transition = 'transform 0.3s'; 
}


function zoomOut(){
     principalImg.style.transform = 'scale(1)'; 
     
}

window.alert("Welcome to Hira School Website. This is a dummy website every info and picture here is sourced from google"); 

//eventlisteners 
 principalImg.addEventListener('mouseenter', zoomIn); 
 principalImg.addEventListener('mouseleave', zoomOut); 

