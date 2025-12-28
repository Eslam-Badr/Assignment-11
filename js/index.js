// const spaceToday = document.getElementById('today-in-space')
// const launches = document.getElementById('launches')
// const planets = document.getElementById('planets')

// ###############################################  DOM  ################################################

const spaceSections = document.querySelectorAll(".app-section");

const toggleLink = document.querySelectorAll(".nav-link");

const date = document.getElementById("apod-date-input");

let selectedDate;

let loadBtn = document.getElementById("load-date-btn");

let apodImage = document.getElementById("apod-image");
let apodTitle = document.getElementById("apod-title");
let apodDate = document.getElementById("apod-date-detail");
let apodExplanation = document.getElementById("apod-explanation");
let apodDateInfo = document.getElementById("apod-date-info");

let planetImageDetails = document.getElementById('planet-detail-image');

// #############################################  Events  ###############################################

// #######################################3###########
// #################  sidebar event  #################
// ###################################################
for (let i = 0; i < toggleLink.length; i++) {
  toggleLink[i].addEventListener("click", function (e) {
    e.preventDefault();

    for (let k = 0; k < toggleLink.length; k++) {
      toggleLink[k].classList.remove("bg-blue-500/10", "text-blue-400");
      toggleLink[k].classList.add("text-slate-300", "hover:bg-slate-800");
    }

    const linkAttr = this.getAttribute("href");
    for (let j = 0; j < spaceSections.length; j++) {
      spaceSections[j].classList.add("hidden");

      const spaceAttr = spaceSections[j].id;

      if (linkAttr === `#${spaceAttr}`) {
        spaceSections[j].classList.remove("hidden");
        toggleLink[i].classList.remove("text-slate-300", "hover:bg-slate-800");
        toggleLink[i].classList.add("bg-blue-500/10", "text-blue-400");
      }
    }
  });
}

loadBtn.addEventListener("click", podToday);

// ##############################################  API  #################################################

// ###############################################
// ################ Today's date #################
// ###############################################
function todayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  let todayDateInput = `${year}-${month}-${day}`;
  console.log(todayDateInput);
  date.nextElementSibling.innerText = todayDateInput;
  podToday();
}
todayDate();

// ###############################################
// ################ Today's pod ##################
// ###############################################
async function podToday() {
  date.addEventListener("change", function () {
    selectedDate = date.value;
    console.log(selectedDate);
    date.nextElementSibling.innerHTML = selectedDate;
  });

  let response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=mcgiXTgbKyQoglGOjdceAmHU5723d20aHwPNYIQV&date=${date.value}`
  );

  let data = await response.json();
  console.log(data);
  apodImage.removeAttribute(`src`, "alt");
  apodImage.setAttribute("src", `${data.url}`);
  apodImage.setAttribute("alt", `${data.title}`);
  apodTitle.innerText = data.title;
  apodDate.innerText = data.date;
  apodDateInfo.innerText = data.date;
  apodExplanation.innerText = data.explanation;
}

// ###############################################
// ############## Today's launches ###############
// ###############################################

async function todayLaunches() {
  let response = await fetch(
    `https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`
  );
  let data = await response.json();
  console.log(data)
}
todayLaunches()


// ###############################################
// ################### planets ###################
// ###############################################

async function planets() {
  let response = await fetch(
    `https://solar-system-opendata-proxy.vercel.app/api/planets`
  );
  let data = await response.json();
  console.log(data)
//   planetImageDetails.setAttribute('src' , `${data.}`)
//   planetImageDetails.setAttribute('alt' , )
}

planets();