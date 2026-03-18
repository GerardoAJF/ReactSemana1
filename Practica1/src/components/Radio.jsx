import React from "react";

const Radio = ({text}) => {
    return (
        <div className="form-check">
            <input className="form-check-input" type="radio" name="radioDefault" id="radioDefault1"/>
            <label className="form-check-label" for="radioDefault1">
                {text}
            </label>
        </div>
    )
}

export default Radio