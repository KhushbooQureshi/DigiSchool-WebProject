//sab images select hounge 

const facultyCard=  document.querySelectorAll('.faculty-card'); 

//hover effect 

facultyCard.forEach(img =>{
    img.addEventListener('mouseenter' , () => {
        img.style.transform = 'scale(1.05)' ; 
        img.style.transition = 'transform 0.3s';
    }); 

    img.addEventListener('mouseleave', () => {
        img.style.transform='scale(1)';
    }); 

   
});