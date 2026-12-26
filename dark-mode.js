function switchMode() {
  var title = document.title;
  const body = document.querySelector('body');
  const main = document.getElementById('index-main');
  const div = document.querySelector('.mode-button');
  const button = document.querySelector('.mode-button button');
  var mode = button.innerText;
  
  if (mode === "DARK MODE") {
    button.innerHTML = "LIGHT MODE"; //changes button name
    div.classList.remove('dark'); //changes css classes to switch modes
    div.classList.add('light');
    body.classList.add('dark-body');
    document.getElementById('index-main').id = 'dark-main';

    if (title === "a webpage just 4 me") { // kagatsu game
      document.getElementById('dark-main').innerHTML = ` 
      <div id="kagatsu-game">
      <div>
        <p id="kagatsu-title">Welcome to Kagatsu Village!</p>

        <p class="kagatsu-info">Click the button to find your next villager request.</p>
        <button id="kagatsu-button" onclick="getRequest();">Villager Request</button>
        <p id="village-request" class="kagatsu-info" style="font-style: italic; color: #b9c8ff;"></p>

        <p class="kagatsu-info">Each day, you may pick which type of item you want to obtain.</p>
        <p class="kagatsu-info">Items will be held until sold at the end of the season (the 28th).</p>
        <button id="kagatsu-button" onclick="getCrop();">Crops</button>
        <button id="kagatsu-button" onclick="getForageable();">Forageables</button>
        <button id="kagatsu-button" onclick="getFish();">Fish</button>
        <p id="crop-success" class="kagatsu-info"></p>
        <p id="crop-error" class="kagatsu-info"></p>
        
        <p class="kagatsu-info">When the request requirements have been fulfilled, you may submit the items for more money.</p>
        <button id="kagatsu-button" onclick="submitRequest();">Submit Request</button>
        <p id="request-success" class="kagatsu-info"></p>
        <p id="request-error" class="kagatsu-info"></p>

        <p class="kagatsu-info">Cursed Crops can be offered to the Lord of the Pond. If they are sold, your money will be deducted.</p>
        <p class="kagatsu-info">Maybe if you offer a lot, you can receive a rare item?</p>
        <div style="display: flex; height: 45.2px; justify-content: center; align-items: center;">
         <button id="kagatsu-button" onclick="makeOffering();">Make Offering</button>
         <p id="offering-counter" class="kagatsu-info" style="font-size: 30px;"><span id="made"></span>/<span id="needed"></span</p>
        </div>
        <p id="offer-success" class="kagatsu-info"></p>
        <p id="offer-error" class="kagatsu-info"></p>

        <p class="kagatsu-info" style="font-size: 10px; color: #c0c0c0; margin-top: 30px;">Based on characters and items from <i>Village in the Shade</i> (created by Team Yomawari, published by Nippon Ichi Software). This is an unofficial, fanmade work.</p>
      </div>

        <div id="inventory">
            <p id="money" class="kagatsu-info" style="font-style: italic; color: #b9c8ff; font-size: 40px;"></p>
            <p id="date" class="kagatsu-info" style="font-style: italic; color: #b9c8ff;"></p>
            <p class="kagatsu-info" style="font-size: 30px;">Inventory</p>
            <div id="inventory-list">
            </div>
          </div>
      </div>
      `;
    }

    display();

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
  
  // console.log(title); //code for checking other code
}

//KAGATSU GAME STARTS HERE
function display() { //displays the amount when switching modes
  var date = `Year ${currentYear} ${currentSeason} ${currentDay} ${currentDayOfWeek}`

  document.getElementById('money').innerHTML = `&#165; ${totalMoney}`;
  document.getElementById('date').innerHTML = date;
  document.getElementById('inventory-list').innerHTML = "";
  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].name === request.crop) {
      document.getElementById('inventory-list').innerHTML += `<p style="color: yellow;">${inventory[i].name} x${inventory[i].quantity}</p>`;
    } else if (inventory[i].name.includes("Cursed")) {
      document.getElementById('inventory-list').innerHTML += `<p style="color: #1c005a;">${inventory[i].name} x${inventory[i].quantity}</p>`;
    } else {
      document.getElementById('inventory-list').innerHTML += `<p>${inventory[i].name} x${inventory[i].quantity}</p>`;
    }
  }

  if (request === "none") {
    document.getElementById('village-request').innerHTML = '"No requests yet, come back later" - Rin';
  } else {
    document.getElementById('village-request').innerHTML = `${villager} needs ${crop} x${amountNeeded} by ${deadline}.`;
  }

  if (date !== "Year 1 Spring 1 Monday" && currentDay === 1 && moneyEarned !== 0) {
    document.getElementById('crop-success').innerHTML = `You made &#165 ${moneyEarned} this past season!`;
    moneyEarned = 0;
  }

  document.getElementById('made').innerHTML = `${offeringsMade}`;
  document.getElementById('needed').innerHTML = `${offeringsNeeded}`;
}

