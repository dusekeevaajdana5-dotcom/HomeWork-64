import {Link, NavLink } from "react-router-dom";

const Toolbar = () => {
    return (
        <div>
            <nav className="navbar navbar-dark bg-dark mb-4">
                <div className="container">
                    <Link className="navbar-brand" to="/">My blog</Link>
                    <div className="navbar navbar-expand-lg navbar-dark bg-dark">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <NavLink className="nav-link" to={"/"}>Home</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to={"/Add"}>Add</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to={"/About"}>About</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to={"/Contacts"}>Contacts</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Toolbar;