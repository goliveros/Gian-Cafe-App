import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "./hooks";
import type { ProductCart } from "./types";
import { getProducts, getData } from "./cafeSlice";
import Spinner from "../utils/spinner";
import ProductCard from "../components/ProductCard";
import ProductSearch from "../components/ProductSearch";
import ProductSort from "../components/ProductSort";
import Cart from "../components/cart/Cart";

type SortStringKeys = "name" | "category";

const Cafe = () => {
  const dispatch = useAppDispatch();
  const data = useAppSelector(getData);
  const [searchQ, setSearchQ] = useState("");
  const [sortValue, setSortValue] = useState("");
  const [cart, setCart] = useState<ProductCart[]>([]);

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  const filteredProducts = data.products.filter((p) =>
    [p.name, p.category, String(p.basePrice)].some((field) => field.toLowerCase().includes(searchQ.toLowerCase()))
  );

  sortValue &&
    filteredProducts.sort((a, b) =>
      sortValue === "price" ? a.basePrice - b.basePrice : a[sortValue as SortStringKeys].localeCompare(b[sortValue as SortStringKeys])
    );

  return (
    <>
      {data.status === "pending" ? (
        <div role="status" className="absolute inset-y-2/4 inset-x-2/4">
          <Spinner />
          <span className="sr-only">Loading...</span>
        </div>
      ) : data.status === "rejected" ? (
        <div className="absolute inset-y-2/4 flex flex-row items-center justify-center w-full">
          <p className="font-bold p-4 rounded-md shadow-2xl text-red-600">There seems to be a problem. Please Try Again.</p>
        </div>
      ) : data.status === "fulfilled" ? (
        <div className="lg:w-5xl xl:w-[1440px] mx-auto flex flex-col justify-center pt-20">
          <div className="flex flex-row items-center justify-between">
            <h1 className="text-4xl">Gian's Cafe</h1>
            <div className="flex flex-row items-end">
              <ProductSort value={sortValue} onChange={setSortValue} />
              <ProductSearch value={searchQ} onChange={setSearchQ} />
              <Cart data={cart} setCart={setCart} />
            </div>
          </div>

          <ul className="grid-cols-5 grid gap-10 mt-8">
            {filteredProducts.map((d) => (
              <ProductCard key={d.id} productData={d} setCart={setCart} />
            ))}
          </ul>
        </div>
      ) : (
        <div role="status" className="absolute inset-y-2/4 inset-x-2/4">
          <Spinner />
          <span className="sr-only">Loading...</span>
        </div>
      )}
    </>
  );
};

export default Cafe;
