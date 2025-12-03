import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { increase, decrease, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <div>
        <h3>{item.name}</h3>
        <p>${item.price}</p>

        <div>
          <button onClick={() => decrease(item.id)}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => increase(item.id)}>+</button>
        </div>

        <button style={{ color: "red" }} onClick={() => removeFromCart(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}
