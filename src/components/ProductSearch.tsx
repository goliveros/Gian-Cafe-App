type ProductSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

const ProductSearch = ({ value, onChange }: ProductSearchProps) => {
  return (
    <div className="flex flex-col">
      <label htmlFor="productsearch" className="font-bold mb-2">
        Search Product
      </label>
      <input
        data-testid="product-search"
        className="py-2 px-4 border-2 rounded-lg"
        id="productsearch"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        placeholder="search"
      />
    </div>
  );
};

export default ProductSearch;
