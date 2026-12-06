import { useState } from "react";
import YearlyReports from "./YearlyReports";
import MonthlyReports from "./MonthlyReports";
import Reports from "./Reports";
import { useTheme } from "../context/ThemeContext";
import { useAccentColor } from "../context/AccentColorContext";
import accentColors from "../themes/accentColors";

export default function ReportHelper() {
    const [reportView, setReportView] = useState('weekly')
    const {theme} = useTheme();
    const {accentColor} = useAccentColor();
    const accent = accentColors[accentColor][theme];

    function handleTabViewClick(statViewTab) {
        setReportView(statViewTab);
    }

    const currentTabView = {
            weekly: <Reports />,
            monthly: <MonthlyReports />,
            yearly: <YearlyReports />
        }

    return <>
    <div className={`flex gap-4 mb-10 justify-around rounded-full mx-48`} style={{ backgroundColor: accent.foreground, color: accent.text }}>
                <button
                    className={`
                        p-1 w-full
                        ${reportView === 'weekly' ? `bg-[${accent.accent}] text-[${accent.textInvert}] rounded-full` : 'bg-transparent'}
                    `}
                    onClick={() => { handleTabViewClick('weekly') }}>
                    Weekly
                </button>
                <button
                    className={`
                        p-1 w-full
                        ${reportView === 'monthly' ? `bg-[${accent.accent}] text-[${accent.textInvert}] rounded-full` : 'bg-transparent'}
                    `}
                    onClick={() => { handleTabViewClick('monthly') }}>
                    Monthly
                </button>
                <button
                    className={`
                        p-1 w-full
                        ${reportView === 'yearly' ? `bg-[${accent.accent}] text-[${accent.textInvert}] rounded-full` : 'bg-transparent'}
                    `}
                    onClick={() => { handleTabViewClick('yearly') }}>
                    Yearly
                </button>
            </div>
            {currentTabView[reportView]}
            </>
}