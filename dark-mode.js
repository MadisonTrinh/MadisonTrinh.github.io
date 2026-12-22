function switchMode() {
  var title = document.title;
  const body = document.querySelector('body');
  const main = document.getElementById('index-main');
  const div = document.querySelector('.mode-button');
  const button = document.querySelector('.mode-button button');
  var mode = button.innerText;
  
  if (mode === "DARK MODE") {
    resetGame();
    button.innerHTML = "LIGHT MODE"; //changes button name
    div.classList.remove('dark'); //changes css classes to switch modes
    div.classList.add('light');
    body.classList.add('dark-body');
    document.getElementById('index-main').id = 'dark-main';

    if (title === "a webpage just 4 me") { // COME BACK TO REPLACE WIP
      document.getElementById('dark-main').innerHTML = `
      <div id="kagatsu-game">
      <div>
        <p id="kagatsu-title">Welcome to Kagatsu Village!</p>

        <p class="kagatsu-info">Click the button to find your next villager request.</p>
        <button id="kagatsu-button" onclick="getRequest();">Villager Request</button>
        <p id="village-request" class="kagatsu-info" style="font-style: italic; color: #b9c8ff;">"No requests yet, come back later" - Rin</p>

        <p class="kagatsu-info">Each day, you may pick which type of item you want to obtain.</p>
        <p class="kagatsu-info">Items will be held until sold at the end of the week (on Sundays).</p>
        <button id="kagatsu-button" onclick="getCrop();">Crops</button>
        <button id="kagatsu-button">Foragables</button>
        <button id="kagatsu-button">Fish</button>
        <p id="crop-success" class="kagatsu-info"></p>
        <p id="crop-error" class="kagatsu-info"></p>
        
        <p class="kagatsu-info">When the request requirements have been fulfilled, you may submit the items for more money.</p>
        <button id="kagatsu-button">Submit Request</button>

        <p class="kagatsu-info">Money can be offered to the local god in exchange for seasonal crops (proportional to amount offered).</p>
        <p class="kagatsu-info">Maybe if you offer a lot, you can receive a rare item?</p>
        <button id="kagatsu-button">Make Offering</button>

        <p class="kagatsu-info" style="font-size: 10px; color: #c0c0c0; margin-top: 30px;">Based on characters and items from <i>Village in the Shade</i> (created by Team Yomawari, published by Nippon Ichi Software). This is an unofficial, fanmade work.</p>
      </div>

        <div id="inventory">
            <p id="money" class="kagatsu-info" style="font-style: italic; color: #b9c8ff; font-size: 40px;">&#165; ${totalMoney}</p>
            <p id="date" class="kagatsu-info" style="font-style: italic; color: #b9c8ff;">${currentSeason} ${currentDay} ${currentDayOfWeek}</p>
            <p class="kagatsu-info" style="font-size: 30px;">Inventory</p>
            <div id="inventory-list">
            </div>
          </div>
      </div>
      `;
    }

  } else {
    button.innerHTML = "DARK MODE";
    div.classList.remove('light');
    div.classList.add('dark');
    body.classList.remove('dark-body');
    document.getElementById('dark-main').id = 'index-main';

    if (title === "a webpage just 4 me") { //puts the old code back, remember this uses the special quotes ``
      document.getElementById('index-main').innerHTML = `

      <div class="sidebar">
        <img class="sidebar-img" src="https://pbs.twimg.com/media/HJUlCv5aEAAgsuz.jpg" alt="My image" />
        <p>Artist Credit: MOMOMO_906</p>
      </div>

      <div class="content">
        <h2>Madison Trinh</h2>
        <p>Full-time Student, Part-time Oddity</p>

        <div id="interests">
          <h3>Interests</h3>
          <ul>
            <li>Breakcore</li>
            <li>Dollmaking</li>
            <li>Cutegore/Cottagecore Aesthetic</li>
          </ul>
        </div>

      `;
    }

  }
  
  console.log(title); //code for checking other code
}

//KAGATSU GAME STARTS HERE
function resetGame() {
  currentSeason = "Spring";
  currentDay = 1;
  currentDayOfWeek = "Monday";
  request = "none";

  totalMoney = 1000;
  inventory = [];
}

function clear() {
  document.getElementById('crop-error').innerHTML = "";
  document.getElementById('crop-success').innerHTML = "";
}

var currentSeason = "Spring";
var currentDay = 1;
var currentDayOfWeek = "Monday";
var request = "none";

var totalMoney = 1000;
var inventory = [];

function getRequest() {
  clear();

  if (request === "none") {
    var villager = villagers[Math.floor(Math.random()*villagers.length)];

    if (currentSeason === "Spring") {
      var crop = springCrops[Math.floor(Math.random()*springCrops.length)].name;
      var amountNeeded = Math.floor((Math.random()*3)+1);
    }

    var dayPicked = Math.floor((Math.random()*3)+4) + currentDay;
    if (dayPicked > 28) {
      dayPicked = 28;
    }
    var deadline = currentSeason + " " + String(dayPicked);

    document.getElementById('village-request').innerHTML = `${villager} needs ${crop} x${amountNeeded} by ${deadline}.`;

    request = {
      crop: crop,
      amountNeeded: amountNeeded,
      deadline: dayPicked
    }
  }

  // console.log(request);
}

function list(itemType) {
  var itemList = [];

  if (currentSeason === "Spring") {
    for (let i = 0; i < springCrops.length; i++) {
      if (springCrops[i].type === itemType) {
        itemList.push(springCrops[i]);
      }
    }
  }

  return itemList;
}

function getCrop() {
  clear();

  var listOfCrops = list("crop");
  var leastCostItem = listOfCrops[0];
  for (let i = 0; i < listOfCrops.length; i++) {
    if (leastCostItem.price > listOfCrops[i].price) {
      leastCostItem = listOfCrops[i];
      
    }
  }

  if (totalMoney > leastCostItem.price) {
    var cropObtained = listOfCrops[Math.floor((Math.random()*listOfCrops.length))];
    if (cropObtained.harvest !== undefined) {
      var harvest = Math.floor((Math.random()*cropObtained.harvest)+1);
    } else {
      var harvest = 1;
    }
    document.getElementById('crop-success').innerHTML = `${cropObtained.name} x${harvest}`;

    totalMoney -= cropObtained.price;
    dayPasses();
  } else {
    document.getElementById('crop-error').innerHTML = "You have no money to purchase seeds.";
  }

}

function getForageable() {

}

function getFish() {

}

function dayPasses() {
  currentDay++;
  if (currentDayOfWeek === "Monday") {
    currentDayOfWeek = "Tuesday";
  } else if (currentDayOfWeek === "Tuesday") {
    currentDayOfWeek = "Wednesday";
  } else if (currentDayOfWeek === "Wednesday") {
    currentDayOfWeek = "Thursday";
  } else if (currentDayOfWeek === "Thursday") {
    currentDayOfWeek = "Friday";
  } else if (currentDayOfWeek === "Friday") {
    currentDayOfWeek = "Saturday";
  } else if (currentDayOfWeek === "Saturday") {
    currentDayOfWeek = "Sunday";
  } else if (currentDayOfWeek === "Sunday") {
    currentDayOfWeek = "Tuesday";
  } 

  document.getElementById('money').innerHTML = `&#165; ${totalMoney}`;
  document.getElementById('date').innerHTML = `${currentSeason} ${currentDay} ${currentDayOfWeek}`;
}