let button = document.querySelector('.button');
let inputValue = document.querySelector('.inputValue');
let temp = document.querySelector('.temp');
let desc = document.querySelector('.desc');

button.addEventListener('click',function(){

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputValue.value}&units=metric&appid=501dab3c11e8d5594983960ada54bff4`)
    .then(response => response.json())
    .then(
        displayData)
    .catch(err => alert('Wrong City name')); 
});

 const displayData = (weather) => {
    temp.innerText = `${weather.main.temp}°C`;
    desc.innerText = `${weather.weather[0].description}`
} 

/* const weatherData = {
  weather: [
    { id: 300, main: "Drizzle", description: "light intensity drizzle", icon: "09d" }
  ]
};   
console.log(weatherData.weather[0].description);  */
