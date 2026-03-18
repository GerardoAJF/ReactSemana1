import React from "react";

const Range = ({text}) => {
    return (
        <div>
            <label for="range1" className="form-label">{text}</label>
            <input type="range" className="form-range" id="range1"></input>
        </div>
    )
}

export default Range