function clear() { // clears the messages
  document.getElementById('crop-error').innerHTML = "";
  document.getElementById('crop-success').innerHTML = "";
  document.getElementById('offer-error').innerHTML = "";
  document.getElementById('offer-success').innerHTML = "";
  document.getElementById('request-error').innerHTML = "";
  document.getElementById('request-success').innerHTML = "";
}

var currentYear = 1;
var currentSeason = "Spring";
var currentDay = 1;
var currentDayOfWeek = "Monday";
var request = "none";
var offeringsMade = 0;
var offeringsNeeded = 3;
var moneyEarned = 0;

var totalMoney = 0;
var inventory = [];

var villager;
var crop;
var amountNeeded;
var deadline;

function getRequest() { // generates a villager request
  clear();

  if (request === "none") {
    villager = villagers[Math.floor(Math.random()*villagers.length)];

    requestCrop();

    var dayPicked = Math.floor((Math.random()*3)+4) + currentDay;
    if (dayPicked > 28) {
      dayPicked = 28;
    }
    deadline = currentSeason + " " + String(dayPicked);

    document.getElementById('village-request').innerHTML = `${villager} needs ${crop} x${amountNeeded} by ${deadline}.`;

    request = {
      villager: villager,
      crop: crop,
      amountNeeded: amountNeeded,
      deadline: dayPicked
    }
  }

  display();
}

function requestCrop() {
  if (currentSeason === "Spring") {
    crop = springCrops[Math.floor(Math.random()*springCrops.length)].name;
    amountNeeded = Math.floor((Math.random()*3)+1);
  } else if (currentSeason === "Summer") {
    crop = summerCrops[Math.floor(Math.random()*summerCrops.length)].name;
    amountNeeded = Math.floor((Math.random()*3)+1);
  } else if (currentSeason === "Autumn") {
    crop = autumnCrops[Math.floor(Math.random()*autumnCrops.length)].name;
    amountNeeded = Math.floor((Math.random()*3)+1);
  } else if (currentSeason === "Winter") {
    crop = winterCrops[Math.floor(Math.random()*winterCrops.length)].name;
    amountNeeded = Math.floor((Math.random()*3)+1);
  }

  if (crop.includes("Cursed") || crop.includes("Empty Can") || crop.includes("Plastic Bag") || crop.includes("Twig") || crop.includes("Waterweed")) {
    requestCrop();
  }
}

function list(itemType) { // makes an array of all the seasonal items of a certain type
  var itemList = [];

  if (currentSeason === "Spring") {
    for (let i = 0; i < springCrops.length; i++) {
      if (springCrops[i].type === itemType) {
        itemList.push(springCrops[i]);
      }
    }
  } else if (currentSeason === "Summer") {
    for (let i = 0; i < summerCrops.length; i++) {
      if (summerCrops[i].type === itemType) {
        itemList.push(summerCrops[i]);
      }
    }
  } else if (currentSeason === "Autumn") {
    for (let i = 0; i < autumnCrops.length; i++) {
      if (autumnCrops[i].type === itemType) {
        itemList.push(autumnCrops[i]);
      }
    }
  } else if (currentSeason === "Winter") {
    for (let i = 0; i < winterCrops.length; i++) {
      if (winterCrops[i].type === itemType) {
        itemList.push(winterCrops[i]);
      }
    }
  }

  return itemList;
}

