"use strict";

let searchBtn = document.getElementById("global-search-btn");
let globalCountry = document.getElementById("global-country");
let globalCity = document.getElementById("global-city");
let globalYear = document.getElementById("global-year");
let selectedDestination = document.getElementById("selected-destination");
let clearSelectionBtn = document.getElementById("clear-selection-btn");
// let holidays = document.getElementById("holidaysd");
// let myPlans = document.getElementById("my-plans");
// let sunTimes = document.getElementById("sun-times");
// let currency = document.getElementById("currency");
// let longWeekends = document.getElementById("long-weekends");
// let weatherr = document.getElementById("weather");
// let events = document.getElementById("events");
// let dashboardView = document.getElementById("dashboard-view");
getAllCountry();

//! holidays Show section
// كل السكشنز
const views = document.querySelectorAll(".view");

// كل لينكات الـ sidebar
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();

    //  active إزالة من كل اللينكات
    navItems.forEach((nav) => nav.classList.remove("active"));

    // active إضافة  للينك اللي اتضغط
    item.classList.add("active");

    // active إزالة  من كل السكشنز
    views.forEach((view) => view.classList.remove("active"));

    // نجيب السكشن اللي يخص اللينك
    const viewId = item.getAttribute("data-view") + "-view";
    const targetView = document.getElementById(viewId);

    //  active  نضيف للسكشن الحالي
    if (targetView) targetView.classList.add("active");
  });
});
// holidays.addEventListener("click",(e)=>{
//   e.preventDefault()
// holidays.classList.add("active")
// myPlans.classList.remove("active")
// sunTimes.classList.remove("active")
// currency.classList.remove("active")
// longWeekends.classList.remove("active")
// weatherr.classList.remove("active")
// events.classList.remove("active")
// dashboardView.classList.remove("active")
// })

