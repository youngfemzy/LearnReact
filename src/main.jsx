import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'



function CarInfo() {
  // create a car object with properties: name, color, model, year
  let car = {
    name: "Volvo",
    color: "red",
    model: "XC60",
    year: "2023"
  };

  
  return (
    <>
    <h1>My Car Name {car.name}</h1>
    <h2>Color: {car.color}</h2>
    <h3>Model: {car.model}</h3>
    <h4>Year: {car.year}</h4>
    <button onClick={() => alert("The color of the car is " + car.color)}>Change Color</button>
    </>
  );
}



createRoot(document.getElementById('root')).render(
  
  <CarInfo />
  
)
