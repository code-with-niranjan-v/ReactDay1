import "./App.css";
export const CarCard = ({ name, price, image }) => {
  return (
    <div className="bookCard">
      <img className="carImage" src={image} />
      <p className="carDetails">{name}</p>
      <p className="carDetails">{price}</p>
      <p className="buyBtn">Buy Now</p>
    </div>
  );
};
