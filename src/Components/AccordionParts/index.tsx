import Arrow from "../../assets/Vector.svg";
import {useState} from "react";


export const FirstPart = (props: { name: string }) => {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex justify-between items-center rounded-2xl shadow-xl w-full  mb-5 p-4">
            <h2 className="font-bold text-2xl [-webkit-text-stroke:1.7px_#365FAC] text-[#FFCC01] w-full">{props.name}</h2>
            <button onClick={() => setIsOpen(!isOpen)}>
                <img src={Arrow} alt="My Pokemons" className=" p-4" />
            </button>
        </div>
    )
}