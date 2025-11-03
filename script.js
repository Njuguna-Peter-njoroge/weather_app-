const ddlunits = document.querySelector("#ddlunits");
const dvCityCountry = document.querySelector("#dvCityCountry");
const dvCurrDate = document.querySelector("#dvCurrDate");
const dvCurrTemp = document.querySelector("#dvCurrTemp");
const pfeeelslike = document.querySelector("#pfeeelslike");
const phumidity = document.querySelector("#phumidity");
const pwind = document.querySelector("#pwind");
const pprecipitation = document.querySelector("#pprecipitation");

const ddlDay = document.querySelector("#ddlDay");


let  cityName ,  countryName;


async function getGeoData() {


      let search = "los Angeles, Ca "
  const url = `https://nominatim.openstreetmap.org/search?q=${search}&format=jsonv2&addressdetails=1`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    //console.log(result);


    let lat = result[0].lat;
        let lon = result[0].lon;

    getweatherData(lat,lon);
    loadlocationData(result);
    loadHourlyforecast(result)
  } catch (error) {
    console.error(error.message);
  }

}


function getDayOfWeek(date, weekdaylength) {


}



function  loadlocationData(loadlocationData) {

      let location = loadlocationData[0].address;
      cityName = location.city;
      countryName = location.country_code.toUpperCase();



      let dateOptions = {
            year: "numeric",
            month : "short",
            day: "numeric",
            weekday: "long",
      };

  
      }
     
function getHours(){
 for(let h =0; h <= 23; h++) {
            console.log(h); 
           }
}

      



      dvCityCountry.textContent = `${cityName} , ${countryName},`;

      dvCurrDate.textContent =  currentDate;



async function getweatherData(lat, lon) {
let temp_unit = "celsius";
let windUnit= "kmh";
let precipUnit = "mm";``


      if(ddlunits.value === "F"){

     temp_unit = "fahrenheit";
       windUnit= "mph";
       precipUnit = "inch";
      }




const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&temperature_unit=${temp_unit}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m&wind_speed_unit=${windUnit}&precipitation_unit=${precipUnit}`;



  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);



    loadCurrentlyWeather(result);
    loadDailyforecast(result);
 loadHourlyforecast(result);
 populateDayOfWeek();


  } catch (error) {
    console.error(error.message);
  }
}

function loadCurrentlyWeather(weather) {
      dvCurrTemp.textContent = `${Math.round(weather.current.apparent_temperature)}` 

      pfeeelslike.textContent=Math.round (weather.current.apparent_temperature);
      phumidity.textContent = weather.current.relative_humidity_2m;
      pwind.textContent= `${weather.current.wind_speed_10m} ${weather.current_units.wind_speed_10m}`;
      pprecipitation.textContent =`${weather.current.precipitation} ${weather.current_units.precipitation.replace("inch"), "in"}`;
}

function loadDailyforecast(weather) {
let daily = weather.daily;

for(let i = 0;i < 7; i++) {

            let date = new Date (daily.time[i]);
      console.log(date);
      let dayOfweek = (new Intl.DateTimeFormat("en-US",{weekday: "short"}).format(date));
      let dvForecastDay = document.querySelector(`#dailyforecastDay${i + 1}`)
            console.log(dayOfweek);  
            let weatherCodeName =getweatherCodeName(daily.weather_code[i]);

let DailyHigh = Math.round(daily.temperature_2m_max[i]) + "°";
let DailyLow = Math.round(daily.temperature_2m_min[i]) + "°";



            //add content

addDailyElement("p", "daily_day_title", dayOfweek, "", dvForecastDay, "afterbegin");
addDailyElement("img", "daily_day_icon", "", weatherCodeName, dvForecastDay, "beforeend");
addDailyElement("div", "daily_day_temps", "", "", dvForecastDay, "beforeend");


let dvDailyTemps = dvForecastDay.querySelector(".daily_day_temps")

addDailyElement("p", "daily_day-low", DailyHigh, "", dvDailyTemps, "afterbegin");


addDailyElement("p", "daily_day-high", DailyLow, "", dvDailyTemps, "afterbegin");










}

}

