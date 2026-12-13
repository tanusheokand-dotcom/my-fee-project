import { Component } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

/**
 * Catches unexpected runtime/rendering errors in child trees
 * and renders a recoverable fallback UI instead of a blank screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    if (this.props.onError) {
      this.props.onError(error, info);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="container page">
          <div className="empty-state error-card" role="alert">
            <AlertTriangle size={42} className="error-icon" />
            <h2>Something went wrong</h2>
            <p className="muted">
              An unexpected error occurred while rendering this view. You can
              try again or return to the home page.
            </p>
            <div className="error-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={this.handleReset}
              >
                <RefreshCw size={16} /> Try again
              </button>
              <a href="/" className="btn btn-ghost">
                Go home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
