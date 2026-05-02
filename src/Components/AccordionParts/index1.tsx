import Arrow from "../../assets/Vector.svg";
import {useState} from "react";




export const SecondPart = (props: {name: string}) => {

    const [isOpen, setIsOpen] = useState(false);


    return (
        <>
            <div className="h-150 flex flex-col rounded-2xl shadow-xl w-full  mb-5 p-4">
                <div className="flex justify-between items-center">
                    <h2 className="font-bold text-2xl [-webkit-text-stroke:1.7px_#365FAC] text-[#FFCC01] w-full">{props.name}</h2>
                    <button onClick={() => setIsOpen(!isOpen)}>
                        <img src={Arrow} alt="My Pokemons" className="rotate-180 p-4" />
                    </button>
                </div>
            </div>
        </>
    )
}