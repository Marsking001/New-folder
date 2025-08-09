const body = document.body;
let Div1 = document.createElement('div');
let Div2 = document.createElement('div');
let grid = document.createElement('grid');
let Input = document.createElement('input');
let Btn = document.createElement('button');
let Output = document.createElement('output');

   // Function to fetch and display weather
    function getWeather(city) {
      const apiKey = 'e6d52e0c69514d8b5aea654b1fd7d9f1';
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      fetch(url)
        .then(response => {
          if (!response.ok) {
            throw new Error('City not found');
          }
          return response.json();
        })
        .then(data => {
          const name = data.name;
          const temp = data.main.temp;
          const description = data.weather[0].description;
          Output.innerHTML = `<strong>${name}</strong><br>Temperature: ${temp}°C<br>Condition: ${description}`;
        })
        .catch(error => {
          Output.textContent = error.message;
        });
    }

    // Button click event
    Btn.addEventListener('click', () => {
      const city = Input.value.trim();
      if (city) {
        getWeather(city);
      } else {
        Output.textContent = "Please enter a valid location.";
      }
    });

    // Optional: Load Lagos weather by default
    getWeather("Lagos");

// Giving the each div and id
Div2.setAttribute("id", "content-holder")

// applying text on the button
Btn.textContent = "Search"



// applying a placeholder
Input.placeholder = "place enter a location....."

// result output
Output.setAttribute("id", "result-output")


//Appending the child on parent
grid.appendChild(Input)
grid.appendChild(Btn)
grid.appendChild(Output)
Div2.appendChild(grid)
Div1.appendChild(Div2)
body.append(Div1)