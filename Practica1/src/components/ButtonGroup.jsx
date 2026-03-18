import React from "react";


const ButtonGroup = ({text_buttons}) => {
    const buttons = text_buttons.map(text => 
        <button type="button" className="btn btn-primary" key={"btn_" + text}>{text}</button>
    )
    return (
        <div className="btn-group" role="group" aria-label="Basic example">
            {buttons}
        </div>
    )
}

export default ButtonGroup