# Gian's Cafe

A React + TypeScript project that displays cafe products, allows filtering, sorting, and adding items to a cart. Uses Redux Toolkit for state management and TailwindCSS for styling.

---

## Setup Instructions

Clone the repository, install dependencies, run the development server, and run tests:

```bash
git clone <repository-url>
cd <repository-folder>
yarn install
yarn dev
yarn jest
```

# State Shape
## Products State
```javascript
type ProductState = {
  products: Product[];
  status: "pending" | "fulfilled" | "rejected";
};
```

## ProductCart State
```javascript
type ProductCart = {
  id: number;
  name: string;
  basePrice: number;
  size?: string;
  sizePrice: number;
  quantity: number;
  itemTotalPrice: number;
}[];
```

## Component Structure

- **Cafe.tsx** – Main page; handles fetching products, filtering, sorting, and local cart state.  
- **ProductCard.tsx** – Displays product info, allows selecting quantity and size, and adding items to the cart.  
- **Quantity.tsx** – Reusable component to increase/decrease quantity.  
- **ProductSearch.tsx** – Controlled input for filtering products by name, category, or price.  
- **ProductSort.tsx** – Controlled select for sorting products by name, category, or price.  
- **Cart.tsx** – Displays items in the cart.  

Components are designed to be reusable and isolated. `ProductCard` communicates with `Cafe` via `setCart` callback rather than global Redux for simplicity.

## Trade-offs

- **Local cart state vs Redux**: Local cart simplifies tests and reduces boilerplate. A global cart would be better for multi-page apps.  
- **Mocking in tests**: ProductCard, ProductSearch, and ProductSort are mocked to test Cafe logic independently.  

## Known Limitations
- Cart is local to `Cafe` and not persisted across pages or refreshes.  
- Sorting and filtering happen on the client side; large datasets may impact performance.
- No backend integration for cart; data is not persisted.  
- Accessibility and keyboard navigation are not fully implemented.
