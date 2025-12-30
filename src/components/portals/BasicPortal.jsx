// Task 1: React portals allow us to render a child components inside a different DOM node that exists outside the root div (#root)
// Why they used?
// Helps with modals, tooltips, dropdowns, and popups that need to break out of their parent's styles. 

// Task 2 - Basic portal 

import React from "react";
import ReactDOM from "react-dom";

const BasicPortal = () => {
    return ReactDOM.createPortal(
        <div className="portal-box">
            <h3>Basic Portal Rendered Outside DOM Tree</h3>
        </div>,
        document.getElementById("portal-root")
    );
};

export default BasicPortal;
