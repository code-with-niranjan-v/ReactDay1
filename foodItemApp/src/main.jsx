import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Counter } from "./Counter.jsx";
import Sum from "./Sum.jsx";
import { Login } from "./Login.jsx";
import Shoping from "./Shoping.jsx";
import { LoadData } from "./LoadData.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Counter />
     */}
    {/* <Sum></Sum> */}
    {/* <Login></Login> */}
    {/* <Shoping></Shoping> */}
    <LoadData></LoadData>
  </StrictMode>,
);
