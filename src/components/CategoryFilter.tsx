import { useDispatch } from "react-redux";
import { setCategory } from "../redux/productSlice";
import "../styles/CategoryFilter.css";
const categories = [
  "Massage Therapy",
  "Hair Cut Wash & Style",
  "Nail Bar",
  "Manicure & Pedicure",
];

const CategoryFilter = () => {
  const dispatch = useDispatch();

  return (
    <div className="category-grid">
      {categories.map((c) => (
        <button key={c} onClick={() => dispatch(setCategory(c))}>
          {c}
        </button>
      ))}
      <button onClick={() => dispatch(setCategory(null))}>All</button>
    </div>
  );
};

export default CategoryFilter;
