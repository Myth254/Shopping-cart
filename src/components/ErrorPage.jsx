import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="error-wrap">
      <section className="error-card">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <Link className="button-link" to="/"><span aria-hidden="true">←</span> Back to home</Link>
      </section>
    </div>
  );
};

export default ErrorPage;