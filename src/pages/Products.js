import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Aloe Vera", price: 10, image: "/images/aloe.jpg" },
  { id: 2, name: "Snake Plant", price: 18, image: "/images/splant.jpg" },
  { id: 3, name: "Spider Plant", price: 12, image: "/images/spider.jpg" },
];

export default function Products() {
  return (
    <div className="products-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
