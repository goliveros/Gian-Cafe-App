import { useState, useEffect, type Dispatch } from "react";
import Quantity from "../Quantity";
import type { ProductCart } from "../../app/types";

type CartItemProps = {
  data: ProductCart;
  setCart: Dispatch<React.SetStateAction<ProductCart[]>>;
};

const CartItem = ({ data, setCart }: CartItemProps) => {
  const [itemCount, setItemCount] = useState(data.quantity);

  useEffect(() => {
    setCart((prev) =>
      itemCount === 0
        ? prev.filter((item) => item.id !== data.id || item.size !== data.size)
        : prev.map((item) =>
            item.id === data.id && item.size === data.size ? { ...item, quantity: itemCount, itemTotalPrice: itemCount * item.sizePrice } : item
          )
    );
  }, [itemCount]);

  return (
    <div key={`${data.id}-${data.size}`} className="border mb-2 p-2 rounded bg-zinc-100">
      <p>
        <span className="font-bold">Order Name:</span> {data.name}
      </p>
      {data.size && (
        <p>
          <span className="font-bold">Order Size:</span> {data.size}
        </p>
      )}
      <p>
        <span className="font-bold">Order Quantity:</span> x{data.quantity}
      </p>
      <p>
        <span className="font-bold">Price:</span> {data.itemTotalPrice}
      </p>
      <Quantity quantity={itemCount} setItemCount={setItemCount} />
    </div>
  );
};

export default CartItem;
