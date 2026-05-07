import "./App.css";
export const FoodCard = ({ name, category, price, quantity, city, image }) => {
  return (
    <div className="foodCard">
      <img src={image} alt="" />
      <p>{name}</p>
      <p>{category}</p>
      <p>{city}</p>
      <p>Quantity: {quantity}</p>
      <p>Price: {price}</p>
    </div>
  );
};
