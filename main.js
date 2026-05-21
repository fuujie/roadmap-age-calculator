const { DateTime } = luxon;

flatpickr("#birthdate", {
  enableTime: true,
  dateFormat: "Y-m-d H:i",
});

document.getElementById("submit").addEventListener("click", (e) => {
  e.preventDefault();
  const preview = document.querySelector(".preview");
  preview.classList.remove("d-none");
  calculateAge();
});

function calculateAge() {
  const dateElement = document.getElementById("birthdate");
  const result = document.getElementById("ageResult");

  const birthDate = DateTime.fromFormat(dateElement.value, "yyyy-MM-dd HH:mm");
  const currentDate = DateTime.now();

  const diff = currentDate.diff(birthDate, ["years", "months", "days"]);

  const years = Math.floor(diff.years);
  const months = Math.floor(diff.months);
  const days = Math.floor(diff.days);

  result.textContent = `${years} years, ${months} months, ${days} days`;
}
