import React from "react";

const NavBar = ({text}) => {
    return (
        <nav className="navbar bg-body-tertiary">
            <div className="container-fluid">
                <span className="navbar-brand mb-0 h1">{text}</span>
            </div>
        </nav>
    )
}

export default NavBar