//! search Btn
searchBtn.addEventListener("click", () => {
  document.getElementById("loading-overlay").classList.remove("hidden");
  let selectedCountryName =
    globalCountry.options[globalCountry.selectedIndex].text;

  document
    .getElementById("dashboard-country-info-section")
    .classList.remove("hidden");
  document.getElementById("weather-content").classList.remove("hidden");

  getPhoto(globalCountry.value, selectedCountryName);

  getDataDashbord(globalCountry.value);
  holiday(globalYear.value, globalCountry.value);
  eventDay(globalCountry.value);
  longWeekend(globalYear.value, globalCountry.value);
  document.querySelector(".item_found-alert").classList.add("hidden");

  document.getElementById("selected-info").innerHTML = `
    <span class="selected-country-name" id="selected-country-name">
      ${selectedCountryName}
    </span>
    <span class="selected-city-name" id="selected-city-name">
      • ${globalCity.value}
    </span>
  `;
  document.getElementById("loading-overlay").classList.add("hidden");
  toastr.success("Done");
});
//! clearSelectionBtn
clearSelectionBtn.addEventListener("click", () => {
  document.getElementById("loading-overlay").classList.remove("hidden");
  clearSelection();
  document.getElementById("loading-overlay").classList.add("hidden");
  toastr.success("Done");
});
//! clear Selection
function clearSelection() {
  document.getElementById("loading-overlay").classList.remove("hidden");
  selectedDestination.classList.add("hidden");
  document
    .getElementById("dashboard-country-info-section")
    .classList.add("hidden");
  document.getElementById("loading-overlay").classList.add("hidden");
  toastr.success("Done");
}
//! get All Country
async function getAllCountry() {
  document.getElementById("loading-overlay").classList.remove("hidden");
  let ref = await fetch("https://date.nager.at/api/v3/AvailableCountries");
  let data = await ref.json();
  let countryName = [];
  let countryCode = [];
  let cartona = `<option value="" disabled hidden selected>Select Country</option>`;
  for (let i = 0; i < data.length; i++) {
    countryName = data[i].name;
    countryCode = data[i].countryCode;
    cartona += `
    <option value="${countryCode}" > ${countryName} </option>
    `;
  }
  document.getElementById("global-country").innerHTML = cartona;

  document.getElementById("loading-overlay").classList.add("hidden");
}
//! get Photo
function getPhoto(code, countryName) {
  document.getElementById("loading-overlay").classList.remove("hidden");
  code = code.toLowerCase();

  const img = document.getElementById("selected-country-flag");

  img.src = `https://flagcdn.com/w80/${code}.png`;
  img.alt = countryName;
  selectedDestination.classList.remove("hidden");
  document.getElementById("loading-overlay").classList.add("hidden");
}
//! get Data Dashbord
async function getDataDashbord(countryCode) {
  document.getElementById("loading-overlay").classList.remove("hidden");
  countryCode = countryCode.toLowerCase();
  let ref = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
  let data = await ref.json();
  weather(data[0].latlng[0], data[0].latlng[1]);
  let cartona = "";
  for (let i = 0; i < data.length; i++) {
    cartona = `
    <div class="dashboard-country-header">
                <img  alt="${data[i].flags.alt}" src="${data[i].flags.png}" class="dashboard-country-flag" >
                <div class="dashboard-country-title">
                  <h3>${data[i].name.common}</h3>
                  <p class="official-name">${data[i].name.official}</p>
                  <span class="region"><i class="fa-solid fa-location-dot"></i> ${data[i].region} • ${data[i].subregion}</span>
                </div>
              </div>
              
              <div class="dashboard-local-time">
                <div class="local-time-display">
                  <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time">08:30:45 AM</span>
                  <span class="local-time-zone">${data[i].timezones}</span>
                </div>
              </div>
              
              <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-building-columns"></i>
                  <span class="label">Capital</span>
                  <span class="value">${data[i].capital}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-users"></i>
                  <span class="label">Population</span>
                  <span class="value">${data[i].population}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-ruler-combined"></i>
                  <span class="label">Area</span>
                  <span class="value">${data[i].area} km²</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-globe"></i>
                  <span class="label">Continent</span>
                  <span class="value">${data[i].continents}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-phone"></i>
                  <span class="label">Calling Code</span>
                  <span class="value">${data[i].idd.root}${data[i].idd.suffixes}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-car"></i>
                  <span class="label">Driving Side</span>
                  <span class="value">${data[i].car.side}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-calendar-week"></i>
                  <span class="label">Week Starts</span>
                  <span class="value">${data[i].startOfWeek}</span>
                </div>
              </div>
              
              <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">Egyptian Pound (EGP £)</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-language"></i> Languages</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">${data[i].region} </span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                  <div class="extra-tags">
                  
                    <span class="extra-tag border-tag">LBY</span>
                    <span class="extra-tag border-tag">SDN</span>
                    <span class="extra-tag border-tag">ISR</span>
                    <span class="extra-tag border-tag">PSE</span>
                  </div>
                </div>
              </div>
              
              <div class="dashboard-country-actions">
                <a href="${data[i].maps.googleMaps}" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
              </div>
  `;
  }

  document.getElementById("dashboard-country-info").innerHTML = cartona;
  document.getElementById("loading-overlay").classList.add("hidden");
}
//! holiday
let data = [];
let savedHolidays = JSON.parse(localStorage.getItem("saveHoliday")) || [];
displayHolidaySave;

