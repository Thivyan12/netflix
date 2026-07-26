import {Link, NavLink, useNavigate} from "react-router-dom";
import Cookies from "js-cookie";
import {useWatchLater} from "../../context/WatchLaterContext";
import "./index.css";

const Header = () => {

  const {watchLater} = useWatchLater();
  const navigate = useNavigate()

  const logOut = () => {
  Cookies.remove("jwt_token");
  navigate("/login", { replace: true });
  }

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo-link">
          <h1 className="header-logo">NXTFLIX</h1>
        </Link>

        <nav className="nav-menu">
          <NavLink
            to="/"
            className={({isActive}) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/watch-later"
            className="nav-link watchlater-link"
          >
            Watch Later
            {watchLater.length > 0 && ( <span className="watchlater-count">{watchLater.length} </span> )}
          </NavLink>

          <button
            type="button"
            className="logout-button"
            onClick={logOut}
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;