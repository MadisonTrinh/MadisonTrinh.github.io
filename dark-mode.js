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
    main.classList.add('dark');

    if (title === "a webpage just 4 me") { // COME BACK TO REPLACE WIP
      document.getElementById('index-main').innerHTML = `
      <div id="kagatsu-game">
      <div>
        <p id="kagatsu-title">Welcome to Kagatsu Village!</p>

        <p class="kagatsu-info">Click the button to find your next villager request.</p>
        <button id="kagatsu-button" onclick="fullRequest();">Villager Request</button>
        <p id="village-request" class="kagatsu-info" style="font-style: italic; color: #b9c8ff;">"No requests yet, come back later" - Rin</p>

        <p class="kagatsu-info">Each day, you may pick which type of item you want to obtain.</p>
        <p class="kagatsu-info">Items will be held until sold at the end of the week (on Sundays).</p>
        <button id="kagatsu-button">Crops</button>
        <button id="kagatsu-button">Foragables</button>
        <button id="kagatsu-button">Fish</button>
        
        <p class="kagatsu-info">When the request requirements have been fulfilled, you may submit the items for more money.</p>
        <button id="kagatsu-button">Submit Request</button>

        <p class="kagatsu-info">Money can be offered to the local god in exchange for seasonal crops (proportional to amount offered).</p>
        <p class="kagatsu-info">Maybe if you offer a lot, you can receive a rare item?</p>
        <button id="kagatsu-button">Make Offering</button>

        <p class="kagatsu-info" style="font-size: 10px; color: #c0c0c0; margin-top: 30px;">Based on characters and items from <i>Village in the Shade</i> (created by Team Yomawari, published by Nippon Ichi Software). This is an unofficial, fanmade work.</p>
      </div>

        <div id="inventory">
            <p class="kagatsu-info" style="font-style: italic; color: #b9c8ff; font-size: 40px;">&#165; ${totalMoney}</p>
            <p class="kagatsu-info" style="font-style: italic; color: #b9c8ff;">${currentSeason} ${currentDay} ${currentDayOfWeek}</p>
            <p class="kagatsu-info">Inventory</p>
            <div id="inventory-list"></div>
          </div>
      </div>
      `;
    }

  } else {
    button.innerHTML = "DARK MODE";
    div.classList.remove('light');
    div.classList.add('dark');
    body.classList.remove('dark-body');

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
var currentSeason = "Spring";
var currentDay = 1;
var currentDayOfWeek = "Monday";

var totalMoney = 0;
var inventory = [];

const villagers = ["Sazanka","Yuta","Rokkaku","Yoh","Chinana","Hasumi","Nago","Shiroji","Tobari","Konno","Kisuke","Rin","Komako","Sumire","Haruchika"];



function fullRequest() {
  var villager = villagers[Math.floor(Math.random()*villagers.length)];

  var dayPicked = Math.floor((Math.random()*4)+4)
  var deadline = currentSeason + " " + String(dayPicked);

  console.log(deadline);

  document.getElementById('village-request').innerHTML = `${villager} needs ${crop} by ${deadline}.`;
}