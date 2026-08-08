import ForestVR from "../components/vr/ForestVR";
import VRLoadingOverlay from "../components/vr/VRLoadingOverlay";
import VRSessionControls from "../components/therapy/VRSessionControls";
import { useState } from "react";
import { readLocalJson } from "../services/storage";

export default function VRExperience() {
  const [therapy] = useState(() => readLocalJson("therapyBlueprint"));
  const [patient] = useState(() => readLocalJson("selectedPatient"));
  return (
    <div className="w-screen h-screen bg-black">
      <VRLoadingOverlay />
      <VRSessionControls patient={patient} therapy={therapy} guidance={therapy?.voice_guidance || []} />
      <ForestVR />
    </div>
  );
}
