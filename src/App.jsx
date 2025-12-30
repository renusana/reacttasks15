// Task 1-13 day20 react portals task 

import { useState } from "react";
import BasicPortal from "./components/portals/BasicPortal.jsx";
import ModalPortal from "./components/portals/ModalPortal.jsx";
import OutsideClickModal from "./components/portals/OutsideClickModal.jsx";
import NestedPortal from "./components/portals/NestedPortal.jsx";
import TooltipPortal from "./components/portals/TooltipPortal.jsx";
import AnimatedPortal from "./components/portals/AnimatedPortal.jsx";
import DomRefPortal from "./components/portals/DomRefPortal.jsx";
import PortalForm from "./components/portals/PortalForm.jsx";
import MultiPortalOne from "./components/portals/MultiPortalOne.jsx";
import MultiPortalTwo from "./components/portals/MultiPortalTwo.jsx";

import "./components/portals/portalStyles.css";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [showOutside, setShowOutside] = useState(false);

  return (
    <div>
      <h1>React Portals Practice</h1>

      <BasicPortal />

      <button onClick={() => setShowModal(true)}>Open Modal</button>{" "}
      {showModal && <ModalPortal close={() => setShowModal(false)} />}

      <button onClick={() => setShowOutside(true)}>Open Outside Click Modal</button>
      {showOutside && <OutsideClickModal close={() => setShowOutside(false)} />}

      <NestedPortal />
      <TooltipPortal text="Portal Tooltip" />
      <AnimatedPortal />
      <DomRefPortal />
      <PortalForm />

      <MultiPortalOne />
      <MultiPortalTwo />
    </div>
  );
}

export default App;
