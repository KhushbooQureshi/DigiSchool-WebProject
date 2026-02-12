const teacherSlots = {
    Kamran: ["10:00 AM", "11:00 AM", "1:00 PM"],
    Urooj: ["9:00 AM", "12:00 PM", "3:00 PM"],
    Fatima: ["10:30 AM", "2:00 PM"],
    Amanullah: ["11:00 AM", "1:30 PM"],
    Khalida: ["9:30 AM", "12:30 PM"],
    Riaz: ["10:00 AM", "2:30 PM"],
    Ali: ["11:30 AM", "3:00 PM"],
    Saqib: ["9:00 AM", "1:00 PM"],
    Nadeem: ["12:00 PM", "4:00 PM"]
};

let bookedAppointments = []; //update time when tr changes slot

//update time slit whn trs change
function updateTimeSlots() {
    const teacher = document.getElementById("teacher").value;
    const timeSelect = document.getElementById("time");

    //reset dropdown

    timeSelect.innerHTML = '<option value = "">Select Time </option>' ; 
    if(teacher && teacherSlots[teacher])
        {
        teacherSlots[teacher].forEach(function(slot)
        {
            const option = document.createElement("option"); 
            option.value = slot ; 
            option.textContent = slot; 
            timeSelect.appendChild(option);
        }); 

    }
}


function bookAppointment() {
    const StudentName = document.getElementById("StudentName").value.trim(); 
    const ParentName = document.getElementById("ParentName").value.trim(); 
    const teacher = document.getElementById("teacher").value; 
    const date = document.getElementById("date").value; 
    const time = document.getElementById("time").value; 
    const reason = document.getElementById("reason").value.trim(); 


    //vaidation 
    if(!StudentName || !teacher || !date ||!time) {
        alert("Please fill all required fields."); 
        return;
    }

    //create a unique key 
    const appointmentKey = teacher + "_" + date +"_"+time; 

    //checking if prebooked 
    if(bookedAppointments.includes(appointmentKey)){
        alert("This time slot is taken!"); 
        return; 
    }
    //save appt
    bookedAppointments.push(appointmentKey); 
    alert("Appointment booked!"); 

}




