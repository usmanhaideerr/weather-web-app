const weatherForm = document.querySelector(".weatherForm");
const weatherInput = document.getElementById("weatherInput");
const card = document.querySelector(".card");
const weatherkey ="2bc3b801e0230f3cfae28a83a35a203e";



weatherForm.addEventListener("submit", async event =>{

    event.preventDefault();
    const city =weatherInput.value;

    if(city)
    {
        try{
            const weatherData = await getWeatherData(city);
            displyWeatherInfo(weatherData);

        }
        catch(error){
            console.error(error);
            displyError(error);
        }

    }
    else{
        displyError("Please enter a city");
    }
})

async function getWeatherData(city){
    const apiurl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherkey} `;
    const response = await fetch(apiurl);

    if(!response.ok){
        throw new Error("Could't fetch data");
    }
    
    return await response.json();

}

function displyWeatherInfo(data){
        
    const dataInfo = {name: city, main:{temp, humidity},
    weather: [{description, id}]} =data;
    card.textContent = "";
    card.style.display ="flex"; 

    const cityNames =document.createElement("h1");
    const temdisply =document.createElement("p");
    const humdisply =document.createElement("p");
    const descdisply =document.createElement("p");
    const emijydisply =document.createElement("p");

    cityNames.textContent =city;
    temdisply.textContent =`${ ((temp-273.15)*(9/5) + 32).toFixed(1)}°F`;
    humdisply.textContent =`Humidity: ${humidity}`;
    descdisply.textContent = description;
    emijydisply.textContent = getWeatherEmoji(id);


    cityNames.classList.add("cityNames");
    temdisply.classList.add("temdisply");
    humdisply.classList.add("humdisply");
    descdisply.classList.add("descdisply");
    emijydisply.classList.add("emijydisply");
    

    card.appendChild(cityNames);
    card.appendChild(temdisply);
    card.appendChild(humdisply);
    card.appendChild(descdisply);
    card.appendChild(emijydisply);
}

function getWeatherEmoji(weatherId)
{
    switch(true)
    {
        case (weatherId >=200 && weatherId < 300):
            return "🌧️";
        case (weatherId >=300 && weatherId < 400):
            return "🌧️";
        case (weatherId >=400 && weatherId < 500):
            return "🌧️";
        case (weatherId >=500 && weatherId < 600):
            return "🌧️";
        case (weatherId >=600 && weatherId < 700):
            return "❄️";
        case (weatherId >=700 && weatherId < 800):
            return "🌫️";
        case ( weatherId === 800):
            return "☀️"; 
        case (weatherId >=801 && weatherId < 810):
            return "☁️";
        default:
            return"❓";


    }
}

function displyError(message){

    const errorDisply =document.createElement("p");
    errorDisply.textContent = message;
    errorDisply.classList.add("errordisply");
    card.textContent ="";
    card.style.display ="flex";
    card.appendChild(errorDisply);
    console.log(errorDisply);
}