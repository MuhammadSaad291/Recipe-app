
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "../pages/home/Home";
import CreateRecipe from "../pages/createRecipe/CreateRecipe";
import EditRecipe from "../pages/editRecipe/EditRecipe";

export const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/createRecipe" element={<CreateRecipe/>} />
        <Route path="/editRecipe" element={<EditRecipe/>} />
    
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;