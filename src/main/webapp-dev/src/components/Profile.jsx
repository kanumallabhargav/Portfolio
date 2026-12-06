import {
    IconUser,
    IconWork,
    IconSkills,
    IconEmail,
    IconX,
    IconLinkedIn,
    IconPhone,
    IconLocation,
    IconEducation,
    IconDownload,
    IconPosition
} from "../assets/static/Icons";
import {useState} from "react";
import ProfileContentHelper from "./profile/ProfileContentHelper"
import ProfileButton from "./profile/ProfileButton";
import ProfilePhoto from '../assets/static/ProfilePhoto.jpg'
import About from "./profile/About.jsx";
import {useTheme} from "../context/ThemeContext.jsx";
import {useAccentColor} from "../context/AccentColorContext.jsx";
import accentColors from "../themes/accentColors.js";

const handleLinkedIn = () => {
    window.open("https://www.linkedin.com/in/bhargav-kanumalla-68b8841a7", "_blank", "noopener,noreferrer")
}

const handleX = () => {
    window.open("https://x.com/BhargavK53554", "_blank", "noopener,noreferrer")
}

export default function Profile() {
    const [selectedTopic, setSelectedTopic] = useState('about');
    const {theme} = useTheme();
    const {accentColor} = useAccentColor();
    const accent = accentColors[accentColor][theme];

    function clickHandler(selectedButton) {
        setSelectedTopic(selectedButton);
    }

    return (
        <div className="grid grid-cols-6">
            <div className="relative w-80 h-48 bg-transparent rounded-lg">
                <div className="p-4 text-white">
                    <div className="mt-16 h-[38rem] shadow-2xl rounded-lg select-none"
                         style={{backgroundColor: accent.foreground}}>
                        &nbsp;
                        <div className="mt-36 flex justify-around mx-10">
                            <button className={`h-10 w-10 rounded-full bg-slate-300/40
                                                hover:bg-[${accent.accent}]/50
                                                active:bg-slate-500 
                                                flex flex-col items-center justify-center`}>
                                <span><IconEmail/></span>
                            </button>
                            <button className={`h-10 w-10 rounded-full bg-slate-300/40
                                                hover:bg-[${accent.accent}]/50 
                                                active:bg-slate-500 
                                                flex flex-col items-center justify-center`}
                                    onClick={handleX}
                            >
                                <span><IconX/></span>
                            </button>
                            <button className={`h-10 w-10 rounded-full bg-slate-300/40
                                                hover:bg-[${accent.accent}]/50  
                                                active:bg-slate-500 
                                                flex flex-col items-center justify-center`}
                                    onClick={handleLinkedIn}
                            >
                                <span><IconLinkedIn/></span>
                            </button>
                        </div>
                        <div className="bg-slate-300/20 mx-10 rounded-xl py-2 my-8 shadow-md">
                            <div className="flex gap-5 px-5 mt-6 items-center">
                                <div className="bg-slate-400/50 p-2 rounded-lg">
                                    <IconPosition/>
                                </div>
                                <p className={`font-semibold text-[${accent.text}] text-xs items-center`}>Full Stack Developer</p>
                            </div>
                            <div className="flex gap-5 px-5 mt-6 items-center">
                                <div className="bg-slate-400/50 p-2 rounded-lg">
                                    <IconPhone/>
                                </div>
                                <p className={`text-[${accent.text}] text-xs`}>+91 7032 252923</p>
                            </div>
                            <div className="flex gap-5 px-5 mt-6 pt-2 items-center">
                                <div className="bg-slate-400/50 p-2 rounded-lg">
                                    <IconLocation/>
                                </div>
                                <p className={`text-[${accent.text}] text-xs`}>Hyderabad</p>
                            </div>
                            <div className="flex gap-5 px-5 mt-6 items-center">
                                <div className="bg-slate-400/50 p-2 rounded-lg">
                                    <IconEducation/>
                                </div>
                                <p className={`text-[${accent.text}] text-xs`}>University of Illinois</p>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <button
                                className={`flex gap-2 px-4 py-2 rounded-xl shadow-md active:shadow-inner hover:bg-[${accent.background}]/50`}
                                style={{backgroundColor: accent.background, color: accent.text}}>
                                <span><IconDownload/></span>Download Resume
                            </button>
                        </div>
                    </div>
                </div>
                <div
                    className="absolute top-0 right-10 left-10 bg-gradient-to-r from-violet-600/40 to-red-400/40 text-black p-2 rounded-2xl shadow-2xl z-10 h-58">
                    <img src={ProfilePhoto} alt="Company Logo" width="300" className="rounded-xl"/>
                </div>
            </div>
            <div
                className="text-white col-span-4 ml-28 lg:ml-36 lg:mr-3 mr-12 rounded-lg h-[43rem] shadow-2xl"
                style={{backgroundColor: accent.foreground}}>
                {!selectedTopic ? <About/> : <ProfileContentHelper
                    selectedTopic={selectedTopic}/>}
            </div>
            <div
                className="mr-12 rounded-full h-[10rem] w-10 flex flex-col items-center justify-around list-none shadow-2xl"
                style={{backgroundColor: accent.foreground}}>
                <ProfileButton clickHandler={() => clickHandler('about')}
                               isSelected={selectedTopic === 'about'}> <IconUser theme={selectedTopic === 'about'? accent.textInvert : accent.text}/></ProfileButton>
                <ProfileButton clickHandler={() => clickHandler('work')}
                               isSelected={selectedTopic === 'work'}> <IconWork theme={selectedTopic === 'work'? accent.textInvert : accent.text}/></ProfileButton>
                <ProfileButton clickHandler={() => clickHandler('skills')}
                               isSelected={selectedTopic === 'skills'}> <IconSkills theme={selectedTopic === 'skills'? accent.textInvert : accent.text}/></ProfileButton>
            </div>
        </div>
    );
}