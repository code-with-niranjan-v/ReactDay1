import { FoodCard } from "./FoodCard";

function App() {
  let foodItems = [
    {
      name: "Pizza",
      category: "Fast Food",
      price: 250,
      quantity: 10,
      city: "Delhi",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    },
    {
      name: "Burger",
      category: "Fast Food",
      price: 120,
      quantity: 15,
      city: "Mumbai",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    },
    {
      name: "Biryani",
      category: "Main Course",
      price: 200,
      quantity: 8,
      city: "Hyderabad",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0",
    },
    {
      name: "Dosa",
      category: "South Indian",
      price: 80,
      quantity: 20,
      city: "Bangalore",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976",
    },
    {
      name: "Pasta",
      category: "Italian",
      price: 180,
      quantity: 12,
      city: "Pune",
      image: "https://images.unsplash.com/photo-1622973536968-3ead9e780960",
    },
    {
      name: "Chole Bhature",
      category: "North Indian",
      price: 100,
      quantity: 14,
      city: "Delhi",
      image:
        "https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg",
    },
    {
      name: "Paneer Tikka",
      category: "Starter",
      price: 220,
      quantity: 9,
      city: "Chandigarh",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8",
    },
    {
      name: "Fried Rice",
      category: "Chinese",
      price: 150,
      quantity: 11,
      city: "Kolkata",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
    },
    {
      name: "Ice Cream",
      category: "Dessert",
      price: 90,
      quantity: 25,
      city: "Jaipur",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
    },
    {
      name: "Samosa",
      category: "Snack",
      price: 20,
      quantity: 30,
      city: "Lucknow",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    },
  ];

  return (
    <div className="container">
      {foodItems.map((food) => {
        return (
          <FoodCard
            name={food.name}
            price={food.price}
            image={food.image}
            quantity={food.quantity}
            category={food.category}
            city={food.city}
          ></FoodCard>
        );
      })}
    </div>
  );
}

export default App;
