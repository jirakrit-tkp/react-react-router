import "./App.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import ViewProductPage from './pages/ViewProductPage.jsx'
import CreateProductPage from './pages/CreateProductPage.jsx'
import EditProductPage from './pages/EditProductPage.jsx'

function App() {
  return <div className="App">{
    /* Start coding here */
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/viewproductpage/:id" element={<ViewProductPage />} />
      <Route path="/createproductpage" element={<CreateProductPage />} />
      <Route path="/editproductpage/:id" element={<EditProductPage />} />
    </Routes>
    </BrowserRouter>
    }
    </div>;
}

export default App;
