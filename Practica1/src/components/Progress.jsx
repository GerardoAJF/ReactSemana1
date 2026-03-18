import React from "react";

const Progress = ({percentage}) => {
    return  (
        <div className="progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
            <div className="progress-bar progress-bar-striped" style={{width: percentage + "%"}}>{percentage + "%"}</div>
        </div>
    )
}

export default Progress