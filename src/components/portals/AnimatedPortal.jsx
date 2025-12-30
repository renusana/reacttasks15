// Task 11: Animated portals

import React from "react";
import ReactDOM from "react-dom";

const AnimatedPortal = () => {
    return ReactDOM.createPortal(
        <div className="animated-box">
            Animated Portal Box
        </div>,
        document.getElementById("portal-root")
    );
};

export default AnimatedPortal;
