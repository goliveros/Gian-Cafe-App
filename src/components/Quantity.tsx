import type { Dispatch } from "react";

type QuantityProps = {
  quantity: number;
  setItemCount: Dispatch<React.SetStateAction<number>>;
};

const Quantity = ({ quantity, setItemCount }: QuantityProps) => {
  const update = (val: number) => setItemCount(val < 0 ? 0 : val);
  return (
    <div className="flex flex-row justify-end mt-auto">
      <button onClick={() => update(quantity - 1)} aria-label="decrement" className="cursor-pointer">
        -
      </button>
      <input type="number" value={quantity} onChange={(e) => update(Number(e.target.value))} className="w-9 pl-2 border rounded mx-2" />
      <button onClick={() => update(quantity + 1)} aria-label="increment" className="cursor-pointer">
        +
      </button>
    </div>
  );
};

export default Quantity;
