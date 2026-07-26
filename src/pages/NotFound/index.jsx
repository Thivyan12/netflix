import {Link} from "react-router-dom";

import "./index.css";

const NotFound = () => {
  return (
    <div className="notfound-page">
      <div className="notfound-card">
        <h1 className="notfound-code">404</h1>

        <h2 className="notfound-title">
          Page Not Found
        </h2>

        <p className="notfound-description">
          The page you are looking for does not exist
          or has been moved.
        </p>

        <Link to="/">
          <button
            type="button"
            className="notfound-button"
          >
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;