import Calculator from './Calculator';

export default function CalcMenu({ showMenu }) {

    return (
        <div className={
            `${showMenu ? 'animate-slide-in' : 'animate-slide-out'} 
            w-36 px-2 py-4 
            rounded-b-xl 
            absolute right-40 top-5`}>
            <Calculator />
        </div>
    )
}