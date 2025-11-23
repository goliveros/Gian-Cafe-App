import { useState, type Dispatch } from "react";
import type { Product, ProductCart } from "../app/types";
import Quantity from "./Quantity";

type ProductCardProps = {
  productData: Product;
  setCart: Dispatch<React.SetStateAction<ProductCart[]>>;
};

const ProductCard = ({ productData, setCart }: ProductCardProps) => {
  const [selectedSize, setSelectedSize] = useState("small");
  const [itemCount, setItemCount] = useState(0);

  const size = productData.sizes?.length ? selectedSize : "";
  const sizePrice = productData.sizes.length
    ? productData.sizes.find((s) => s.size.toLowerCase() === selectedSize)?.price ?? 0
    : productData.basePrice;

  const addToCart = () => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === productData.id && i.size === size);

      if (existing) {
        const newQty = existing.quantity + itemCount;
        return prev.map((i) => (i.id === productData.id && i.size === size ? { ...i, quantity: newQty, itemTotalPrice: newQty * sizePrice } : i));
      }

      return [
        ...prev,
        {
          id: productData.id,
          name: productData.name,
          basePrice: productData.basePrice,
          quantity: itemCount,
          size,
          sizePrice,
          itemTotalPrice: itemCount * sizePrice,
        },
      ];
    });

    setItemCount(0);
  };

  return (
    <li data-testid="product-card" className="shadow-xl p-4 rounded-lg flex flex-col">
      <p>
        <span className="font-bold">Name:</span> {productData.name}
      </p>
      <p>
        <span className="font-bold">Price:</span> {productData.basePrice}
      </p>
      <p>
        <span className="font-bold">Category:</span> {productData.category}
      </p>

      {productData.sizes.length > 0 && (
        <div className="flex flex-row justify-between mt-2">
          <label htmlFor="productsize" className="font-bold">
            Size:
          </label>
          <select id="productsize" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)} className="mb-4 border rounded-sm">
            {productData.sizes.map((s) => (
              <option key={s.size} value={s.size.toLowerCase()}>
                {s.size}
              </option>
            ))}
          </select>
        </div>
      )}

      <Quantity quantity={itemCount} setItemCount={setItemCount} />

      <button
        onClick={addToCart}
        disabled={itemCount === 0}
        className="w-full mt-6 border font-bold border-black bg-blue-800 text-white rounded-sm py-1 disabled:cursor-not-allowed disabled:text-gray-700 disabled:bg-blue-200 cursor-pointer hover:bg-blue-600"
      >
        Add to cart
      </button>
    </li>
  );
};

export default ProductCard;