async function holiday(year, countryCode) {
  document.getElementById("loading-overlay").classList.remove("hidden");
  let ref = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  );
  data = await ref.json();
  window.allHolidays = data;
  document.getElementById("stat-holidays").innerHTML = data.length;
  let cartona = "";
  for (let i = 0; i < data.length; i++) {
    allHolidays = data;

    const item = data[i];
    const date = new Date(item.date);
    const day = date.getDate();
    const month = date
      .toLocaleString("en-US", { month: "short" })
      .toUpperCase();
    const weekday = date.toLocaleString("en-US", { weekday: "long" });
    cartona += `
    <div class="holiday-card">
              <div class="holiday-card-header">
                <div class="holiday-date-box"><span class="day">${day}</span><span class="month">${month}</span></div>
                <button onclick=holidaySave(${i}) class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>${data[i].localName}</h3>
              <p class="holiday-name">${data[i].name}</p>
              <div class="holiday-card-footer">
                <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${weekday}</span>
                <span class="holiday-type-badge">Public</span>
              </div>
            </div>
  `;
  }
  document.getElementById("holidays-content").innerHTML = cartona;
  document.getElementById("loading-overlay").classList.add("hidden");
}
//! eventDay
async function eventDay(code) {
  document.getElementById("loading-overlay").classList.remove("hidden");
  let ref = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=New York&countryCode=${code}&size=20`,
  );
  let da = await ref.json();
  let cartona = ``;
  if (da._embedded && da._embedded.events) {
    const data = da._embedded.events;
    for (let i = 0; i < data.length; i++) {
      cartona += `
                <div class="event-card">
                <div class="event-card-image">
                  <img src="${data[i].images?.[0]?.url}?w=400&h=200&fit=crop" alt="Jazz Night">
                  <span class="event-card-category">Party</span>
                  <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
                </div>
                <div class="event-card-body">
                  <h3>${data[i].name}</h3>
                  <div class="event-card-info">
                    <div><i class="fa-regular fa-calendar"></i>${data[i].dates.start.localDate}</div>
                    <div><i class="fa-solid fa-location-dot"></i>${data[i].dates.timezone}</div>
                  </div>
                  <div class="event-card-footer">
                    <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
                    <a href="${data[i].url}" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                  </div>
                </div>
              </div>`;
    }
    document.getElementById("events-content").innerHTML = cartona;
  } else {
    document.getElementById("events-view-err").innerHTML = `
          <div class="d-flex align-items-center justify-content-center  text-center bg-danger" >
                  <i class="fa-solid fa-exclamation fa-flip fa-2xl"></i>
                  <h3 class="my-3">No Events Found</h3>
                  <p>No events found for this location</p>
          </div>
      `;
  }
  document.getElementById("loading-overlay").classList.add("hidden");
}
//! weather
async function weather(x, y) {
  document.getElementById("loading-overlay").classList.remove("hidden");
  let ref = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${x}&longitude=${y}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`,
  );
  let data = await ref.json();
  //! format Date
  let date = new Date(data.current.time);
  const optionsDate = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDate = date.toLocaleDateString("en-US", optionsDate);
  //! weather-view p
  document.querySelector("#weather-view p").innerHTML =
    `<p >Check 7-day weather forecasts for ${data.timezone}</p>`;
  //! weather-sunny-titel
  document.getElementById("weather-sunny-titel").innerHTML = `
  <div class="weather-location">
                <i class="fa-solid fa-location-dot"></i>
                <span>Cairo</span>
                <span class="weather-time">${formattedDate}</span>
              </div>
              <div class="weather-hero-main">
                <div class="weather-hero-left">
                  <div class="weather-hero-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="weather-hero-temp">
                    <span class="temp-value">${data.current.temperature_2m}</span>
                    <span class="temp-unit">${data.hourly_units.temperature_2m}</span>
                  </div>
                </div>
                <div class="weather-hero-right">
                  <div class="weather-condition">Clear sky</div>
                  <div class="weather-feels">Feels like ${data.daily.apparent_temperature_max[0]} ${data.daily_units.apparent_temperature_min}</div>
                  <div class="weather-high-low">
                    <span class="high"><i class="fa-solid fa-arrow-up"></i> ${data.daily.apparent_temperature_max[0]}°</span>
                    <span class="low"><i class="fa-solid fa-arrow-down"></i> ${data.daily.apparent_temperature_min[0]}°</span>
                  </div>
                </div>
              </div>
              `;
  //! weather-details-grid
  document.getElementById("weather-details-grid").innerHTML = `
               <div class="weather-detail-card">
                <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Humidity</span>
                  <span class="detail-value">${data.current.relative_humidity_2m}%</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value">${data.current.wind_speed_10m} km/h</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value">${data.current.apparent_temperature} WMO</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value">0%</span>
                </div>
              </div>
              `;

  //! Hourly Forecast
  let cartonaHourly = ``;
  for (let i = 0; i < data.hourly.time.length; i++) {
    const dateHourly = new Date(data.hourly.time[i]);
    const formattedTimeHourly = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Africa/Cairo",
    }).format(dateHourly);
    cartonaHourly += `
                <div class="hourly-item ">
                  <span class="hourly-time">${formattedTimeHourly}</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">${data.hourly.temperature_2m[i]}°</span>
                </div>
              `;
  }

  document.getElementById("weather-section-hourly").innerHTML = cartonaHourly;

  //! 7-Day
  let cartona_7Days = "";
  for (let i = 0; i < data.daily.time.length; i++) {
    // console.log(data.daily.apparent_temperature_max[i]);
    cartona_7Days += `
                  <div class="forecast-day ">
                  <div class="forecast-day-name"><span class="day-label">${data.daily.time[i]}</span><span class="day-date">25 Jan</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">${data.daily.apparent_temperature_max[i]}°</span><span class="temp-min">${data.daily.apparent_temperature_min[i]}°</span></div>
                  <div class="forecast-precip"></div>
                </div>
                  `;
  }

  document.getElementById("weather-section-7-Day").innerHTML = cartona_7Days;
  document.getElementById("loading-overlay").classList.add("hidden");
}

