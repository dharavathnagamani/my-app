import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {useNavigate} from "react-router-dom";
import { setProducts, setSearchQuery } from "../redux/productSlice";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import type { RootState } from "../redux/store";
import { FiSearch } from "react-icons/fi";
import "../styles/ProductPage.css";
import img from "../Images/image.png";
import img1 from "../Images/image (1).png";
import img2 from "../Images/image (2).png";
import img3 from "../Images/image (3).png";
import img4 from "../Images/image (4).png";
import img5 from "../Images/image (5).png";
import img6 from "../Images/image (5).png";
import img7 from "../Images/image (8).png";
import img8 from "../Images/image (10).png";
import Cart from "./Cart";
const mockProducts = [
  { id: "1", name: "Trillion Protein Transfusion ", price: 300, category: "Nail Bar", image: img },
  { id: "2", name: "TIRTIR Mask Fit Red Cushion", price: 400, category: "Massage Therapy", image: img1 },
  { id: "3", name: "Kay Beauty Hydrating Foundation", price: 400, category: "Massage Therapy", image: img2 },
  { id: "4", name: "Suroskie My Glow All-In-One Tinted Moisturizer with SPF 30", price: 400, category: "Massage Therapy", image: img3 },
  { id: "5", name: "L'Oreal Professionnel Paris Majirel - 4 Brown 50 ml", price: 400, category: "Massage Therapy", image: img4 },
  { id: "6", name: "L’Oreal Professionnel Hair Spa Repairing Cream bath (490gm)", price: 400, category: "Massage Therapy", image: img5 },
  { id: "7", name: "L’Oreal Professionnel Hair Spa Repairing Cream bath (490gm)", price: 400, category: "Massage Therapy", image: img6 },
  { id: "8", name: "L'Oreal Professionnel Paris Majirel - 4 Brown 50 ml", price: 400, category: "Massage Therapy", image: img4},
   { id: "9", name: "L’Oreal Professionnel Hydrating Concentrate Hair Spa for Dry & sensitive scalp (8ml x 6)", price: 400, category: "Massage Therapy", image: img7},
    { id: "10", name: "Suroskie My Glow All-In-One Tinted Moisturizer with SPF 30", price: 400, category: "Massage Therapy", image: img3 },
    { id: "11", name: "L'Oreal Professionnel Density Advanced Shampoo for Anti-Hair Loss 300ml", price: 400, category: "Massage Therapy", image: img8 },
     { id: "12", name: "TIRTIR Mask Fit Red Cushion", price: 400, category: "Massage Therapy", image: img1 },
  { id: "13", name: "L'Oreal Professionnel Paris Majirel - 4 Brown 50 ml", price: 400, category: "Massage Therapy", image: img4 },
  { id: "14", name: "L’Oreal Professionnel Hair Spa Repairing Cream bath (490gm)", price: 400, category: "Massage Therapy", image: img5 },
];

const ProductsPage = () => {
 const dispatch = useDispatch();
 const navigate = useNavigate();
  const products = useSelector((state: RootState) => state.products.filtered);
  const cartItems = useSelector((state: RootState) => state.cart.items);

  useEffect(() => {
    dispatch(setProducts(mockProducts));
  }, []);
  const handleNavigate = () => {
    navigate('/checkout');
  }

  return (
    <div className="product-page">
      <h2 className="product-page-h2">Products</h2>
      <div className="serach-product">
        <FiSearch className="search-icon" color=" #64748B" />
      <input
        type="text"
        placeholder="Search Product!"
        className="search-input"
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
       
      />
      </div>
      <CategoryFilter />
    
        <div className={`main-content ${cartItems.length > 0 ? "split-view" : ""}`}>
  <div className="product-card">
    {products.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>

  {cartItems.length > 0 && (
    <>
   <div className="d-flex">
    <div className="added-product">
      <Cart />
    </div>
    <button type="button" className="checkout-btn" onClick={handleNavigate}>Checkout</button>
   </div>
    </>
  )}
</div>

    </div>
  );
};

export default ProductsPage;
