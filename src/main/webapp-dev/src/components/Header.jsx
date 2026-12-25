import { useState, useEffect } from 'react';
import { IconUpArrow, IconDownArrow, IconSettings, IconSun, IconMoon, IconCalc } from '../assets/static/Icons'
import Logo from '../assets/static/logo.png';
import LogoDark from '../assets/static/logo-dark.png';
import SettingsMenu from './SettingsMenu';
import { useTheme } from '../context/ThemeContext';
import { useAccentColor } from '../context/AccentColorContext';
import accentColors from '../themes/accentColors';
import { useGrade } from '../context/GlassContext';
import CalcMenu from './CalcMenu';

export default function Header() {
    const [showMenu, setShowMenu] = useState(false)
    const [showCalc, setShowCalc] = useState(false)
    const { theme } = useTheme();
    const { accentColor } = useAccentColor();
    const accent = accentColors[accentColor][theme];
    const { grade } = useGrade();

    const [temperature, setTemperature] = useState(null);
    const [feelsLike, setFeelsLike] = useState(null);
    const [isDay, setIsDay] = useState(null);

    useEffect(() => {
        const fetchWeather = async () => {
            const response = await fetch(
                "https://api.open-meteo.com/v1/forecast?latitude=17.385&longitude=78.4867&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=Asia/Kolkata"
            );

            const data = await response.json();
            setTemperature(data.current.temperature_2m);
            setFeelsLike(data.current.apparent_temperature);
            setIsDay(data.current.is_day);
        };

        fetchWeather();
    }, []);

    const scrollToBottom = () => {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const handleSettingsClick = () => {
        setShowMenu(!showMenu);
        setRotate(prev => !prev);
    }

    const handleCalcClick = () => {
        setShowCalc(!showCalc);
    }

    return <div
        className={`font-semibold
                    mx-12 mt-3 px-10 h-8
                    rounded-full
                    fixed top-0 inset-x-0 z-50
                    flex items-center text-xl justify-between
                    ${grade === `fg` ? `bg-[${accent.header}]/80 backdrop-blur-sm` : 'liquid-glass'}`}
    >
        <span className='mt-1'>
            <img src={theme === 'light' ? LogoDark : Logo} alt="Company Logo" width="190" />
        </span>
        <div className='flex gap-2 text-sm items-center'>
            <p className={`weather-font text-[${accent.text}]/50 mr-24`}>ॐ</p>
            <p className={`weather-font text-[${accent.text}]`}>Hyderabad</p>
            <span className='pl-3 my-auto'>{isDay ? <IconSun theme={accent.text} /> : <IconMoon theme={accent.text} />}</span>
            <p className={`text-[${accent.text}]`}><span className={`text-[${accent.text}]/70`}>Current: </span>{temperature}&deg;C</p>
            <p className={`text-[${accent.text}]`}>/</p>
            <p className={`text-[${accent.text}]`}><span className={`text-[${accent.text}]/70`}>Feels Like: </span>{feelsLike}&deg;C</p>
            <p className={`weather-font text-[${accent.text}]/50 ml-24`}>ॐ</p>
        </div>
        <div className='pt-1.5'>

            <button className={`mr-1.5
                        hover:bg-[${accent.accent}]/30 active:bg-[${accent.accent}]/20
                        rounded-full p-0.5`}
                onClick={scrollToTop}
            >
                <IconUpArrow theme={accent.text} />
            </button>
            <button className={`hover:bg-[${accent.accent}]/30 active:bg-[${accent.accent}]/20
                        rounded-full p-0.5`}
                onClick={scrollToBottom}
            >
                <IconDownArrow theme={accent.text} />
            </button>
            <button
                className={`${showCalc ? `bg-[${accent.accent}] py-1 button-scale-up` : undefined} ml-5 rounded-t-full`}
                onClick={handleCalcClick}
            >
                <IconCalc theme={showCalc ? accent.textInvert : accent.text} />
            </button>
            <button
                className={`${showMenu ? `bg-[${accent.accent}] py-1 button-scale-up` : undefined} ml-5 rounded-t-full`}
                onClick={handleSettingsClick}
            >
                <IconSettings theme={showMenu ? accent.textInvert : accent.text} />
            </button>
            <SettingsMenu showMenu={showMenu} />
        </div>
        <CalcMenu showMenu={showCalc} />
    </div>
}