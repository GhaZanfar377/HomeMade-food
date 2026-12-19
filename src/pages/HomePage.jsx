import usePageTitle from "../hooks/usePageTitle";

function HomePage() {
  usePageTitle("Home");

  return (
    <div className="container">
      <h1>Home</h1>
    </div>
  );
}

export default HomePage;