var obscuredList = []; //an array of all the items that are impossible to buy with the current amount of money; global to prevent reset

function getCrop() { // obtains crop type item
  clear();

  var listOfCrops = list("crop");
  var leastCostItem = listOfCrops[0];
  for (let i = 0; i < listOfCrops.length; i++) {
    if (leastCostItem.price > listOfCrops[i].price) {
      leastCostItem = listOfCrops[i];
    }
  }

  if (totalMoney >= leastCostItem.price) {
    var cropObtained = listOfCrops[Math.floor((Math.random()*listOfCrops.length))];

    for (let i = 0; i < obscuredList.length; i++) {
      while (cropObtained.name === obscuredList[i].name) {
        var cropObtained = listOfCrops[Math.floor((Math.random()*listOfCrops.length))];
      }
    }

    if (totalMoney >= cropObtained.price) {
      obscuredList = [];

      if (cropObtained.harvest !== undefined) {
        var harvest = Math.floor((Math.random()*cropObtained.harvest)+1);
      } else {
        var harvest = 1;
      }
      document.getElementById('crop-success').innerHTML = `${cropObtained.name} x${harvest}, &#165 -${cropObtained.price}`;

      totalMoney -= cropObtained.price;

      addToInventory(cropObtained.name, harvest);

      dayPasses();
    } else if (totalMoney === 0) {
      document.getElementById('crop-error').innerHTML = "You have no money to purchase seeds.";
    } else {
      obscuredList.push(cropObtained);
      getCrop();
    }
  } else {
    document.getElementById('crop-error').innerHTML = "You have no money to purchase seeds.";
  }

}

function getForageable() { //obtains forageable type item
  clear();

  var listOfForageables = list("forageable");
  var forageableObtained = listOfForageables[Math.floor((Math.random()*listOfForageables.length))];

  if (forageableObtained.harvest !== undefined) {
        var harvest = Math.floor((Math.random()*cropObtained.harvest)+1);
      } else {
        var harvest = 1;
      }
  document.getElementById('crop-success').innerHTML = `${forageableObtained.name} x${harvest}`;

  addToInventory(forageableObtained.name, harvest);

  dayPasses();
}

function getFish() { //obtains fish type item
  clear();

  var listOfFish = list("fish");
  var fishObtained = listOfFish[Math.floor((Math.random()*listOfFish.length))];

  if (fishObtained.harvest !== undefined) {
        var harvest = Math.floor((Math.random()*cropObtained.harvest)+1);
      } else {
        var harvest = 1;
      }
      document.getElementById('crop-success').innerHTML = `${fishObtained.name} x${harvest}`;

  addToInventory(fishObtained.name, harvest);

      dayPasses();
}

function addToInventory(name, quantity) { //modifies the inventory when a item is added
  var inventoryCrop = {
      name: name,
      quantity: quantity
    }

    inventory.push(inventoryCrop);

    var count = 0;
    var indexFirstMatch;

    for (let i = 0; i < inventory.length; i++) {
      if (inventory[i].name === inventoryCrop.name) {
        count++;

        if (count === 1){
          indexFirstMatch = i;
        } else if (count > 1) {
          inventory[indexFirstMatch].quantity += inventoryCrop.quantity;
          inventory.pop(inventory[i]);
        }
      }
    }
}

