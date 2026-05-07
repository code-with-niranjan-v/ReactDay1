import { CarCard } from "./CarCard";
import "./App.css";
function App() {
  let name = "abc";
  let age = 20;
  let cars = [
    {
      name: "Tesla Model 3",
      price: "$38,990",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89",
    },
    {
      name: "BMW X5",
      price: "$65,700",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e",
    },
    {
      name: "Audi R8",
      price: "$158,600",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    },
  ];
  return (
    <div className="container">
      {cars.map((c) => {
        return (
          <CarCard name={c.name} price={c.price} image={c.image}></CarCard>
        );
      })}
    </div>
  );
}

export default App;
