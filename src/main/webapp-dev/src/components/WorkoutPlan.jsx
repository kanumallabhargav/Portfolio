import { useTheme } from "../context/ThemeContext";
import { useAccentColor } from "../context/AccentColorContext";
import accentColors from "../themes/accentColors";
import { themeSelector } from "../themes/themeSelector";
import Collage1 from '../assets/static/Collage1.jpeg'
import Collage2 from '../assets/static/Collage2.jpeg'
import Collage3 from '../assets/static/Collage3.jpeg'
import Collage4 from '../assets/static/Collage4.jpeg'
import Collage5 from '../assets/static/Collage5.jpeg'
import Collage6 from '../assets/static/Collage6.jpeg'
import Collage7 from '../assets/static/Collage7.jpeg'
import {
    useState,
    useMemo,
    useEffect
} from "react";
import axios from "axios";
import {
    IconDoubleArrows,
    IconBarsUpArrow,
    IconBarsDownArrow,
    IconActions,
    IconStar,
    IconLock,
    IconUnlock
} from "../assets/static/Icons";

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
    const [stats, setStats] = useState([]);
    const [activeloadMetrics, setActiveLoadMetrics] = useState([]);
    const [showAuthWindow, setShowAuthWindow] = useState(false);
    const [sortConfig, setSortConfig] = useState({
        key: "date",
        direction: "asc",
    });

    useEffect(() => {
        axios
            .get("http://localhost:8080/api/stats/active-load-history")
            .then((response) => {
                setStats(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

    useEffect(() => {
        axios
            .get("http://localhost:8080/api/stats/active-load-metrics")
            .then((response) => {
                setActiveLoadMetrics(response.data);
            })
            .catch((error) => {
                console.error(error);
            })
    }, [])

    const handleAuth = () => {
        if (auth) {
            setAuth(false);
            setPasscode("");
            setAuthError(false);
        } else {
            setShowAuthModal(true);
            setShowAuthWindow(true);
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

    const getSortArrow = (key) => {
        if (sortConfig.key !== key) return <IconDoubleArrows />;
        return sortConfig.direction === "asc" ? <IconBarsUpArrow /> : <IconBarsDownArrow />;
    };

    const resolveCase = (key) => {
        switch (key) {
            case 'date':
                return 'Date';
            case 'active':
                return 'Active';
            case 'star':
                return 'Rating';
        }
    }

    const handleSort = (key) => {
        setSortConfig((prev) => ({
            key,
            direction:
                prev.key === key && prev.direction === "asc"
                    ? "desc"
                    : "asc",
        }));
    };

    const sortedStats = useMemo(() => {
        return [...stats].sort((row1, row2) => {
            const value1 = row1[sortConfig.key];
            const value2 = row2[sortConfig.key];

            let comparison;

            if (sortConfig.key === "date") {
                comparison = value1.localeCompare(value2);
            } else if (
                typeof value1 === "number" &&
                typeof value2 === "number"
            ) {
                comparison = value1 - value2;
            } else {
                comparison = String(value1).localeCompare(String(value2));
            }

            return sortConfig.direction === "asc"
                ? comparison
                : -comparison;
        });
    }, [stats, sortConfig]);

    return <div className="text-center select-none">
        <p className={`text-left border-l-4 pl-2 border-l-red-400/40 text-4xl bg-gradient-to-r py-2 from-[${accent.foreground}] to-transparent mb-5`}>Daily Active Load</p>
        <div className="grid grid-cols-6 mb-3 gap-2">
            <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                <p className={`text-center text-[${accent.text}]/70 text-xl`}>Performance PR</p>
                <p className={`text-center text-4xl text-[${accent.text}]`}>
                    {activeloadMetrics.bestActive}
                </p>
            </div>
            <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                <p className={`text-center text-[${accent.text}]/70 text-xl`}>
                <span className="flex justify-center">
                    <IconStar fill={accent.text} />
                </span>
                </p>
                <p className={`text-center text-4xl text-[${accent.text}]`}>
                    {activeloadMetrics.star1}
                </p>
            </div>
            <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                <p className={`text-center text-[${accent.text}]/70 text-xl`}>
                <span className="flex justify-center">
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                </span>
                </p>
                <p className={`text-center text-4xl text-[${accent.text}]`}>
                    {activeloadMetrics.star2}
                </p>
            </div>
            <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                <p className={`text-center text-[${accent.text}]/70 text-xl`}>
                <span className="flex justify-center">
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                </span>
                </p>
                <p className={`text-center text-4xl text-[${accent.text}]`}>
                    {activeloadMetrics.star3}
                </p>
            </div>
            <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                <p className={`text-center text-[${accent.text}]/70 text-xl`}>
                <span className="flex justify-center">
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                </span>
                </p>
                <p className={`text-center text-4xl text-[${accent.text}]`}>
                    {activeloadMetrics.star4}
                </p>
            </div>
            <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                <p className={`text-center text-[${accent.text}]/70 text-xl`}>
                <span className="flex justify-center">
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                    <IconStar fill={accent.text} />
                </span>
                </p>
                <p className={`text-center text-4xl text-[${accent.text}]`}>
                    {activeloadMetrics.star5}
                </p>
            </div>
        </div>
        <div className="grid grid-cols-1 gap-2 text-center shadow-xl">
            <div className={`grid grid-cols-3 bg-[${accent.header}] py-2`}>
                {["date", "active", "star"].map((key) => (
                    <th key={key}
                        className={`border-x grid xl:grid-cols-4 lg:grid-cols-3 text-[${accent.text}] text-sm`}>
                        {key === "comments" ?
                            <div className="justify-items-center col-span-4"><IconActions theme={accent.text} />
                            </div> :
                            (<>
                                <span className="col-span-1 pl-4">
                                    {getSortArrow(key)}
                                </span>
                                <button
                                    type="button"
                                    className="col-span-2"
                                    onClick={() => handleSort(key)}>
                                    <span className="font-medium">
                                        {resolveCase(key)}
                                    </span>
                                </button>
                            </>)
                        }
                    </th>
                ))}
            </div>
            {sortedStats.map((stat) => (<div key={stat.id}
                className={
                    `grid grid-cols-3 
                                    text-sm 
                                    hover:ring-2 hover:ring-[${accent.accent}] row-view-scale-up hover:rounded-full
                                    even:bg-[${accent.foreground}] 
                                    even:py-1 odd:bg-[${accent.background}]/50 
                                    animate-row 
                                    text-[${accent.text}]`
                }>
                <div className="grid grid-cols-2 text-center">
                    <div className="text-right pr-3">
                        {new Date(stat.date).toLocaleDateString("en-US", {
                            weekday: "long"
                        }).slice(0, 3)},
                    </div>
                    <div className="text-left">
                        {new Date(stat.date).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                        })}
                    </div>

                </div>
                <p>{stat.active}</p>
                <div className="flex justify-center">
                    {stat.star === null ? 'Not Rated' : <div className="flex gap-2">
                        {Array.from({ length: 5 }, (_, index) => (
                            <IconStar
                                key={index}
                                fill={index < stat.star ? `${accent.text}` : 'none'}
                            />
                        ))}
                    </div>}
                </div>
            </div>
            ))}
            <div className={`grid grid-cols-3 bg-[${accent.header}] py-2 text-sm`}>
                <p className="border-r">Date</p>
                <p className="border-r">Active</p>
                <p className="border-r">Star</p>
            </div>
        </div>
        <p className={`text-left mt-24 border-l-4 pl-2 border-l-red-400/40 text-4xl bg-gradient-to-r py-2 from-[${accent.foreground}] to-transparent mb-5`}>PPL Split</p>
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
        {showAuthModal && (
            <div
                hidden={showAuthWindow}
                className="inset-0 z-50 flex items-center justify-center ">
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
                        className={`mt-5 w-[10.5rem] rounded-full bg-auth-cancel-button p-2 ring-2 ring-[${accent.header}]`}
                    >
                        <span className="text-white font-semibold px-1">Cancel</span>
                    </button>

                </div>
            </div>
        )}
        <div className={`grid grid-cols-2 items-center gap-10 ${auth ? 'blur-none' : 'blur-2xl'}`}>
            <img src={Collage7} alt="Trans" width="600" className="rounded-xl" />
            <img src={Collage5} alt="Trans" width="600" className="rounded-xl" />
            <img src={Collage6} alt="Trans" width="600" className="rounded-xl" />
            <img src={Collage3} alt="Trans" width="600" className="rounded-xl" />
            <img src={Collage4} alt="Trans" width="600" className="rounded-xl" />
            <img src={Collage2} alt="Trans" width="600" className="rounded-xl" />
            <img src={Collage1} alt="Trans" width="600" className="rounded-xl" />
        </div>
    </div>
}