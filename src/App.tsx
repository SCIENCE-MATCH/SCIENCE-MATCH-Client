import "./App.css";
import { BrowserRouter, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Route path="/" element={<></>} />
    </BrowserRouter>
  );
}

export default App;
