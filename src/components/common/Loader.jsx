import "./Loader.css";

// A spinning circle with a small text.
// You can change the text: <Loader text="Loading deals..." />
function Loader({ text = "Cooking up the menu..." }) {
  return (
    <div className="loader" role="status">
      <div className="loader-skeleton" aria-hidden="true">
        <div className="loader-box"></div>
        <div className="loader-box"></div>
        <div className="loader-box"></div>
      </div>
      <p className="loader-text">{text}</p>
    </div>
  );
}

export default Loader;
