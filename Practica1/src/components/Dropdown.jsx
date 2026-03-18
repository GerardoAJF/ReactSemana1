import React from "react";

const Dropdown = ({title, elements}) => {
    const items = elements.map( text =>
        <li  key={text}><a className="dropdown-item" href="#">{text}</a></li>
    )

    return  (
        <div className="dropdown">
            <a className="btn btn-secondary dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                {title}
            </a>

            <ul className="dropdown-menu">
                {items}
            </ul>
        </div>
    )
}

export default Dropdown