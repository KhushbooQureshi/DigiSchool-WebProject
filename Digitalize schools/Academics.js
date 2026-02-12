//sab images select hounge 

const cardImages = document.querySelectorAll('.edu-card img'); 

//hover effect 

cardImages.forEach(img =>{
    img.addEventListener('mouseenter' , () => {
        img.style.transform = 'scale(1.05)' ; 
        img.style.transition = 'transform 0.3s';
    }); 

    img.addEventListener('mouseleave', () => {
        img.style.transform='scale(1)';
    }); 

    img.addEventListener('click' , () => {
        alert('You clicked on an image');
    }); 
});