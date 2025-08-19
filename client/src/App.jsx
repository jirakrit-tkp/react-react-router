import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";
import EditProductPage from "./pages/EditProductPage";
import CreateProductPage from "./pages/CreateProductPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/product/view/:productId" element={<ViewProductPage />}/>
        <Route path="/product/view/create" element={<CreateProductPage />}/>
        <Route path="/product/edit/:productId" element={<EditProductPage />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
//<div className="App">{/* Start coding here */}</div>;