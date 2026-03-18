import React from "react";

const Select = ({values}) => {
    const options = values.map(value => 
        <option value={value}>{value}</option>
    )
    return (
        <select className="form-select" aria-label="Default select example">
            {options}
        </select>
    )
}

export default Select;