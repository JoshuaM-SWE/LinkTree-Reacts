import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCoffee } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

function LinkTree() {
    const [temp, setTemp] = useState(null);

    useEffect(() => {
        fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=41.88&longitude=-87.63&current_weather=true&temperature_unit=fahrenheit"
        )
            .then((res) => res.json())
            .then((data) => setTemp(data.current_weather.temperature))
            .catch((err) => console.log(err));
    }, []);

    const handleLink = (url) => {
        window.open(url, "_blank");
    };

    const previewResume = () => {
        window.open("src/assets/Resume.pdf", "_blank");
    };

    return (
        <div className="tree">
            <img src="src/assets/rain.jpg" alt="logo" />
            <h1>Joshua M</h1>
            <h4>🌆 Located at Chicago, IL 🌡️ {temp !== null ? `${temp}°F` : "Loading..."}</h4>
            <div className="separator"></div>
            <p className="intro">
                Aspiring software engineer with experience in web development,
                cybersecurity, and hardware projects.
            </p>

            <div className="links">
                <button
                    className="Box_links"
                    onClick={() =>
                        handleLink("https://www.linkedin.com/in/joshuamoralescsc")
                    }
                >
                    <FontAwesomeIcon icon={faLinkedinIn} className="emoji" />
                    LinkedIn
                </button>

                <button
                    className="Box_links"
                    onClick={() => handleLink("https://github.com/JoshuaM-SWE")}
                >
                    <FontAwesomeIcon icon={faGithub} className="emoji" />
                    GitHub
                </button>

                <button className="Box_links" onClick={previewResume}>
                    <FontAwesomeIcon icon={faCoffee} className="emoji" />
                    My Resume
                </button>
            </div>
        </div>
    );
}

export default LinkTree;