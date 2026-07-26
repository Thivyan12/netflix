import {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import Cookies from "js-cookie";

import {signIn} from "../../api/auth";

import "./index.css";

const Login = () => {
  const navigate = useNavigate();

  

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const jwtToken = Cookies.get("jwt_token");

    if (jwtToken) {
      navigate("/", {replace: true});
    }
  }, [navigate]);

  const onChangeInput = event => {
    const {name, value} = event.target;

    if (error) {
      setError("");
    }

    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const onSubmitForm = async event => {
    event.preventDefault();

    if (isLoading) return;

    setError("");
    setIsLoading(true);

    try {
      const response = await signIn(formData.email, formData.password);
      const token = response.data.token;

      Cookies.set("jwt_token", token, {
        expires: 7,
      });

      navigate("/", {replace: true});
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="branding-section">
        <div className="branding-content">
          <h1 className="logo">NXTFLIX</h1>

          <p className="tagline">
            Unlimited movies, shows and more. Watch anywhere. Cancel anytime.
          </p>
        </div>
      </div>

      <div className="login-section">
        <form className="login-card" onSubmit={onSubmitForm}>
          <h1 className="login-title">Sign In</h1>

          {error && <div className="error-banner">{error}</div>}

          <div className="input-group">
            <label htmlFor="email" className="input-label">
              EMAIL
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              className="input-field"
              value={formData.email}
              onChange={onChangeInput}
              disabled={isLoading}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password" className="input-label">
              PASSWORD
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="input-field"
              value={formData.password}
              onChange={onChangeInput}
              disabled={isLoading}
              required
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;