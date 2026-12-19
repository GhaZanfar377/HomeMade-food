import usePageTitle from "../hooks/usePageTitle";

function AboutPage() {
  usePageTitle("About");

  return (
    <div className="container">
      <h1>About</h1>
    </div>
  );
}

export default AboutPage;
