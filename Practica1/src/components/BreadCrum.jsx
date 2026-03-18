import React from "react";

const BreadCrum = ({list}) => {
    const titles = list.map(title =>
        <li className="breadcrumb-item" key={"bread_" + title}>
            <a href="#">{title}</a>
        </li>
    )

    return (
        <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
                {titles}
            </ol>
        </nav>
    )
}

export default BreadCrum;