import { useState } from "react";
import Lamp from "./components/Lamp";
import AuthPanel from "./components/AuthPanel";

const lightColors = ["cyan", "pink", "green", "amber"];

function App() {
  const [isLightOn, setIsLightOn] = useState(false);
  const [colorIndex, setColorIndex] = useState(-1);

  const lightColor = lightColors[Math.max(colorIndex, 0)];

  const handleLampTouch = () => {
    if (isLightOn) {
      setIsLightOn(false);
      return;
    }

    setColorIndex((current) => (current + 1) % lightColors.length);
    setIsLightOn(true);
  };

  return (
    <main
      className="appShell"
      data-light={isLightOn ? "on" : "off"}
      data-light-color={lightColor}
    >
      <div className="sceneWash" aria-hidden="true" />
      <div className="directionalSpill" aria-hidden="true" />

      <div className="mainLayout">
        <section className="visualSection" aria-label="Interactive desk lamp">
          <div className="visualGlow" aria-hidden="true" />
          <div className="ambientLight" aria-hidden="true" />

          <Lamp
            isOn={isLightOn}
            color={lightColor}
            onToggle={handleLampTouch}
          />

          <div className="visualCaption" aria-live="polite">
            <span className="captionDot" />
            <p>
              {isLightOn
                ? "A brighter way to explore technology"
                : "Touch the lamp to illuminate your experience"}
            </p>
          </div>
        </section>

        <section className="authSection" aria-label="Account access">
          <AuthPanel />
        </section>
      </div>
    </main>
  );
}

export default App;
