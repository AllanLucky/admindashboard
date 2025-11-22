import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/shared/layout";
import Dashboard from "./components/dashboard";
import Products from "./components/Products";
import Orders from "./components/Orders";
import Customers from "./components/Customers";
import Transition from "./components/Transactions";
import Messages from "./components/Messages";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />   {/* default page inside layout */}
          <Route path="/products" element={<Products />} /> {/* /products */}
          <Route path="/orders" element={<Orders />} /> {/* /orders */}
          <Route path="/customers" element={<Customers />} /> {/* /customer */}
          <Route path="/transactions" element={<Transition />} /> {/* /customer */}
          <Route path="/messages" element={<Messages />} /> {/* /customer */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
