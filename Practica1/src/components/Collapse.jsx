import React from "react";

const Collapse = ({title, text}) => {
    return (
        <div>
            <p>
                <button className="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseWidthExample" aria-expanded="false" aria-controls="collapseWidthExample">
                    {title}
                </button>
            </p>
            <div style={{minHeight: 120 + "px"}}>
                <div className="collapse collapse-horizontal" id="collapseWidthExample">
                    <div className="card card-body" style={{width: 300 + "px"}}>
                        {text}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Collapse