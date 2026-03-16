import { BrowserRouter, Routes, Route } from "react-router-dom"
import Menu from "./components/Menu"
import Products from "./pages/Products"
import About from "./pages/About"

function App() {
  return (
    <BrowserRouter>
      <Menu />

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App