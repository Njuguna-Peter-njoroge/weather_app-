const ddlunits = document.querySelector("#ddlunits");
const dvCityCountry = document.querySelector("#dvCityCountry");
const dvCurrDate = document.querySelector("#dvCurrDate");
const dvCurrTemp = document.querySelector("#dvCurrTemp");
const pfeeelslike = document.querySelector("#pfeeelslike");
const phumidity = document.querySelector("#phumidity");
const pwind = document.querySelector("#pwind");
const pprecipitation = document.querySelector("#pprecipitation");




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
  } catch (error) {
    console.error(error.message);
  }
}


function getDayOfWeek(date, weekdaylength) {


}

getGeoData();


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

      let date = new Intl.DateTimeFormat("en-US",dateOptions).format(new Date());

      
     console.log(date);



      dvCityCountry.textContent = `${cityName} , ${countryName},`;

      dvCurrDate.textContent =  date;

}

async function getweatherData(lat, lon) {
let temp_unit = "celsius";
let windUnit= "kmh";
let precipUnit = "mm";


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

      let i = 0;
            let date = new Date (daily.time[i]);
      console.log(date);
      let dayOfweek = (new Intl.DateTimeFormat("en-US",{
            weekday: "short"}).format(date));

let dvForecastDay = document.querySelector(`#dailyforecastDay${i + 1}`)
            console.log(dayOfweek);  
            let imgFilePath = `"./assets/images/icon-${getweatherFileName(daily.weather_code)}.webp"`


            // let dvDay = document.querySelector(`#dailyforecastDay${i} .daily_day_title`);


            //add content

addDailyElement("p", "daily_day_title", dayOfweek, "", dvForecastDay, "afterbegin");
addDailyElement("img", "daily_day_icon", "", imgFilePath, dvForecastDay, "beforeend");






}

}

function addDailyElement(tag, className, Content,filepath, parentElement,position) {
      const newelement = document.createElement(tag);
          newelement.setAttribute("class", className);

      if(Content !== "") {
const newContent = document.createTextNode(Content);
newelement.appendChild(newContent);
      }


if(tag ==="img") {
      let filePath ;
      newelement.setAttribute("src", filePath);
}
 
parentElement.insertAdjacentElement(position, newelement)
}

function getweatherFileName(code) {
      const weatherCodes = {
            0: "sunnny",
            1:"partly_cloudly",
            2: "partly_cloudy",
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


      let fileName = `icon -${weatherCodes[code]}.webp`;

      return fileName;
      return weatherCodes[code];


}

      console.log(getweatherFileName(71))