function submitRequest() { //submits requests for money
  clear();
  
  var submitted = false;

  if (request !== "none") {
    if (inventory.length !== 0) {
      for (let i = 0; i < inventory.length; i++) {
        if (inventory[i].name === request.crop && inventory[i].quantity >= request.amountNeeded) {
          submitted = true;
          console.log(submitted);

          inventory[i].quantity -= request.amountNeeded;
          if (inventory[i].quantity === 0) {
            inventory.splice(i, 1);
          }

          totalMoney += 1000;

          document.getElementById('request-success').innerHTML = `${villager} gave you &#165;1000 in gratitiude!`;
          request = "none";

          display();
        } else if (i === inventory.length - 1 && submitted === false) {
          document.getElementById('request-error').innerHTML = "You do not have the required items.";
          console.log(submitted);
        }
      }
    } else {
      document.getElementById('request-error').innerHTML = "You have no items to submit.";
    }
  } else {
    document.getElementById('request-error').innerHTML = "There are no requests you have volunteered for.";
  }
}

function makeOffering() {
  clear();

  var submitted = false;

  if (rareItems.length === 0) {
    document.getElementById('offer-error').innerHTML = "Do not be greedy.";
    console.log(rareItems)
  } else if (inventory.length === 0) {
    document.getElementById('offer-error').innerHTML = "You have no Cursed Crops to offer.";
  } else {
    for (let i = 0; i < inventory.length; i++) {
      if (inventory[i].name.includes("Cursed")) {
        offeringsMade += inventory[i].quantity;
        inventory.splice(i, 1);

        submitted = true;
      } else if (i === inventory.length - 1 && submitted === false) {
        document.getElementById('offer-error').innerHTML = "You have no Cursed Crops to offer.";
      }
    }

    while (offeringsMade >= offeringsNeeded) {
      if (rareItems.length > 0) {
        offeringsMade -= offeringsNeeded;
        offeringsNeeded *= 4;
        rareItemObtained = rareItems[Math.floor(Math.random()*rareItems.length)];
        rareItems.splice(rareItems.indexOf(rareItemObtained), 1);
        document.getElementById('offer-success').innerHTML += `<p>The Lord of the Pond has gifted you a ${rareItemObtained} for your continued worship!</p>`;
      }
    }

    if (rareItems.length === 0) {
      document.getElementById('offering-counter').innerHTML = "";
      document.getElementById('offer-success').innerHTML = "The Lord of the Pond has given you enough. With its blessing, Cursed Crops can be sold without repercussions.";
    }

    display();
    console.log(rareItems)
  }
}

function dayPasses() { //change date, money, and inventory based on different factors
  currentDay++;

  if (currentDay > request.deadline) {
    request = "none";
  }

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
    currentDayOfWeek = "Monday";
  }
  if (currentDay === 29) {
    for (let i = 0; i < inventory.length; i++) { //sell crops at season end
      if (currentSeason === "Spring") {
        for (let j = 0; j < springCrops.length; j++) {
          if (inventory[i].name === springCrops[j].name) {
            var match = springCrops[j];
          }
        }
      } else if (currentSeason === "Summer") {
        for (let j = 0; j < summerCrops.length; j++) {
          if (inventory[i].name === summerCrops[j].name) {
            var match = summerCrops[j];
          }
        }
      } else if (currentSeason === "Autumn") {
        for (let j = 0; j < autumnCrops.length; j++) {
          if (inventory[i].name === autumnCrops[j].name) {
            var match = autumnCrops[j];
          }
        }
      } else if (currentSeason === "Winter") {
        for (let j = 0; j < winterCrops.length; j++) {
          if (inventory[i].name === winterCrops[j].name) {
            var match = winterCrops[j];
          }
        }
      }
      
      var addAmount;

      if (inventory[i].name.includes("Cursed")) {
        if (rareItems.length !== 0) {
          addAmount = -100 * inventory[i].quantity;
        } else {
          addAmount= 100 * inventory[i].quantity;
        }
      } else {
        addAmount = match.sell * inventory[i].quantity;
      }

      totalMoney += addAmount;
      moneyEarned += addAmount;
    }
    inventory = [];

    if (currentSeason === "Spring") {
      currentSeason = "Summer";
    } else if (currentSeason === "Summer") {
      currentSeason = "Autumn";
    } else if (currentSeason === "Autumn") {
      currentSeason = "Winter";
    } else if (currentSeason === "Winter") {
      currentYear++;
      currentSeason = "Spring";
    }

    currentDay = 1;
  }

  display();
}