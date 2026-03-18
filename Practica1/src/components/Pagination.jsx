import React from "react";

const Pagination = ({pages_num}) => {
    let pages = []
    for (let i = 1; i <= pages_num; i++) {
        pages.push(<li key={i} className="page-item"><a className="page-link" href="#">{i}</a></li>)
    }

    return (
        <nav aria-label="Page navigation example">
            <ul className="pagination">
                {pages}
            </ul>
        </nav>
    )
}

export default Pagination