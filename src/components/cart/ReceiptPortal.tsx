import { createPortal } from "react-dom";

type ReceiptPortalProps = {
  receipt: string;
  onClose: () => void;
};

const ReceiptPortal = ({ receipt, onClose }: ReceiptPortalProps) => {
  return createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white p-5 rounded shadow-xl w-96" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-bold mb-3">Receipt</h2>

        <pre className="bg-zinc-900 text-green-400 p-3 rounded whitespace-pre-wrap text-sm max-h-80 overflow-auto">{receipt}</pre>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-blue-800 hover:bg-blue-600 p-2 text-white border border-black rounded-sm font-bold cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>,
    document.body
  );
};

export default ReceiptPortal;
