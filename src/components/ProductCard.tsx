import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import type { Product } from "../types";
import "../styles/ProductCard.css";
import { IoIosAddCircle } from "react-icons/io";
const ProductCard = ({ product }: { product: Product }) => {
  const dispatch = useDispatch();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card-grid">
      <div className="overlay-product-card">
        <IoIosAddCircle className="add-btn" onClick={handleAdd} size={30}/>
      </div>
      <img src={product.image} alt={product.name} className="product-card-grid-img" />
      <h5 className="product-card-h5">{product.name.slice(0, 18)}</h5>
      <p className="product-price">₹{product.price}</p>
    </div>
  );
};

export default ProductCard;
