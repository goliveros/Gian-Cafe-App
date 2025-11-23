import { useState } from "react";
import ReceiptPortal from "./ReceiptPortal";
import type { ProductCart } from "../../app/types";

type CartSummaryProps = {
  cart: ProductCart[];
  setCart: React.Dispatch<React.SetStateAction<ProductCart[]>>;
};

const CartSummary = ({ cart, setCart }: CartSummaryProps) => {
  const [receiptText, setReceiptText] = useState<string | null>(null);

  const subtotal = cart.reduce((acc, item) => acc + item.itemTotalPrice, 0);
  const serviceCharge = subtotal * 0.1;
  const finalTotal = subtotal + serviceCharge;

  const handleCheckout = () => {
    const now = new Date();

    const receipt = `
====== RECEIPT ======
Date: ${now.toLocaleDateString()}
Time: ${now.toLocaleTimeString()}

Items:
${cart.map((item) => `• ${item.name} (${item.size ?? "—"}) x${item.quantity} = ₱${item.itemTotalPrice}`).join("\n")}

Subtotal: ₱${subtotal.toFixed(2)}
Service Charge (10%): ₱${serviceCharge.toFixed(2)}

FINAL TOTAL: ₱${finalTotal.toFixed(2)}
======================
`;

    setReceiptText(receipt);
    setCart([]); // Clear cart after checkout
  };

  return (
    <>
      <div className="p-4 border rounded mt-4 bg-white">
        <p className="font-bold">Subtotal: ₱{subtotal.toFixed(2)}</p>
        <p className="font-bold">Service Charge (10%): ₱{serviceCharge.toFixed(2)}</p>
        <p className="text-xl font-extrabold mt-2">Final Total: ₱{finalTotal.toFixed(2)}</p>

        <button
          onClick={handleCheckout}
          className="mt-3 w-full bg-blue-800 hover:bg-blue-600 p-2 text-white border border-black rounded-sm font-bold cursor-pointer disabled:cursor-not-allowed disabled:bg-blue-200 disabled:text-gray-700"
          disabled={cart.length === 0}
        >
          Checkout
        </button>
      </div>

      {receiptText && <ReceiptPortal receipt={receiptText} onClose={() => setReceiptText(null)} />}
    </>
  );
};

export default CartSummary;
