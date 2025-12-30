// Task 6: tooltip portals

import React from "react";
import ReactDOM from "react-dom";

const TooltipPortal = ({ text }) => {
    return ReactDOM.createPortal(
        <div className="tooltip">{text}</div>,
        document.getElementById("portal-root")
    );
};

export default TooltipPortal;
