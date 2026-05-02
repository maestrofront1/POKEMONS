import {useState} from "react";
import Arrow from "../assets/Vector.svg";
import {PokemonCards} from "../PokemonCard";
import {GardenCards} from "../GardenCards";

const NAMES = {
    MY_POKEMONS: "My pokemons",
    GARDEN: "Garden",
    HUNT: "Hunt"
} as const;

const SOME_NAMES = {
    [NAMES.MY_POKEMONS]: Array.from({length: 6}, () => <PokemonCards/>),
    [NAMES.GARDEN]: <GardenCards/>,
    [NAMES.HUNT]: "Hunt"
} as const;

type ObjectValues<T> = T[keyof T]

type NamesValues = ObjectValues<typeof NAMES>

export const Accordion = (props: { name: NamesValues} ) => {

    const [isOpen, setIsOpen] = useState(false);

    return <>

        {!isOpen ?  <div className="flex justify-between items-center rounded-2xl shadow-xl w-full  mb-5 p-4">
                <h2 className="font-bold text-2xl [-webkit-text-stroke:1.7px_#365FAC] text-[#FFCC01] w-full">{props.name}</h2>
                <button onClick={() => setIsOpen(!isOpen)}>
                    <img src={Arrow} alt="My Pokemons" className=" p-4" />
                </button>
            </div>
            :
            <div className="h-150 flex flex-col rounded-2xl shadow-xl w-full  mb-5 p-4">
            <div className="flex justify-between items-center">
                <h2 className="font-bold text-2xl [-webkit-text-stroke:1.7px_#365FAC] text-[#FFCC01] w-full">{props.name}</h2>
                <button onClick={() => setIsOpen(!isOpen)}>
                    <img src={Arrow} alt="My Pokemons" className="rotate-180 p-4" />
                </button>
            </div>
                <div className="grid grid-cols-4 justify-center gap-5">{SOME_NAMES[props.name]}</div>
        </div>
        }

    </>
}