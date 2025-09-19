import { react } from "react";

function Project() {
    return (
        <div className="container mt-5">
            <h2>My Projects</h2>

            <div id="projects-list" className="row">
                <div className="col-md-4" onClick={handleClick}>
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h5 className="card-title">Portfolio Website</h5>
                            <p className="card-text">
                                A personal portfolio website built using React & Bootstrap.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
           </div> 
            );
}

            export default Project;