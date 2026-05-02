import {Header} from "../../Components/Header"
import {Inventory} from "../../Components/Inventory";
import {Shop} from "../../Components/Shop";
import {Pokemons} from "../../Components/Pokemons";
import {Garden} from "../../Components/Garden";
import {Hunt} from "../../Components/Hunt";


export const MainPage = () => {
    return (
        <>
            <Header />
            <div className="flex justify-between  gap-4.5 ">
                <Inventory/>
                <div className="w-full h-full ">
                    <Pokemons/>
                    <Garden/>
                    <Hunt/>
                </div>
                <Shop/>
            </div>

        </>
    )
}