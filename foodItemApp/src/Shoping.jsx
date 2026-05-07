import { useState } from "react";
import "./App.css";

const Shoping = () => {
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState(5);
  const [dAmt, setDamt] = useState(0);
  const [amt, setAmt] = useState(0);
  const [gst, setGst] = useState(0);
  const [bill, setBill] = useState(0);
  const handleQuantityChange = (e) => {
    setQuantity(Number(e.target.value));
  };

  const handlePriceChange = (e) => {
    setPrice(Number(e.target.value));
  };

  const handleDiscountChange = (e) => {
    setDiscount(Number(e.target.value));
  };
  const handleBill = () => {
    const t = price * quantity;
    const damt = t * (discount / 100);
    const amount = t - damt;
    const gstAmt = (t - damt) * 0.1;
    const bill = t + gstAmt - damt;
    setBill(bill);
    setDamt(damt);
    setGst(gstAmt);
    setAmt(t);
  };
  return (
    <div className="container">
      <h2>Shopping Bill Calculator</h2>

      <div className="form-group">
        <label>Enter Quantity:</label>
        <input
          onChange={handleQuantityChange}
          value={quantity}
          type="number"
          placeholder="Enter quantity"
        />
      </div>

      <div className="form-group">
        <label>Enter Price:</label>
        <input
          onChange={handlePriceChange}
          value={price}
          type="number"
          placeholder="Enter price"
        />
      </div>

      <div className="form-group">
        <label>Select Discount:</label>
        <select onChange={handleDiscountChange} value={discount}>
          <option>5</option>
          <option>10</option>
        </select>
      </div>

      <button onClick={handleBill}>Calculate</button>

      <div className="result">
        <p>Total Amount: {amt}</p>
        <p>Discount: {dAmt}</p>
        <p>GST (5% + 5%): {gst}</p>
        <h3>Final Bill: {bill}</h3>
      </div>
    </div>
  );
};

export default Shoping;
