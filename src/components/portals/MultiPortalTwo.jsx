// Task 9: multiple portals one and two

import ReactDOM from "react-dom";

const MultiPortalTwo = () =>
    ReactDOM.createPortal(
        <h3 className="multi two">Portal Two</h3>,
        document.getElementById("portal-root-two")
    );

export default MultiPortalTwo;
