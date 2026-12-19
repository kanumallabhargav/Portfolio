import { useTheme } from "../context/ThemeContext";
import { useAccentColor } from "../context/AccentColorContext";
import accentColors from "../themes/accentColors";
import { themeSelector } from "../themes/themeSelector";
import Collage1 from '../assets/static/Collage1.jpeg'
import Collage2 from '../assets/static/Collage2.jpeg'
import Collage3 from '../assets/static/Collage3.jpeg'
import Collage4 from '../assets/static/Collage4.jpeg'
import Collage5 from '../assets/static/Collage5.jpeg'
import { IconLock, IconUnlock } from "../assets/static/Icons";
import { useState } from "react";
import axios from "axios";

export default function WorkoutPlan() {
    const { theme } = useTheme();
    const { accentColor } = useAccentColor();
    const accent = accentColors[accentColor][theme];
    const styles = themeSelector(theme);

    const [auth, setAuth] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [passcode, setPasscode] = useState("");
    const [loading, setLoading] = useState(false);
    const [authError, setAuthError] = useState(false);

    const handleAuth = () => {
        if (auth) {
            setAuth(false);
            setPasscode("");
            setAuthError(false);
        } else {
            setShowAuthModal(true);
        }
    };

    const handlePasscodeChange = async (e) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 4);

        console.log("Entered value:", value);
        setPasscode(value);
        setAuthError(false);

        if (value.length === 4) {

            console.log("Four digits entered. Triggering API...");

            setLoading(true);

            try {
                const response = await axios.post(
                    "http://localhost:8080/api/user/auth",
                    { passcode: value }
                );

                console.log("API response:", response);
                console.log("Response data:", response.data);

                if (response.data === true) {
                    setAuth(true);
                    setShowAuthModal(false);
                } else {
                    console.log("Backend returned false");
                    setAuthError(true);
                    setPasscode("");
                }

            } catch (error) {
                console.error("Authentication API error:", error);
                console.error("Response:", error.response);

                setAuthError(true);
                setPasscode("");

            } finally {
                setLoading(false);
            }
        }
    };

    const handleCancel = () => {
        setShowAuthModal(false);
        setPasscode("");
        setAuthError(false);
    };

    return <div className="text-center select-none">
        <p className={`text-left border-l-4 pl-2 border-l-red-400/40 text-4xl bg-gradient-to-r py-2 from-[${accent.foreground}] to-transparent mb-5`}>PPL Split</p>
        <div className="grid grid-cols-4 gap-5">
            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg`}>
                <div className={`flex flex-col bg-[${accent.foreground}] rounded-t-lg`}>
                    <p className={`pt-2`}>Monday</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">PUSH</p>
                        <p className="text-xs font-thin">Chest, Shoulder, Tricep</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>Incline DB Press</p>
                    <p className={`bg-[${accent.foreground}]`}>Flat Chest Press</p>
                    <p>Cable Fly</p>
                    <p className={`bg-[${accent.foreground}]`}>Seated DB Shoulder Press</p>
                    <p>Lat Raises</p>
                    <p className={`bg-[${accent.foreground}]`}>Tricep Pushdown</p>
                    <p>Overhead Rope Extension</p>
                    <p className={`bg-[${accent.foreground}]`}>Forearm</p>
                </div>
            </div>

            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg`}>
                <div className={`flex flex-col bg-[${accent.foreground}] rounded-t-lg`}>
                    <p className={`pt-2`}>Tuesday</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">PULL</p>
                        <p className="text-xs font-thin">Back, Rear Delts, Biceps</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>Lat Pulldown</p>
                    <p className={`bg-[${accent.foreground}]`}>Chest Supported Row</p>
                    <p>Seated Cable Row</p>
                    <p className={`bg-[${accent.foreground}]`}>Straight Arm Pulldown</p>
                    <p>Face Pulls</p>
                    <p className={`bg-[${accent.foreground}]`}>EZ Bar Curl</p>
                    <p>Hammer Curl</p>
                </div>
            </div>

            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg`}>
                <div className={`flex flex-col bg-[${accent.foreground}] rounded-t-lg`}>
                    <p className={`pt-2`}>Wednesday</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">LEGS</p>
                        <p className="text-xs font-thin">Quad, Hamstring, Calf</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>Squats</p>
                    <p className={`bg-[${accent.foreground}]`}>Leg Press</p>
                    <p>Romainian Deadlift</p>
                    <p className={`bg-[${accent.foreground}]`}>Leg Curl</p>
                    <p>Leg Extension</p>
                    <p className={`bg-[${accent.foreground}]`}>Walking Lunges</p>
                    <p>Standing Calf Raise</p>
                    <p className={`bg-[${accent.foreground}]`}>Forearm</p>
                </div>
            </div>

            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg`}>
                <div className={`flex flex-col bg-[${accent.foreground}] rounded-t-lg`}>
                    <p className={`pt-2`}>Thursday</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">PUSH</p>
                        <p className="text-xs font-thin">Chest, Shoulder, Tricep</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>Flat Barbell Bench</p>
                    <p className={`bg-[${accent.foreground}]`}>Incline DB Press</p>
                    <p>Pec Deck</p>
                    <p className={`bg-[${accent.foreground}]`}>Machine Shoulder Press</p>
                    <p>Cable Lat Raises</p>
                    <p className={`bg-[${accent.foreground}]`}>Skull Crushers</p>
                    <p>Rope Pushdown</p>
                </div>
            </div>

            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg`}>
                <div className={`flex flex-col bg-[${accent.foreground}] rounded-t-lg`}>
                    <p className={`pt-2`}>Friday</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">PULL</p>
                        <p className="text-xs font-thin">Back, Rear Delts, Biceps</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>Pull Ups</p>
                    <p className={`bg-[${accent.foreground}]`}>T-Bar Row</p>
                    <p>One Arm DB Row</p>
                    <p className={`bg-[${accent.foreground}]`}>Rear Delt Fly</p>
                    <p>Shrugs</p>
                    <p className={`bg-[${accent.foreground}]`}>Preacher Curl</p>
                    <p>Incline DB Curl</p>
                    <p className={`bg-[${accent.foreground}]`}>Forearm</p>
                </div>
            </div>

            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg`}>
                <div className={`flex flex-col bg-[${accent.foreground}] rounded-t-lg`}>
                    <p className={`pt-2`}>Saturday</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">LEGS</p>
                        <p className="text-xs font-thin">Quad, Hamstring, Calf</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>Hack Squat</p>
                    <p className={`bg-[${accent.foreground}]`}>Bulgarian Split Squat</p>
                    <p>Hip Thrust</p>
                    <p className={`bg-[${accent.foreground}]`}>Seated Leg Curl</p>
                    <p>Abductions</p>
                    <p className={`bg-[${accent.foreground}]`}>Adductions</p>
                    <p>Seated Calk Raise</p>
                </div>
            </div>

            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg  bg-[${accent.foreground}]`}>
                <div className={`flex flex-col rounded-t-lg`}>
                    <p className={`pt-2`}>Sunday</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">REST</p>
                        <p className="text-xs font-thin">Cardio, Walking</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>8k - 10k steps</p>
                    <p>Stretching</p>
                    <p>Mobility</p>
                </div>
            </div>

            <div className={`grid grid-cols-1 font-semibold p-2 rounded-lg gap-2 shadow-lg`}>
                <div className={`flex flex-col bg-[${accent.foreground}] rounded-t-lg`}>
                    <p className={`pt-2`}>Curcuit</p>
                    <div className="flex flex-col justify-center py-2">
                        <p className="text-xs ">FULL BODY</p>
                        <p className="text-xs font-thin">Chest, Bicep, Shoulder, Tricep, Lats, Legs</p>
                    </div>
                </div>
                <div className={`flex flex-col even:py-1 mt-2 font-normal`}>
                    <p>Leg Press</p>
                    <p className={`bg-[${accent.foreground}]`}>Incline DB Press</p>
                    <p>Lat Pulldown</p>
                    <p className={`bg-[${accent.foreground}]`}>Romanian Deadlift</p>
                    <p>Seated DB Shoulder Press</p>
                    <p className={`bg-[${accent.foreground}]`}>Cable Seated Row</p>
                    <p>Lat Raises</p>
                    <p className={`bg-[${accent.foreground}]`}>EZ-Bar Curl</p>
                    <p>Rope Tricep Pushdown</p>
                </div>
            </div>
        </div>
        <p className={`text-left border-l-4 pl-2 mt-24 border-l-red-400/40 text-4xl bg-gradient-to-r py-2 from-[${accent.foreground}] to-transparent mb-5`}>Gallery</p>
        <div className="button-container2 mb-5 flex flex-col shadow-lg pb-5 rounded-xl gap-1 items-center justify-center">
            <p className={`font-bold ${auth ? `text-[${styles.success}]` : `text-[${styles.danger}]`}`}>
                {auth ? 'Lock' : 'Authenticate'}
            </p>
            <button
                onClick={handleAuth}
                className="button-shadow px-5 p-2 rounded-full text-white"
            >
                {auth ? <IconUnlock /> : <IconLock />}
            </button>
        </div>
        <div className={`grid grid-cols-2 items-center gap-10 ${auth ? 'blur-none' : 'blur-2xl'}`}>
            <img src={Collage3} alt="Company Logo" width="600" className="rounded-xl" />
            <img src={Collage4} alt="Company Logo" width="600" className="rounded-xl" />
            <img src={Collage5} alt="Company Logo" width="600" className="rounded-xl" />
            <img src={Collage2} alt="Company Logo" width="600" className="rounded-xl" />
            <img src={Collage1} alt="Company Logo" width="600" className="rounded-xl" />
        </div>
        {showAuthModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
                <div className={`w-80 rounded-xl bg-[${accent.foreground}] p-6 shadow-xl`}>
                    <h3 className="text-lg font-semibold mb-4">
                        Authentication Required
                    </h3>
                    <input
                        type="password"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={4}
                        value={passcode}
                        onChange={handlePasscodeChange}
                        placeholder="CODE"
                        disabled={loading}
                        autoFocus
                        className={`w-full rounded-lg p-3 text-center tracking-[1em] bg-[${accent.background}]/80 ring-2 ring-[${accent.header}]`}
                    />

                    {loading && (
                        <p className="text-sm mt-2">Verifying...</p>
                    )}

                    {authError && (
                        <p className={`text-sm font-semibold text-[${styles.danger}] mt-2`}>
                            Invalid passcode. Try again.
                        </p>
                    )}

                    <button
                        onClick={handleCancel}
                        className={`mt-5 w-[10.5rem] rounded-lg bg-auth-cancel-button p-2 ring-2 ring-[${accent.header}]`}
                    >
                        <span className="text-white font-semibold px-1">Cancel</span>
                    </button>

                </div>
            </div>
        )}
    </div>
}