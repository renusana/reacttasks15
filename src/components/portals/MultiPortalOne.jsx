// Task 9: multiple portals one and two

import ReactDOM from "react-dom";

const MultiPortalOne = () =>
    ReactDOM.createPortal(
        <h3 className="multi">Portal One</h3>,
        document.getElementById("portal-root")
    );

export default MultiPortalOne;
