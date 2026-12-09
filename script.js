const themeButton = document.getElementById("themeBtn");

function setTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);

  if (theme === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark");
    themeButton.textContent = "Dark mode";
  }
}

let savedTheme = localStorage.getItem("theme");
if (savedTheme === null) {
  savedTheme = "light";
}
setTheme(savedTheme);

themeButton.addEventListener("click", function () {
  let newTheme = "dark";
  if (document.body.classList.contains("dark")) {
    newTheme = "light";
  }
  setTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

function clearMessages(ids) {
  ids.forEach(function (id) {
    document.getElementById(id).textContent = "";
  });
}

function setError(id, message) {
  document.getElementById(id).textContent = message;
}

function isValidEmail(email) {
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

const bookingForm = document.getElementById("bookingForm");

if (bookingForm !== null) {
  const bookingIds = ["nameError", "emailError", "phoneError", "dateError", "destError", "accError", "peopleError", "nightsError", "bookingSuccess"];
  const dateInput = document.getElementById("travelDate");

  let today = new Date();
  let year = today.getFullYear();
  let month = String(today.getMonth() + 1).padStart(2, "0");
  let day = String(today.getDate()).padStart(2, "0");
  let todayString = year + "-" + month + "-" + day;
  dateInput.min = todayString;

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearMessages(bookingIds);

    let name = document.getElementById("fname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.replace(/\s/g, "");
    let date = dateInput.value;
    let destination = document.getElementById("destination");
    let selected = document.querySelector('input[name="accommodation"]:checked');
    let people = parseInt(document.getElementById("people").value);
    let nights = parseInt(document.getElementById("nights").value);
    let valid = true;

    if (name.length < 2) {
      setError("nameError", "Please enter your full name");
      valid = false;
    }

    if (!isValidEmail(email)) {
      setError("emailError", "Please enter a valid email, e.g. name@example.com");
      valid = false;
    }

    let phonePattern = /^(\+266)?[0-9]{8}$/;
    if (!phonePattern.test(phone)) {
      setError("phoneError", "Enter an 8 digit phone number, e.g. 55765675");
      valid = false;
    }

    if (date === "") {
      setError("dateError", "Please choose a travel date");
      valid = false;
    } else if (date < todayString) {
      setError("dateError", "The travel date cannot be in the past");
      valid = false;
    }

    if (destination.value === "") {
      setError("destError", "Please choose a destination");
      valid = false;
    }

    if (!selected) {
      setError("accError", "Please choose accommodation");
      valid = false;
    }

    if (isNaN(people) || people < 1 || people > 20) {
      setError("peopleError", "Enter between 1 and 20 people");
      valid = false;
    }

    if (isNaN(nights) || nights < 1 || nights > 30) {
      setError("nightsError", "Enter between 1 and 30 nights");
      valid = false;
    }

    if (valid) {
      let total = Number(selected.dataset.price) * people * nights;
      let destinationName = destination.options[destination.selectedIndex].text;

      bookingForm.reset();

      document.getElementById("bookingSuccess").textContent =
        "Thank you " + name + "! Your booking request for " + destinationName +
        " on " + date + " (" + people + " people, " + nights + " nights) has been received. " +
        "Estimated accommodation cost: M" + total.toLocaleString() + ". We will contact you on " + email + ".";
    }
  });

  bookingForm.addEventListener("reset", function () {
    clearMessages(bookingIds);
  });
}

const calcButton = document.getElementById("calcBtn");

if (calcButton !== null) {
  const calcActivity = document.getElementById("calcActivity");
  const calcAcc = document.getElementById("calcAcc");
  const calcPeople = document.getElementById("calcPeople");
  const calcNights = document.getElementById("calcNights");
  const calcResult = document.getElementById("calcResult");

  function showCalcMessage(text, isError) {
    calcResult.className = isError ? "error" : "success";
    calcResult.innerHTML = text;
  }

  calcButton.addEventListener("click", function () {
    let people = parseInt(calcPeople.value);
    let nights = parseInt(calcNights.value);

    if (calcActivity.value === "" || calcAcc.value === "") {
      showCalcMessage("Please choose an activity and accommodation.", true);
      return;
    }

    if (isNaN(people) || people < 1) {
      showCalcMessage("Please enter at least 1 person.", true);
      return;
    }

    if (isNaN(nights) || nights < 1) {
      showCalcMessage("Please enter at least 1 night.", true);
      return;
    }

    let activityOption = calcActivity.options[calcActivity.selectedIndex];
    let minGroup = Number(activityOption.dataset.min);
    let maxGroup = Number(activityOption.dataset.max);

    if (people < minGroup || people > maxGroup) {
      showCalcMessage("This activity is for " + minGroup + " to " + maxGroup + " people.", true);
      return;
    }

    let activityTotal = Number(calcActivity.value) * people;
    let accommodationTotal = Number(calcAcc.value) * people * nights;
    let total = activityTotal + accommodationTotal;

    showCalcMessage(
      "Activity: M" + activityTotal.toLocaleString() + "<br>" +
      "Accommodation: M" + accommodationTotal.toLocaleString() + "<br>" +
      "<strong>Total: M" + total.toLocaleString() + "</strong>",
      false
    );
  });

  document.getElementById("calcReset").addEventListener("click", function () {
    calcActivity.value = "";
    calcAcc.value = "";
    calcPeople.value = 1;
    calcNights.value = 1;
    calcResult.textContent = "";
    calcResult.className = "";
  });
}

const messageForm = document.getElementById("MessageForm");

if (messageForm !== null) {
  const messageIds = ["msgNameError", "msgEmailError", "msgSubjectError", "msgTextError", "msgSuccess"];

  messageForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearMessages(messageIds);

    let name = document.getElementById("msgName").value.trim();
    let email = document.getElementById("msgEmail").value.trim();
    let subject = document.getElementById("msgSubject").value.trim();
    let text = document.getElementById("msgText").value.trim();
    let valid = true;

    if (name.length < 2) {
      setError("msgNameError", "Please enter your name");
      valid = false;
    }

    if (!isValidEmail(email)) {
      setError("msgEmailError", "Please enter a valid email, e.g. name@example.com");
      valid = false;
    }

    if (subject === "") {
      setError("msgSubjectError", "Please enter a subject");
      valid = false;
    }

    if (text.length < 10) {
      setError("msgTextError", "Your message must be at least 10 characters");
      valid = false;
    }

    if (valid) {
      messageForm.reset();
      document.getElementById("msgSuccess").textContent =
        "Thank you " + name + "! Your message has been sent. We will reply to " + email + " soon.";
    }
  });

  messageForm.addEventListener("reset", function () {
    clearMessages(messageIds);
  });
}

