/**
 * Lightweight fallback displayed by React Suspense while lazy-loaded route chunks load.
 */
export default function PageLoader({ label = "Loading page..." }) {
  return (
    <div className="container page page-loader" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="muted">{label}</p>
    </div>
  );
}
