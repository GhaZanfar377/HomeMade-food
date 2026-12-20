import "./Loader.css";

// A spinning circle with a small text.
// You can change the text: <Loader text="Loading deals..." />
function Loader({ text = "Cooking up the menu..." }) {
  return (
    <div className="loader">
      <div className="loader-spinner"></div>
      <p className="loader-text">{text}</p>
    </div>
  );
}

export default Loader;
