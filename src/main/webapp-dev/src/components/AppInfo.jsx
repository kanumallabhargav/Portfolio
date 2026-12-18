import { useTheme } from '../context/ThemeContext';
import accentColors from '../themes/accentColors';
import { useAccentColor } from '../context/AccentColorContext';

const tables = [
    {
        id: "application",
        name: "Application",
        x: 700,
        y: 20,
        columns: [
            { name: "Java", type: "Backend" },
            { name: "React UI", type: "Frontend" }
        ]
    },
    {
        id: "backend",
        name: "Backend",
        x: 400,
        y: 170,
        columns: [
            { name: "Java", type: "21" },
            { name: "MultiThreaded" },
            { name: "Gradle", type: "9.5" }
        ]
    },
    {
        id: "framework",
        name: "Framework",
        x: 400,
        y: 500,
        columns: [
            { name: "Spring", type: "7" },
            { name: "Springboot", type: "4.1.1" },
            { name: "AOP" },
            { name: "Rest API" }
        ]
    },
    {
        id: "orm",
        name: "ORM",
        x: 100,
        y: 500,
        columns: [
            { name: "Hibernate", type: "6" },
            { name: "JPARepository" }
        ]
    },
    {
        id: "database",
        name: "Database",
        x: 100,
        y: 300,
        columns: [
            { name: "relational" },
            { name: "MySQL", type: "8" }
        ]
    },
    {
        id: "frontend",
        name: "Frontend",
        x: 1000,
        y: 170,
        columns: [
            { name: "React", type: "19" },
            { name: "Node", type: "24" },
            { name: "NPM", type: "11" },
            { name: "Vite", type: "6" }
        ]
    },
    {
        id: "rendering",
        name: "Rendering",
        x: 1000,
        y: 500,
        columns: [
            { name: "JSX" },
            { name: "Axios" },
            { name: "Router" }
        ]
    },
    {
        id: "styling",
        name: "Styling",
        x: 1300,
        y: 500,
        columns: [
            { name: "Tailwind", type: "4" },
            { name: "CSS", type: "3" }
        ]
    }
];

const connections = [
    {
        id: 1,
        path: "M800 150 V250 H610"
    },
    {
        id: 2,
        path: "M800 150 V250 H990"
    },
    {
        id: 3,
        path: "M1100 380 V490"
    },
    {
        id: 4,
        path: "M1208 580 H1290"
    },
    {
        id: 5,
        path: "M500 340 V490"
    },
    {
        id: 6,
        path: "M200 495 V435"
    },
    {
        id: 7,
        path: "M395 570 H310"
    }
];

function StackTable({ table }) {
    const { theme } = useTheme();
    return (
        <div
            className={`absolute w-[200px] rounded-lg
                       border 
                       ${theme === 'light' ? 'bg-slate-300 border-slate-100' : 'bg-slate-800 text-zinc-300 border-slate-900'} shadow-lg`}
            style={{
                left: table.x,
                top: table.y
            }}
        >
            <div className={`${theme === 'light' ? 'bg-slate-200' : 'bg-slate-700'} rounded p-3 font-bold`}>
                {table.name}
            </div>

            {table.columns.map((column, index) => (
                <div
                    key={index}
                    className={`flex justify-between gap-2
                               px-3 py-2 text-sm
                               border-t ${theme === 'light' ? 'border-slate-800' : 'border-slate-500'}`}
                >
                    <span>
                        {column.name}
                    </span>

                    <span className={`${theme === 'light' ? 'text-slate-800' : 'text-slate-200'} font-semibold`}>
                        {column.type}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default function AppInfo() {
    const { theme } = useTheme();
    const { accentColor } = useAccentColor();
    const accent = accentColors[accentColor][theme];
    return (
        <div className={`w-full overflow-auto ring-4 ring-[${accent.foreground}]
                        ${theme === 'light' ? 'bg-app-info-light' : 'bg-app-info-dark'} rounded-xl`}>

            <div className="relative w-[1300px] h-[800px]">

                <svg className="absolute inset-0 w-full h-full
                                pointer-events-none">

                    <defs>
                        <marker
                            id="arrow"
                            markerWidth="10"
                            markerHeight="10"
                            refX="8"
                            refY="3"
                            orient="auto"
                        >
                            <path
                                d="M0,0 L0,6 L9,3 z"
                                fill={accent.accent}
                            />
                        </marker>
                    </defs>

                    {connections.map(connection => (
                        <path
                            key={connection.id}
                            d={connection.path}
                            fill="none"
                            stroke={accent.accent}
                            strokeWidth="2"
                            markerEnd="url(#arrow)"
                        />
                    ))}

                </svg>

                {tables.map(table => (
                    <StackTable
                        key={table.id}
                        table={table}
                    />
                ))}

            </div>
        </div>
    );
}
