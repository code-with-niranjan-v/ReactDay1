export const ProductCard = ({ title, price, image, description }) => {
  return (
    <div className="foodCard">
      <img src={image} alt="" />
      <p>{title}</p>
      <p>${price}</p>
      <p className="description">{description}</p>
    </div>
  );
};
