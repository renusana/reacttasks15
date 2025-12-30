// Task 7: create nested portal

import React from "react";
import ReactDOM from "react-dom";

const NestedPortal = () => {
    return ReactDOM.createPortal(
        <div className="nested1">
            Parent Portal
            {ReactDOM.createPortal(
                <div className="nested2">Nested Portal</div>,
                document.getElementById("portal-root")
            )}
        </div>,
        document.getElementById("portal-root")
    );
};

export default NestedPortal;
