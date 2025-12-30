// Task 13: reusable portal components with higher order components


import ReactDOM from "react-dom";

const withPortal = (Component) => (props) => {
    return ReactDOM.createPortal(
        <Component {...props} />,
        document.getElementById("portal-root")
    );
};

export default withPortal;
