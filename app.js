const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", () => {

  const dobInput = document.getElementById("dob").value;

  if (!dobInput) {
    alert("Please select your Date of Birth");
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  // Fix negative days
  if (days < 0) {
    months--;

    const previousMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();

    days += previousMonth;
  }

  // Fix negative months
  if (months < 0) {
    years--;
    months += 12;
  }

  // Show Results
  animateValue("years", years);
  animateValue("months", months);
  animateValue("days", days);

  // Next Birthday
  let nextBirthday = new Date(
    today.getFullYear(),
    dob.getMonth(),
    dob.getDate()
  );

  if (today > nextBirthday) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  const diff = nextBirthday - today;

  const birthdayDays = Math.ceil(
    diff / (1000 * 60 * 60 * 24)
  );

  document.getElementById("birthdayText").innerHTML =
    `${birthdayDays} days remaining until your next birthday 🎉`;

  // Life Stats
  const totalDays = Math.floor(
    (today - dob) / (1000 * 60 * 60 * 24)
  );

  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  document.getElementById("lifeStats").innerHTML =
    `
    ${totalDays.toLocaleString()} Days Lived <br>
    ${totalHours.toLocaleString()} Hours Lived <br>
    ${totalMinutes.toLocaleString()} Minutes Lived
    `;
});


// Number Animation
function animateValue(id, end) {

  let start = 0;

  const duration = 1000;

  const increment = end / (duration / 10);

  const obj = document.getElementById(id);

  const timer = setInterval(() => {

    start += increment;

    if (start >= end) {
      start = end;
      clearInterval(timer);
    }

    obj.innerText = Math.floor(start);

  }, 10);
}