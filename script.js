
const params = new URLSearchParams(window.location.search);

const resource = params.get("resource");

document.getElementById("resourceName").innerText =
    "Booking: " + resource;


// Show correct form

const guestHouseForm = document.getElementById("guestHouseForm");
const roomForm = document.getElementById("roomForm");


if(resource === "Guest House")
{
    guestHouseForm.style.display = "block";
}
else
{
    roomForm.style.display = "block";
}


// Disable past dates

let today = new Date();

let formattedDate = today.getFullYear() + "-" +
    String(today.getMonth()+1).padStart(2,'0') + "-" +
    String(today.getDate()).padStart(2,'0');


const date = document.getElementById("date");
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");


// For Library/SAC date

if(date)
{
    date.min = formattedDate;
}


// For Guest House dates

if(checkIn)
{
    checkIn.min = formattedDate;
}


if(checkOut)
{
    checkOut.min = formattedDate;
}


// Checkout cannot be before check-in

if(checkIn)
{
    checkIn.addEventListener("change", function(){

        checkOut.min = checkIn.value;

    });
}


// Booking button validation

const bookBtn = document.getElementById("bookBtn");


bookBtn.addEventListener("click", function(){


    const todayDate = new Date();
    todayDate.setHours(0,0,0,0);



    // Library / SAC booking date check

    if(date && date.value)
    {
        const selected = new Date(date.value);

        if(selected < todayDate)
        {
            alert("Cannot book a past date");
            date.value = "";
            return;
        }
    }



    // Guest House check-in date check

    if(checkIn && checkIn.value)
    {
        const selected = new Date(checkIn.value);

        if(selected < todayDate)
        {
            alert("Cannot book a past check-in date");
            checkIn.value = "";
            return;
        }
    }



    // Guest House check-out date check

    if(checkOut && checkOut.value)
    {
        const selected = new Date(checkOut.value);

        if(selected < todayDate)
        {
            alert("Cannot book a past check-out date");
            checkOut.value = "";
            return;
        }
    }

// Check checkout is after check-in

if(checkIn && checkOut && checkIn.value && checkOut.value)
{
    let inDate = new Date(checkIn.value);
    let outDate = new Date(checkOut.value);

    if(outDate < inDate)
    {
        alert("Check-out date cannot be before check-in date");
        checkOut.value = "";
        return;
    }
}

    // Check required fields

    if(resource === "Guest House")
    {

        if(!checkIn.value || !checkOut.value)
        {
            alert("Please select check-in and check-out dates");
            return;
        }


        const guests = document.getElementById("guests");

        if(!guests.value)
        {
            alert("Enter number of guests");
            return;
        }

    }
    else
    {

        if(!date.value)
        {
            alert("Please select a date");
            return;
        }


        const startTime = document.getElementById("startTime");
        const endTime = document.getElementById("endTime");


        if(!startTime.value || !endTime.value)
        {
            alert("Please select start and end time");
            return;
        }

    }



    // Purpose check

    const purpose = document.getElementById("purpose");


    if(!purpose.value.trim())
    {
        alert("Please enter purpose of booking");
        return;
    }



  // Save booking

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

let newBooking = {
    resource: resource,
    purpose: purpose.value
};


if(resource === "Guest House")
{
    newBooking.checkIn = checkIn.value;
    newBooking.checkOut = checkOut.value;
    newBooking.guests = document.getElementById("guests").value;
}
else
{
    newBooking.date = date.value;
    newBooking.startTime = document.getElementById("startTime").value;
    newBooking.endTime = document.getElementById("endTime").value;
}


// Add booking

bookings.push(newBooking);


localStorage.setItem(
    "bookings",
    JSON.stringify(bookings)
);


alert("Booking confirmed!");

window.location.href = "mybookings.html";

});
const loginButton = document.querySelector(".login");

const username = localStorage.getItem("username");

if(loginButton && username)
{
    loginButton.innerText = "Hi, " + username;
}