import React from "react";

const Tabs = ({texts}) => {
    const tabs = texts.map(text => 
        <li key={text} className="nav-item">
            <a className="nav-link active" aria-current="page" href="#">{text}</a>
        </li>
    )
    return (
        <ul className="nav nav-tabs">
            {tabs}
        </ul>
    )
}

export default Tabs