//ALL VARIABLES AND DOC SELECTIONS
const showModal = document.querySelector("#showModal");
const cardsContainer = document.querySelector("#cards-container");
const upBtn = document.querySelector("#upBtn");
const downBtn = document.querySelector("#downBtn");
const modal = document.querySelector(".form-container");
const note = document.querySelector(".note-container");
const close = document.querySelector("#closeBtn");

const form = document.querySelector("form");
const imageInput = form.querySelector("#image");
const nameInput = form.querySelector("#name");
const hometownInput = form.querySelector("#hometown");
const purposeInput = form.querySelector("#purpose");
const categoryRadiosInput = form.querySelectorAll('input[name="category"]');
const submitButton = form.querySelector(".create-btn");

function savedToLocalStorage(obj) {
  if (localStorage.getItem("tasks") === null) {
    let oldTasks = [];
    oldTasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
  } else {
    let oldTasks = localStorage.getItem("tasks");
    oldTasks = JSON.parse(oldTasks);
    oldTasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTasks));
  }
}

showModal.addEventListener("click", () => {
  modal.style.display = "initial";
});

close.addEventListener("click", () => {
  modal.style.display = "none";
});

form.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const imageUrl = imageInput.value.trim();
  const fullName = nameInput.value.trim();
  const homeTown = hometownInput.value.trim();
  const purpose = purposeInput.value.trim();

  let selected = false;
  categoryRadiosInput.forEach((category) => {
    if (category.checked) {
      selected = category.value;
      // console.log(selected);
    }
  });

  if (imageUrl === "") {
    alert("Please enter an Image URL.");
    return;
  }

  if (fullName === "") {
    alert("Please enter your name.");
    return;
  }

  if (homeTown === "") {
    alert("Please enter your Hometown.");
    return;
  }

  if (purpose === "") {
    alert("Please enter your purpose.");
    return;
  }

  if (!selected) {
    alert("Please select a category.");
    return;
  }

  savedToLocalStorage({
    imageUrl,
    fullName,
    homeTown,
    purpose,
    selected,
  });

  form.reset();
  modal.style.display = "none";
  setTimeout(() => {
    alert("Form Submitted");
  }, 0);
  window.location.reload(true);
});

const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showCards() {
  cardsContainer.innerHTML = "";
  cardsContainer.classList.add("cards-container");

  allTasks.forEach((task) => {
    const stack = document.createElement("div");
    stack.classList.add("stack");

    const backCard2 = document.createElement("div");
    backCard2.classList.add("back-card", "back-card-2");

    const backCard1 = document.createElement("div");
    backCard1.classList.add("back-card", "back-card-1");

    const contactCard = document.createElement("div");
    contactCard.classList.add("contact-card");

    const img = document.createElement("img");
    img.classList.add("profile-img");
    img.src = task.imageUrl;
    img.alt = "Profile";

    const h1 = document.createElement("h1");
    h1.textContent = task.fullName;

    const details = document.createElement("div");
    details.classList.add("details");

    const homeDetails = document.createElement("div");
    homeDetails.classList.add("detail-row");

    const homeTownLabel = document.createElement("span");
    homeTownLabel.textContent = "Home town";

    const townName = document.createElement("span");
    townName.textContent = task.homeTown;

    const info = document.createElement("div");
    info.classList.add("detail-row");

    const purposeLabel = document.createElement("span");
    purposeLabel.textContent = "Purpose";

    const purposeInp = document.createElement("span");
    purposeInp.textContent = task.purpose;

    const cardActions = document.createElement("div");
    cardActions.classList.add("card-actions");

    const callBtn = document.createElement("button");
    callBtn.classList.add("call-btn");

    const iTag = document.createElement("i");
    iTag.classList.add("fa-solid", "fa-phone");

    const messageBtn = document.createElement("button");
    messageBtn.classList.add("message-btn");
    messageBtn.textContent = "Message";

    // Build smaller parts first
    homeDetails.append(homeTownLabel, townName);
    info.append(purposeLabel, purposeInp);

    details.append(homeDetails, info);

    callBtn.append(iTag, " Call");
    cardActions.append(callBtn, messageBtn);

    // Build the main card
    contactCard.append(img, h1, details, cardActions);

    // Build the stack
    stack.append(contactCard);

    // Add to page
    cardsContainer.appendChild(stack);
  });
}

if (allTasks.length > 0) {
  showCards();
}

// upBtn.addEventListener("click", () => {
//
// });

// downBtn.addEventListener("click", () => {});

upBtn.addEventListener("click", () => {
  console.log(cardsContainer);
  const lastCard = cardsContainer.lastElementChild;
  if (lastCard) {
    cardsContainer.insertBefore(lastCard, cardsContainer.firstElementChild); // bring last card to front
  }
});

downBtn.addEventListener("click", () => {
  //  console.log(cardsContainer);
  const firstCard = cardsContainer.firstElementChild;
  if (firstCard) {
    cardsContainer.appendChild(firstCard); // send front card to the back
  }
});