const searchBox = document.getElementById("searchBox");
const filterBox = document.getElementById("filterBox");

if (searchBox !== null && filterBox !== null) {
  const items = document.querySelectorAll(".item");
  const noResults = document.getElementById("noResults");

  function showItems() {
    let word = searchBox.value.toLowerCase().trim();
    let category = filterBox.value;
    let count = 0;

    items.forEach(function (item) {
      let caption = item.querySelector("figcaption").textContent.toLowerCase();
      let matchesWord = caption.includes(word);
      let matchesCategory = category === "all" || item.dataset.category === category;

      if (matchesWord && matchesCategory) {
        item.classList.remove("d-none");
        count = count + 1;
      } else {
        item.classList.add("d-none");
      }
    });

    if (count === 0) {
      noResults.classList.remove("d-none");
    } else {
      noResults.classList.add("d-none");
    }
  }

  searchBox.addEventListener("input", showItems);
  filterBox.addEventListener("change", showItems);
}

const bigBox = document.getElementById("bigBox");
const bigImg = document.getElementById("bigImg");

if (bigBox !== null) {
  document.querySelectorAll(".pic").forEach(function (pic) {
    pic.addEventListener("click", function () {
      bigImg.src = pic.src;
      bigImg.alt = pic.alt;
      bigBox.classList.remove("d-none");
    });
  });

  bigBox.addEventListener("click", function () {
    bigBox.classList.add("d-none");
  });
}
