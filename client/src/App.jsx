import "./App.css";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";
import CreateProductPage from "./pages/CreateProductPage"
import EditProductPage from "./pages/EditProductPage"

function App() {
  return (
    <div className="App">
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/products/view/:productId" element={<ViewProductPage/>}/>
        <Route path="/products/create" element={<CreateProductPage/>}/>
        <Route path="/products/edit/:productId" element={<EditProductPage/>}/>
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App;
