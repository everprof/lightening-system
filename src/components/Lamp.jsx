import "./Lamp.css";

function Lamp({ isOn, color, onToggle }) {
  return (
    <div
      className={`lampStage ${isOn ? "lampIsOn" : "lampIsOff"}`}
      data-color={color}
    >
      <svg
        className="lampArtwork"
        viewBox="0 0 520 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Adjustable desk lamp"
      >
        <defs>
          <linearGradient id="metalGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5F7FC" />
            <stop offset="35%" stopColor="#8294AD" />
            <stop offset="70%" stopColor="#34445F" />
            <stop offset="100%" stopColor="#DCE5F2" />
          </linearGradient>

          <linearGradient id="shadeGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EAF3FF" />
            <stop offset="40%" stopColor="#758AA8" />
            <stop offset="100%" stopColor="#263955" />
          </linearGradient>

          <radialGradient id="bulbGradient">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="var(--bulbColor)" />
            <stop offset="100%" stopColor="var(--bulbColor)" />
          </radialGradient>

          <radialGradient id="lampGlow">
            <stop offset="0%" stopColor="var(--lampColor)" stopOpacity="0.65" />
            <stop offset="100%" stopColor="var(--lampColor)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="lightBeam" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="var(--lampColor)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--lampColor)" stopOpacity="0" />
          </linearGradient>

          <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id="metalShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <ellipse
          className="lampAmbient"
          cx="180"
          cy="250"
          rx="180"
          ry="210"
          fill="url(#lampGlow)"
        />

        <g className="lampBeamGroup" aria-hidden="true">
          <path
            className="lampBeam"
            d="M105 157 L166 181 L380 430 L180 430 Z"
            fill="url(#lightBeam)"
          />
        </g>

        <ellipse
          cx="260"
          cy="493"
          rx="115"
          ry="17"
          fill="#000000"
          opacity="0.35"
          filter="url(#metalShadow)"
        />

        <path
          d="M145 475 Q150 450 185 447 L310 447 Q350 452 363 475 L350 495 Q260 518 158 495 Z"
          fill="url(#metalGradient)"
          stroke="#D6E2F2"
          strokeWidth="2"
        />

        <ellipse
          cx="254"
          cy="475"
          rx="106"
          ry="20"
          fill="#526782"
          opacity="0.6"
        />
        <ellipse
          cx="254"
          cy="468"
          rx="91"
          ry="12"
          fill="#9DADC2"
          opacity="0.55"
        />

        <path
          d="M245 458 L259 458 L232 303 L215 300 Z"
          fill="url(#metalGradient)"
          stroke="#D5E0EE"
          strokeWidth="1.5"
        />

        <path
          d="M219 303 L204 293 L113 157 L126 145 L235 286 Z"
          fill="url(#metalGradient)"
          stroke="#C8D6E8"
          strokeWidth="2"
        />

        <path
          d="M119 153 L104 161 L190 285 L205 276 Z"
          fill="#70839E"
          opacity="0.15"
        />

        <circle cx="222" cy="298" r="23" fill="#263955" />
        <circle cx="222" cy="298" r="17" fill="url(#metalGradient)" />
        <circle cx="222" cy="298" r="8" fill="#243550" />
        <circle cx="222" cy="298" r="3" fill="#DCE8F8" />

        <circle cx="115" cy="151" r="13" fill="#405775" />
        <circle cx="115" cy="151" r="8" fill="url(#metalGradient)" />
        <circle cx="115" cy="151" r="3" fill="#263955" />

        <g className="lampHead">
          <path
            d="M54 80 Q95 54 145 82 L181 143 L75 188 L40 116 Z"
            fill="url(#shadeGradient)"
            stroke="#B8C9DF"
            strokeWidth="2.5"
          />

          <path
            d="M40 116 Q105 151 181 143 L177 159 Q107 183 49 133 Z"
            fill="#263955"
            stroke="#A7B9D1"
            strokeWidth="2"
          />

          <path
            d="M53 119 Q110 149 169 143"
            stroke="#E8F0FC"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
          />

          <ellipse
            cx="111"
            cy="160"
            rx="59"
            ry="17"
            fill="var(--bulbColor)"
            opacity="0.95"
          />

          <circle
            className="bulbGlow"
            cx="112"
            cy="171"
            r="48"
            fill="var(--lampColor)"
            filter="url(#softGlow)"
          />

          <ellipse
            cx="112"
            cy="169"
            rx="20"
            ry="12"
            fill="url(#bulbGradient)"
          />

          <path
            d="M105 173 L105 181 M119 173 L119 181"
            stroke="#E8B65C"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        <path
          d="M190 488 Q255 502 324 488"
          stroke="#E4ECF7"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>

      <button
        type="button"
        className="lampTouch"
        onClick={onToggle}
        aria-label={isOn ? "Turn lamp off" : "Turn lamp on"}
        aria-pressed={isOn}
        title={isOn ? "Turn light off" : "Touch to turn light on"}
      >
        <span className="touchRing" />
        <span className="touchCore" />
      </button>

      <span className="lampHint" aria-hidden="true">
        {isOn ? "TOUCH TO SWITCH OFF" : "TOUCH TO SWITCH ON"}
      </span>
    </div>
  );
}

export default Lamp;
