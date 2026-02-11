
function validdateDates() {
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;

  if (checkin && checkout && checkout <= checkin) {
    alert("Check-out date must be after check-in date!");
    return false;
  }
  document.querySelector("form").reset();


  alert("Booking submitted successfully!");
  return true;
}
