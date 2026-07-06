let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

let bookingList = document.getElementById("bookingList");


bookings.forEach(function(booking,index){

    let row = document.createElement("tr");


    let dateTime = "";

    if(booking.resource === "Guest House")
    {
        dateTime =
        booking.checkIn + " to " + booking.checkOut;
    }
    else
    {
        dateTime =
        booking.date;
    }


    let time = "";

    if(booking.resource === "Guest House")
    {
        time = booking.guests + " Guests";
    }
    else
    {
        time =
        booking.startTime + " - " + booking.endTime;
    }


    row.innerHTML = `
        <td>${booking.resource}</td>
        <td>${dateTime}</td>
        <td>${time}</td>
        <td>Confirmed</td>
        <td>${booking.purpose}</td>
            <td>
           <button onclick="cancelBooking(${index})">
          Cancel
            </button>
              </td>
              `;


    bookingList.appendChild(row);
    

});
function cancelBooking(index)
{
    bookings.splice(index,1);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    location.reload();
}