//! Long Weekend
async function longWeekend(year, countryCode) {
  document.getElementById("loading-overlay").classList.remove("hidden");
  countryCode = countryCode.toLowerCase();
  let req = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
  );
  let data = await req.json();
  let cartona = ``;

  for (let i = 0; i < data.length; i++) {
    let start = Number(data[i].startDate.split("-")[2]);
    let end = Number(data[i].endDate.split("-")[2]);
    let daysCartona = "";
    for (let i = 0; i < data[i].dayCount; i++) {
      daysCartona += `
      <div class="lw-day"><span class="name"></span><span class="num">${start + 1 > 31 ? start + i - 31 : start + (i + 1)}</span></div>
      `;
    }
    if (data[i].needBridgeDay === true) {
      cartona += `
    <div class="lw-card">
              <div class="lw-card-header">
                <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${data[i].dayCount} Days</span>
                <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>Long Weekend #1</h3>
              <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${data[i].startDate} - ${data[i].endDate}</div>
              <div class="lw-info-box success"><i class="fa-solid fa-check-circle"></i> No extra days off needed!</div>
              <div class="lw-days-visual">
                ${daysCartona}

              </div>
            </div>
    `;
    } else {
      cartona += `
    <div class="lw-card">
              <div class="lw-card-header">
                <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${data[i].dayCount} Days</span>
                <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>Long Weekend #1</h3>
              <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${data[i].startDate} - ${data[i].endDate}</div>
              <div class="lw-info-box warning"><i class="fa-solid fa-info-circle"></i> Requires taking a bridge day off</div>
              <div class="lw-days-visual">
                 ${daysCartona}
              </div>
            </div>
    `;
    }
  }
  document.getElementById("lw-content").innerHTML = cartona;
  document.getElementById("loading-overlay").classList.add("hidden");
}
//! get Exchange currency    api مش شغال بيقولي وصلت الحد الاقصي من الركوست
// async function getExchande() {
//   let ref = await fetch("https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD",);
//   let data = await ref.json();
//   console.log(data);
// }
// getExchande();
// //! holiday-card-save

function holidaySave(index) {
  let selectedHoliday = data[index];
  let exists = savedHolidays.some(
    (holiday) => holiday.date === selectedHoliday.date,
  );
  if (exists) return;
  savedHolidays.push(selectedHoliday);
  localStorage.setItem("saveHoliday", JSON.stringify(savedHolidays));
  displayHolidaySave();
  document.getElementById("plans-content").classList.add("hidden");
  toastr.success("Done");
}

//! displayHolidaySave
function displayHolidaySave() {
  let cartona = "";

  for (let i = 0; i < savedHolidays.length; i++) {
    document.getElementById("filter-holiday-count").innerHTML =
      savedHolidays.length;
    document.getElementById("filter-all-count").innerHTML =
      savedHolidays.length;
    cartona += `
     <div class="col col-12 col-md-6 col-lg-3">
      <div class="plan-card ">
        <span class="plan-card-type event">Holiday</span>
        <div class="plan-card-content">
          <h4>${savedHolidays[i].name}</h4>
          <div>
            <i class="fa-regular fa-calendar"></i>
            ${savedHolidays[i].date}
          </div>
          <div class="plan-card-actions">
            <button class="btn-plan-remove" onclick="holidayDelete(${i})">
              Remove
            </button>
          </div>
        </div>
      </div>
     </div>
    `;
  }

  document.getElementById("plan-card").innerHTML = cartona;
}
//!holiday-card-delet
function holidayDelete(index) {

  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {

       savedHolidays.splice(index, 1);
  localStorage.setItem("saveHoliday", JSON.stringify(savedHolidays));
  displayHolidaySave();
  toastr.success("Done");

    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});


 
}
//!clearall-card-myplan
function clearallMyplan() {
  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
        //code
       localStorage.clear();
  displayHolidaySave();
   document.getElementById("filter-holiday-count").innerHTML =0
    document.getElementById("filter-all-count").innerHTML =0
     document.getElementById("plans-content").classList.remove("hidden");
  toastr.success("Done");

    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
 
}


//!sweetAlert
// Swal.fire({
//   title: "Are you sure?",
//   text: "You won't be able to revert this!",
//   icon: "warning",
//   showCancelButton: true,
//   confirmButtonColor: "#3085d6",
//   cancelButtonColor: "#d33",
//   confirmButtonText: "Yes, delete it!"
// }).then((result) => {
//   if (result.isConfirmed) {
//     Swal.fire({
//       title: "Deleted!",
//       text: "Your file has been deleted.",
//       icon: "success"
//     });
//   }
// });
