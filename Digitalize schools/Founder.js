
const founderImg = document.querySelector('#image img'); 

//zooming in and out functions 

function zoomIn(){
    founderImg.style.transform = 'scale(1.05)'; 
    founderImg.style.transition = 'transform 0.3s'; 
}


function zoomOut(){
    founderImg.style.transform = 'scale(1)'; 
     
}

function showFounderInfo(){
    alert(
        "Founder: Mr. Nadeem\n" +
        "Educational Background:\n" +
        "- Schooling: ABC School Sukkur\n" +
        "- FSc.: Islamia College Sukkur\n" +
        "- Undergraduate: Sindh University\n" +
        "- Postgraduate: Sindh University\n\n" 
    ); 
}

//eventlisteners 
founderImg.addEventListener('mouseenter', zoomIn); 
founderImg.addEventListener('mouseleave', zoomOut); 
founderImg.addEventListener('click', showFounderInfo); 
