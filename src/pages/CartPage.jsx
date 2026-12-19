import usePageTitle from "../hooks/usePageTitle";

function CartPage() {
  usePageTitle("Your Cart");

  return (
    <div className="container">
      <h1>Your Cart</h1>
    </div>
  );
}

export default CartPage;
