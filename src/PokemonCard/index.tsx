import Settings from "../assets/setting.svg"
import {useState} from "react";
import {ModalPokemonSettings} from "../Components/ModalPokemonSettings";


export const PokemonCards = () => {

    const [modalOpen, setModalOpen] = useState(false);


    return (
        <div className="rounded-2xl shadow-xl mt-4 w-1/2 flex m-auto">
            <div className="flex items-center gap-16 ">
                <span className="">Pokemons</span>
                <button className="" onClick={() => setModalOpen(!modalOpen)}>
                    <img src={Settings} alt="settings" />
                    <ModalPokemonSettings isOpen={modalOpen} onClose={() => setModalOpen(false)}>
                        <>ghbdt</>
                    </ModalPokemonSettings>
                </button>
            </div>
        </div>
    )
}