function addDailyElement(tag, className, Content,weatherCodeName, parentElement,position) {
      const newelement = document.createElement(tag);
          newelement.setAttribute("class", className);

      if(Content !== "") {
const newContent = document.createTextNode(Content);
newelement.appendChild(newContent);
      }


if(tag ==="img") {
      newelement.setAttribute("src", `/assets/images/icon-${weatherCodeName}.webp`);
      newelement.setAttribute("alt", weatherCodeName);
       newelement.setAttribute("height", "320");
      newelement.setAttribute("width", "320");



}
 
parentElement.insertAdjacentElement(position, newelement)
}


function addHourlyElement(tag, className, Content,weatherCodeName, parentElement,position) {
      const newelement = document.createElement(tag);
          newelement.setAttribute("class", className);

      if(Content !== "") {
const newContent = document.createTextNode(Content);
newelement.appendChild(newContent);
      }


if(tag ==="img") {
      newelement.setAttribute("src", `/assets/images/icon-${weatherCodeName}.webp`);
      newelement.setAttribute("alt", weatherCodeName);
       newelement.setAttribute("height", "320");
      newelement.setAttribute("width", "320");



}
 
parentElement.insertAdjacentElement(position, newelement)
}



function getweatherCodeName(code) {
      const weatherCodes = {
            0: "sunny",
            1:"partly-cloudy",
            2: "partly-cloudy",
            3:"overcast",
            45 :"fog",
            48 :"fog",
            51 :"drizzle",            
            53 :"drizzle",
            55 :"drizzle",
            56 :"drizzle",
            57:"drizzle",
            61 :"rain",
            63 :"rain",
            65 :"rain",
            66 :"rain",
            67 :"rain",
            80 :"rain",
            81 :"rain",
            82 :"rain",
            71:"snow",
            71:"snow",
            73:"snow",
            75:"snow",
            85:"snow",
            95:"snow",
            96:"snow",
            99:"snow",


      };


      return weatherCodes[code];

      return codeName;
      return weatherCodes[code];


}


function  loadHourlyforecast(weather , dayIndex=0,) {
      let currentDay = new Date();




let firstHour = 24 * dayIndex ;
let lasthour = 24 * (dayIndex+1) -1;


console.log(firstHour, lasthour)


let weatherCodes = weather.hourly.weather_code;
let temps = weather.hourly.temperature_2m;
let hours = weather.hourly.time;



for(let h = firstHour;  h < lasthour; i++) {

      let weatherCodeName=  getweatherCodeName(weatherCode[h]);
     
      let temp = Math.round(temps[h]) + "°";
 let hour =new Date() (hours[h]).toLocaleString('en-US', {hour: "numeric", hour12:true});


 console.log(hour, weatherCodeName, temp);


       let dvForecastHour = document.querySelector(`#dcForecastHour${h + 1}`) 

       

       addDailyElement("img", "hourly_hour-icon", dayOfweek, "", dvForecastHour, "");
addDailyElement("p", "hourly_hour-time", hour, "", dvForecastHour, "afterbegin");

addDailyElement("p", "hourly_hour_temps", temp, "", dvForecastHour, "afterbegin");



      console.log(hour, temp, weatherCodes);





//weather code 




//hour 

// temperature

           }




      

      let currentDate;

      console.log(currentDate);

}


function  populateDayOfWeek() {


      let currentDate = new Date();


    

 

let currentDay = new Intl.DateTimeFormat("en-US",{weekday: "long",
}).format(new Date());

      for(i = 0; i < 7; i++) {

 currentDay = new Intl.DateTimeFormat("en-US",dateOptions).format(currentDate);
      
      const dayOfweek = document.createTextNode(currentDay);
      const newOption = document.createElement("option");

      newOption.setAttribute("value", "hoourly_select_day");
      newOption.setAttribute("value", i);
      newelement.appendChild(dayOfweek);

ddlDay.insertAdjacentElement("beforeend", newOption);

currentDate.setDate(currentDate.getDate() + 1);
      }

}

  getGeoData();



