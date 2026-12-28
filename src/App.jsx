
import "./App.css";
import Calculator from "./components/calculator/Calculator";
import Footer from "../src/components/footer/Footer";

function App() {

  return (
    <div className="header">
      <h1>Calculator App</h1>
      <Calculator />
      <Footer />
    </div>
  );
}

export default App;
