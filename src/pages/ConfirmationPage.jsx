import usePageTitle from "../hooks/usePageTitle";

function ConfirmationPage() {
  usePageTitle("Order Confirmation");

  return (
    <div className="container">
      <h1>Order Confirmation</h1>
    </div>
  );
}

export default ConfirmationPage;
