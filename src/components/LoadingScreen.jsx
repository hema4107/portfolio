
import { useEffect } from "react";
import "./LoadingScreen.css";

function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-universe">
        <div className="loading-ring ring-one"></div>
        <div className="loading-ring ring-two"></div>
        <div className="loading-ring ring-three"></div>

        <div className="loading-core">
          H<span>.</span>
        </div>
      </div>

      <div className="loading-content">
        <p className="loading-label">WELCOME TO MY DIGITAL WORLD</p>

        <h2>
          HEMAMALINI<span>.</span>
        </h2>

        <div className="loading-track">
          <div className="loading-progress"></div>
        </div>

        <div className="loading-footer">
          <span>INITIALIZING EXPERIENCE</span>
          <span>PLEASE WAIT</span>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
