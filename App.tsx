interface Car {
  brand: string,
  model: string,
  price: string
}

const CARS: Car[] = [
  { brand: "Toyota", model: "Corolla", price: "120 000 zł" },
  { brand: "Skoda", model: "Octavia", price: "140 000 zł" },
  { brand: "BMW", model: "Seria 3", price: "210 000 zł" },
  { brand: "Audi", model: "A4", price: "195 000 zł" },
  { brand: "Kia", model: "Sportage", price: "135 000 zł" }
]

interface CarProps {
  AllCars: Car[]
}

function FiltrCars({AllCars} : CarProps) {
  return(
    <>
    <div>
      <h2>Lista samochodow</h2>
      <ol>
        {CARS.map(samochod => (
          <li key={samochod.model}>{samochod.brand}</li>
        ))}
      </ol>
    </div>
    </>
  )
}



function App() {

return <FiltrCars AllCars={CARS}/>

}




export default App