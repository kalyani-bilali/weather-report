function checkWeather(){

    let city = document.getElementById('inp').value
    document.getElementById('inp').value = ''
    
    fetch(`https://api.weatherapi.com/v1/current.json?key=8d896cc189d946e2a13105656250709&q=${city}`)
    .then((data)=>data.json())
    .then((data)=>{
        
        document.getElementById("city").innerHTML = data.location.name+" , "+ data.location.region +" , "+data.location.country

        
        document.getElementById('image').src = "https:"+data.current.condition.icon

        document.getElementById('image').style.width ="200px"

        document.getElementById('temp').innerHTML = "Temperature: "+ data.current.temp_c +" °C"

        document.getElementById('wind').innerHTML = "Wind speed: "+ data.current.wind_kph + " km/hr"
    })
    .catch(()=> alert("Please enter valid location"))
}