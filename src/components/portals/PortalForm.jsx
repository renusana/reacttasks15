// Task 8: Form inside portals

import React, { useState } from "react";
import ReactDOM from "react-dom";

const PortalForm = () => {
    const [name, setName] = useState("");

    return ReactDOM.createPortal(
        <form className="portal-form"
            onSubmit={(e) => { e.preventDefault(); alert(name); }}
        >
            <input onChange={e => setName(e.target.value)} placeholder="Enter Name" />
            {" "}
            <button>Submit</button>
        </form>,
        document.getElementById("portal-root")
    );
};

export default PortalForm;
