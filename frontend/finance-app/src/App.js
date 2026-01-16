import { BrowserRouter, Routes, Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import AddTransaction from "./pages/AddTransaction";
import ViewTransactions from "./pages/ViewTransaction";

const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/add" element ={<AddTransaction />} />
      <Route path="/view" element={<ViewTransactions />} />
    </Routes>
    </BrowserRouter>
  );
};

export default App;