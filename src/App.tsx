import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import CheckoutPage from "./pages/CheckoutPage"; 
import Header from "./pages/Header";
import ProductsPage from "./pages/ProductPage";
import { store } from "./redux/store";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} /> 
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
