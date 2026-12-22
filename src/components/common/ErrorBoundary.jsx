import { Component } from "react";
import { FaUtensils } from "react-icons/fa";
import "./ErrorBoundary.css";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // Runs when a child crashes: switch to the error screen
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Runs after the crash: log the details for debugging
  componentDidCatch(error, errorInfo) {
    console.error("App crashed:", error, errorInfo.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    // No error: show the app as normal
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="error-boundary" role="alert">
        <span className="error-boundary__emoji" aria-hidden="true">
          <FaUtensils />
        </span>
        <h1 className="error-boundary__title">Oops, something broke</h1>
        <p className="error-boundary__text">
          Looks like something spilled in our kitchen. Please reload the page
          and we will serve it fresh.
        </p>
        <button
          type="button"
          className="error-boundary__button"
          onClick={this.handleReload}
        >
          Reload page
        </button>
        {/* A normal link loads the site again, so the error is cleared */}
        <a className="error-boundary__link" href="/">
          Go to home
        </a>
      </main>
    );
  }
}

export default ErrorBoundary;
