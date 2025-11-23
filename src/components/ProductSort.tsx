type ProductSort = {
  value: string;
  onChange: (value: string) => void;
};

const ProductSort = ({ value, onChange }: ProductSort) => {
  return (
    <div className="flex flex-col mr-2">
      <label htmlFor="sortproduct" className="mb-2 font-bold">
        Sort by
      </label>
      <select
        data-testid="product-sort"
        id="sortproduct"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="py-2 px-4 border-2 rounded-lg"
      >
        <option value="">Select Option</option>
        <option value="name">Name</option>
        <option value="price">Price</option>
        <option value="category">Category</option>
      </select>
    </div>
  );
};

export default ProductSort;
