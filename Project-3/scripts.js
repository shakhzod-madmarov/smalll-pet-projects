const month = document.getElementById("month");
const week = document.getElementById("week");
const day = document.getElementById("day");
const year = document.getElementById("year");

const date = new Date();

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

month.textContent = monthNames[date.getMonth()];

const weekdayNames = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

week.textContent = weekdayNames[date.getDay() - 1];

day.textContent = date.getDate();

year.textContent = date.getFullYear();
