import { useState } from "react";
import logoText from "../assets/logoText.png";
import play from "../assets/playBtn.png";
import setting from "../assets/gear.png";
import closeBtn from "../assets/close.png";
import Background from "../components/Background";
import { useNavigate } from "react-router-dom";
import "../App.css";

function LandingPage() {
  const [showSetting, setshowSetting] = useState(false);
  const [soundEffects, setsoundEffects] = useState(true);
  const [difficulty, setDifficulty] = useState("option3");
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/game", { state: { soundEffects, difficulty } });
  };

  return (
    <>
      <div className="landingBackground">
        <Background />
        <div className="mainCont">
          <div className="imgCont">
            <img src={logoText} href="logo" width={300} height={150}></img>
          </div>
          <div className="optionsCont">
            <div className="playBtnCont" onClick={handleStart}>
              <button>Play</button>
              <span>
                <img src={play} width={20} height={20}></img>
              </span>
            </div>
            <div
              className="settingBtnCont"
              onClick={() => {
                setshowSetting(!showSetting);
              }}
            >
              <button>Setting</button>
              <span>
                <img src={setting} width={20} height={20}></img>
              </span>
            </div>
          </div>

          {showSetting ? (
            <>
              <div className="settingsCont">
                <div>
                  <span
                    onClick={() => setshowSetting(false)}
                    className="closeBtn"
                  >
                    <img
                      src={closeBtn}
                      alt="close button"
                      width={20}
                      height={20}
                    />
                  </span>
                  <div className="soundEffectCont">
                    <p>Sound Effects</p>
                    <label className="toggleSwitch">
                      <input
                        type="checkbox"
                        id="myToggle"
                        checked={soundEffects}
                        onChange={() => {
                          setsoundEffects(!soundEffects);
                        }}
                      />
                      <span
                        className={soundEffects ? "slider on" : "slider off"}
                      ></span>
                    </label>
                  </div>

                  <div className="difficultyCont">
                    <p>AI Difficulty</p>

                    <select
                      name="difficultySelection"
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value)}
                    >
                      <option value="option1">Easy</option>
                      <option value="option2">Medium</option>
                      <option value="option3">Hard</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
}

export default LandingPage;
