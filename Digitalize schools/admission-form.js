document.getElementById('admissionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = new FormData(this);
    const data = {};
    
    formData.forEach((value, key) => {
        if (data[key]) {
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    });

    console.log('Form submitted with data:', data);
    
    // Show success message
    alert('Application submitted successfully! We will contact you soon.');
    
    // Reset form
    this.reset();
});
