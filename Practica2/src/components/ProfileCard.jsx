import React from "react";

const ProfileCard = ({name, years, profession, city}) => {
    return (
        <div className="card">
            <div className="header">
                <h2>{name}</h2>
            </div>
            <ul>
                <li>{"Años: " + years}</li>
                <li>{"Profesión: " + profession}</li>
                <li>{"Ciudad: " + city}</li>
            </ul>
        </div>
    )
}

export default ProfileCard