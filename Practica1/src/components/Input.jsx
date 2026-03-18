import React from "react";

const Input = ({text}) => {
    return (
        <div className="form-floating mb-3">
            <input type="email" class="form-control" id="floatingInput"/>
            <label for="floatingInput">{text}</label>
        </div>
    )
}

export default Input