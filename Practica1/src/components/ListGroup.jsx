import React from "react";

const ListGroup = ({elements}) => {
    const items = elements.map(text => 
        <li key={text} className="list-group-item">{text}</li>
    )

    return (
        <ul className="list-group">
            {items}
        </ul>
    )
}

export default ListGroup