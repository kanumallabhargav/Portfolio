import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { useAccentColor } from "../context/AccentColorContext";
import accentColors from "../themes/accentColors";
import axios from "axios";

export default function MonthlyReports() {
    const [monthlyStats, setMonthlyStats] = useState([]);
    const { theme } = useTheme();
    const { accentColor } = useAccentColor();
    const accent = accentColors[accentColor][theme];

    useEffect(() => {
        axios
            .get("http://localhost:8080/api/reports/monthly/list")
            .then((response) => {
                setMonthlyStats(response.data);
            })
            .catch((error) => {
                console.error(error);
            })
    }, [])

    return <>
    <div className="text-center">
                <p className={`text-left border-l-4 pl-2 border-l-red-400/40 text-4xl bg-gradient-to-r py-2 from-[${accent.foreground}] to-transparent mb-5`}>Monthly Metrics</p>
                <div className="grid grid-cols-3 mb-3 gap-2">
                    <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                        <p className={`text-center text-[${accent.text}]/70 text-xl`}>Current Gain / Limit</p>
                        {/* <p className={`text-center text-4xl ${currentWeekProgress.currentGain > currentWeekProgress.gainLimit ? `text-[${styles.danger}]` : `text-[${styles.success}]`} animate animate-pulse hover:animate-none`}>
                            {currentWeekProgress.currentGain}
                        </p>
                        <p className={`text-center text-sm text-[${accent.text}]/70 mt-1`}>{currentWeekProgress.gainLimit}</p> */}
                    </div>
                    <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                        <p className={`text-center text-[${accent.text}]/70 text-xl`}>Current Spent</p>
                        <p className={`text-center text-4xl text-[${accent.text}]`}>
                            {/* {currentWeekProgress.currentSpent} */}
                        </p>
                    </div>
                    <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                        <p className={`text-center text-[${accent.text}]/70 text-xl`}>Remaining Gain</p>
                        <p className={`text-center text-4xl text-[${accent.text}]`}>
                            {/* {currentWeekProgress.remainingGain} */}
                        </p>
                    </div>
                </div>
                <div className={`grid grid-cols-5 font-semibold bg-[${accent.foreground}] py-2 gap-2`}>
                    <p className="border-r">Month</p>
                    <p className="border-r">Total Gain</p>
                    <p className="border-r">Total Spent</p>
                    <p className="border-r">Total Deficit</p>
                    <p>TFL</p>
                </div>
                {monthlyStats.map((ms) => (<div key={ms.id} className={`grid grid-cols-5 even:bg-[${accent.foreground}] even:py-1 animate-row mt-2`}>
                    <p>{ms.month}</p>                    
                    <p>{ms.totalGain}</p>
                    <p>{ms.totalSpent}</p>
                    <p>{ms.deficit}</p>
                    <p>{ms.loss}</p>
                </div>
                ))}
                <div className={`grid grid-cols-5 font-semibold bg-[${accent.foreground}] py-2 gap-2 shadow-lg mt-3`}>
                    <p className="border-r">Month</p>
                    <p className="border-r">Total Gain</p>
                    <p className="border-r">Total Spent</p>
                    <p className="border-r">Total Deficit</p>
                    <p>TFL</p>
                </div>
            </div>
    </>
}