import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { useAccentColor } from "../context/AccentColorContext";
import accentColors from "../themes/accentColors";
import axios from "axios";
import { RechartsDevtools } from '@recharts/devtools';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    Line,
    LineChart,
} from "recharts";

export default function MonthlyReports() {
    const [monthlyStats, setMonthlyStats] = useState([]);
    const [currentMonthOverview, setCurrentMonthOverview] = useState([]);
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

    useEffect(() => {
        axios
            .get("http://localhost:8080/api/reports/current-month/progress")
            .then((response) => {
                setCurrentMonthOverview(response.data);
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
                    <p className={`text-center text-[${accent.text}]/70 text-xl`}>Current Gain</p>
                    <p className={`text-center text-4xl animate animate-pulse hover:animate-none`}>
                        {currentMonthOverview.currentGain}
                    </p>
                </div>
                <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                    <p className={`text-center text-[${accent.text}]/70 text-xl`}>Current Spent</p>
                    <p className={`text-center text-4xl text-[${accent.text}]`}>
                        {currentMonthOverview.currentSpent}
                    </p>
                </div>
                <div className={`grid grid-cols-1 font-semibold bg-[${accent.foreground}] py-5 rounded-lg shadow-2xl`}>
                    <p className={`text-center text-[${accent.text}]/70 text-xl`}>Remaining Gain</p>
                    <p className={`text-center text-4xl text-[${accent.text}]`}>
                        {currentMonthOverview.remainingGain}
                    </p>
                </div>
            </div>
            <div className={`grid grid-cols-6 font-semibold bg-[${accent.foreground}] py-2 gap-2`}>
                <p className="border-r">Month</p>
                <p className="border-r">Total Gain</p>
                <p className="border-r">Total Spent</p>
                <p className="border-r">Total Deficit</p>
                <p className="border-r">Active Load</p>
                <p>TFL</p>
            </div>
            {monthlyStats.map((ms) => (<div key={ms.id} className={`grid grid-cols-6 even:bg-[${accent.foreground}] even:py-1 animate-row mt-2`}>
                <p>{ms.month}</p>
                <p>{ms.totalGain}</p>
                <p>{ms.totalSpent}</p>
                <p>{ms.deficit}</p>
                <p>{ms.active}</p>
                <p>{ms.loss}</p>
            </div>
            ))}
            <div className={`grid grid-cols-6 font-semibold bg-[${accent.foreground}] py-2 gap-2 shadow-lg mt-3`}>
                <p className="border-r">Month</p>
                <p className="border-r">Total Gain</p>
                <p className="border-r">Total Spent</p>
                <p className="border-r">Total Deficit</p>
                <p className="border-r">Active Load</p>
                <p>TFL</p>
            </div>
            <p className={`border-l-2 mt-24 px-4 ml-4 font-semibold bg-[${accent.foreground}] w-fit py-2 rounded-full h-fit border-l-red-400/40 shadow-md text-[${accent.text}]`}>Monthly Loss Distribution</p>
            <div className="rounded-xl pt-4 pr-4 shadow-md">
                <LineChart
                    style={{ width: '100%', maxHeight: '30vh', aspectRatio: 1.618 }}
                    responsive
                    data={monthlyStats}
                    margin={{
                        top: 15,
                        right: 0,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid />
                    <XAxis dataKey="month" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="loss" strokeDasharray="2 2" stroke={accent.text} />
                    <RechartsDevtools />
                </LineChart>
            </div>
            <p className={`border-l-2 mt-24 px-4 ml-4 font-semibold bg-[${accent.foreground}] w-fit py-2 rounded-full h-fit border-l-red-400/40 shadow-md text-[${accent.text}]`}>Monthly Active Load</p>
            <div className="rounded-xl pt-4 pr-4 shadow-md">
                <LineChart
                    style={{ width: '100%', maxHeight: '30vh', aspectRatio: 1.618 }}
                    responsive
                    data={monthlyStats}
                    margin={{
                        top: 15,
                        right: 0,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid />
                    <XAxis dataKey="month" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="active" strokeDasharray="2 2" stroke={accent.text} />
                    <RechartsDevtools />
                </LineChart>
            </div>
        </div>
        <div className="grid grid-cols-2 mt-12 gap-5">
            <div className="rounded-xl pt-4 pr-4 shadow-md">
                <p className={`border-l-2 px-4 ml-4 font-semibold bg-[${accent.foreground}] w-fit py-2 rounded-full h-fit border-l-red-400/40 shadow-md text-[${accent.text}]`}>Monthly Gain Distribution</p>
                <LineChart
                    style={{ width: '100%', maxHeight: '30vh', aspectRatio: 1.618 }}
                    responsive
                    data={monthlyStats}
                    margin={{
                        top: 15,
                        right: 0,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid />
                    <XAxis dataKey="month" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="totalGain" strokeDasharray="2 2" stroke={accent.text} />
                    <RechartsDevtools />
                </LineChart>
            </div>
            <div className="rounded-xl pt-4 pr-4 shadow-md">
                <p className={`border-l-2 px-4 ml-4 font-semibold bg-[${accent.foreground}] w-fit py-2 rounded-full h-fit border-l-red-400/40 shadow-md text-[${accent.text}]`}>Monthly Spent Distribution</p>
                <LineChart
                    style={{ width: '100%', maxHeight: '30vh', aspectRatio: 1.618 }}
                    responsive
                    data={monthlyStats}
                    margin={{
                        top: 15,
                        right: 0,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid />
                    <XAxis dataKey="month" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="totalSpent" strokeDasharray="2 2" stroke={accent.text} />
                    <RechartsDevtools />
                </LineChart>
            </div>
        </div>
    </>
}