import { render, screen, fireEvent } from "@testing-library/react";
import Cafe from "./cafe";
import { useAppSelector, useAppDispatch } from "./hooks";
import "@testing-library/jest-dom";

jest.mock("./hooks", () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(),
}));

const mockedUseAppSelector = useAppSelector as unknown as jest.Mock;
const mockedUseAppDispatch = useAppDispatch as unknown as jest.Mock;

const mockProducts = [
  {
    id: 1,
    name: "Coffee",
    category: "Drink",
    basePrice: 2,
    description: "Iced coffee",
    sizes: [
      { size: "Small", price: 2 },
      { size: "Medium", price: 3 },
    ],
  },
  {
    id: 2,
    name: "Cheesecake",
    category: "Food",
    basePrice: 5,
    description: "Delicious cake",
    sizes: [],
  },
];

describe("Cafe component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedUseAppDispatch.mockReturnValue(jest.fn());
  });

  it("renders the Cafe heading", () => {
    mockedUseAppSelector.mockReturnValue({ products: [], status: "fulfilled" });
    render(<Cafe />);
    expect(screen.getByText(/Gian's Cafe/i)).toBeInTheDocument();
  });

  it("renders products when data is fulfilled", () => {
    mockedUseAppSelector.mockReturnValue({ products: mockProducts, status: "fulfilled" });
    render(<Cafe />);

    expect(screen.getByText("Coffee")).toBeInTheDocument();
    expect(screen.getByText("Cheesecake")).toBeInTheDocument();

    const productCards = screen.getAllByTestId("product-card");
    expect(productCards).toHaveLength(2);
  });

  it("filters products based on search input", () => {
    mockedUseAppSelector.mockReturnValue({ products: mockProducts, status: "fulfilled" });
    render(<Cafe />);

    const searchInput = screen.getByTestId("product-search");
    fireEvent.change(searchInput, { target: { value: "Cheesecake" } });

    const filteredCards = screen.getAllByTestId("product-card");
    expect(filteredCards).toHaveLength(1);
    expect(screen.getByText("Cheesecake")).toBeInTheDocument();
    expect(screen.queryByText("Coffee")).not.toBeInTheDocument();
  });

  it("sorts products by name", () => {
    render(<Cafe />);
    const sortSelect = screen.getByTestId("product-sort");
    fireEvent.change(sortSelect, { target: { value: "name" } });
    const cards = screen.getAllByTestId("product-card");
    expect(cards[0]).toHaveTextContent("Cheesecake");
    expect(cards[1]).toHaveTextContent("Coffee");
  });

  it("sorts products by category", () => {
    render(<Cafe />);
    const sortSelect = screen.getByTestId("product-sort");
    fireEvent.change(sortSelect, { target: { value: "category" } });

    const cards = screen.getAllByTestId("product-card");
    expect(cards[0]).toHaveTextContent("Coffee");
    expect(cards[1]).toHaveTextContent("Cheesecake");
  });

  it("sorts products by price", () => {
    render(<Cafe />);
    const sortSelect = screen.getByTestId("product-sort");
    fireEvent.change(sortSelect, { target: { value: "price" } });

    const cards = screen.getAllByTestId("product-card");
    expect(cards[0]).toHaveTextContent("Coffee");
    expect(cards[1]).toHaveTextContent("Cheesecake");
  });
});
