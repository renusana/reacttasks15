// Task 3, 5- Modal using portals, event bubbling, styling

import React from "react";
import ReactDOM from "react-dom";

const ModalPortal = ({ close }) => {
    return ReactDOM.createPortal(
        <div className="overlay" onClick={close}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>Portal Modal</h2>
                <p>This modal is rendered using React Portal</p>
                <button onClick={close}>Close</button>
            </div>
        </div>,
        document.getElementById("portal-root")
    );
};

export default ModalPortal;
