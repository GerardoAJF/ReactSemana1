import React from "react";

const Check = ({text}) => {
    return (
        <div className="form-check">
            <input className="form-check-input" type="checkbox" value="" id="checkDefault" />
            <label className="form-check-label" for="checkDefault">
                {text}
            </label>
        </div>
    )
}

export default Check