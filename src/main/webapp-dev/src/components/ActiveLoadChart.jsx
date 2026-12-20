import { CartesianGrid, Legend, Bar, BarChart, Tooltip, XAxis, YAxis, LabelList } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import { useEffect, useState } from 'react';
import axios from "axios";
import { useTheme } from '../context/ThemeContext';
import { useAccentColor } from '../context/AccentColorContext';
import accentColors from '../themes/accentColors';
import { getDateMinusDays } from '../util/dateUtils';
import { IconCalendar } from '../assets/static/Icons';


export default function ActiveLoadChart() {
  const [activeLoadData, setActiveLoadData] = useState([]);
  const { theme } = useTheme();
  const { accentColor } = useAccentColor();
  const accent = accentColors[accentColor][theme];
  const [activeLoadStartDate, setActiveLoadStartDate] = useState(getDateMinusDays());

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/charts/active-load/${activeLoadStartDate}`)
      .then((response) => {
        setActiveLoadData(response.data)
      })
      .catch((error) => {
        console.error(error);
      });
  }, [activeLoadStartDate]);

  const handleSelectedDate = (e) => {
    setActiveLoadStartDate(e.target.value);
  }

  return (
    <>
      <div className={`flex flex-col px-2 mb-5 inset-shadow rounded-b-[2rem] py-2 w-fit bg-[${accent.background}]/20`}>
        <p className={`text-[${accent.text}] mb-2 font-semibold`}>Start Date</p>
        <div className="relative inline-flex items-center w-full">
          <input
            type="date"
            name="statDate"
            value={activeLoadStartDate}
            onChange={handleSelectedDate}
            className={`rounded-[2rem] bg-[${accent.foreground}] text-[${accent.text}] p-3 font-semibold `}
            required
          />
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              e.currentTarget.parentElement
                .querySelector('input')
                .showPicker();
            }}
          >
            <IconCalendar />
          </span>
        </div>
      </div>
      <BarChart
        style={{ width: '100%', maxHeight: '50vh', aspectRatio: 1.618 }}
        responsive
        data={activeLoadData}
        margin={{
          top: 15,
          right: 0,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="2 2" stroke="#6E6E6E" />
        <XAxis dataKey="date" padding={{ left: 30, right: 30 }} stroke={accent.text} />
        <YAxis width="auto" stroke={accent.text} />
        <Tooltip
          cursor={{ stroke: `#F54927` }}
          contentStyle={{ backgroundColor: `${accent.foreground}`, borderColor: '#fff' }}
        />
        <Legend />
        <Bar dataKey="active" stackId="a" isAnimationActive={true}>
          <LabelList dataKey="active" position="inside" background />
        </Bar>
        <RechartsDevtools />
      </BarChart>
    </>
  );
}