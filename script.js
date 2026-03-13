const apiKey = "4e6f796a38454801a5d151150252802";

function getWeather(){

let city = $("#cityInput").val();

let url =
"http://api.weatherapi.com/v1/current.json?key=" +
apiKey +
"&q=" +
city +
"&aqi=no";

$.ajax({
    url: url,
    method: "GET",
    dataType: "json",

    success: function(data){

        let weather = data.current.condition.text.toLowerCase();

        $("#city").html(data.location.name);

        $("#temp").html("Temperature: " + data.current.temp_c + " °C");

        $("#desc").html(data.current.condition.text);

        $("#humidity").html("Humidity: " + data.current.humidity + "%");

        $("#wind").html("Wind Speed: " + data.current.wind_kph + " km/h");

        /* Weather Icon */

        $("#icon").attr("src", "https:" + data.current.condition.icon);

        /* Dynamic Background */

        let body = $("#body");

        body.removeClass("clear clouds rain snow thunderstorm");

        if(weather.includes("cloud"))
        {
            body.addClass("clouds");
        }
        else if(weather.includes("rain") || weather.includes("drizzle"))
        {
            body.addClass("rain");
        }
        else if(weather.includes("snow") || weather.includes("ice"))
        {
            body.addClass("snow");
        }
        else if(weather.includes("thunder") || weather.includes("storm"))
        {
            body.addClass("thunderstorm");
        }
        else
        {
            body.addClass("clear");
        }

    },

    error: function(){
        alert("City not found");
    }

});

}