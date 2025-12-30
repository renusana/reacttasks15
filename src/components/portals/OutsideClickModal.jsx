// Task 6: Portal with click outside detection

import React from "react";
import ReactDOM from "react-dom";

const OutsideClickModal = ({ close }) => {
    return ReactDOM.createPortal(
        <div className="overlay" onClick={close}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>Click Outside To Close</h2>
            </div>
        </div>,
        document.getElementById("portal-root")
    );
};

export default OutsideClickModal;
