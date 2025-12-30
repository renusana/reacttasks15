// Task 12: Access dom using useref

import React, { useRef, useEffect } from "react";
import ReactDOM from "react-dom";

const DomRefPortal = () => {
    const boxRef = useRef();

    useEffect(() => {
        console.log("Portal DOM Node:", boxRef.current);
    }, []);

    return ReactDOM.createPortal(
        <div ref={boxRef} className="ref-box">Ref Portal Box</div>,
        document.getElementById("portal-root")
    );
};

export default DomRefPortal;
