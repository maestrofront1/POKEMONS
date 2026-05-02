import type {ReactNode} from "react";
import { RxCross1 } from "react-icons/rx";
interface ModalProps {
    isOpen: boolean,
    onClose: () => void,
    children: ReactNode,
}


export const ModalPokemonSettings = ({isOpen, onClose, children}:ModalProps) => {

    if (!isOpen) return null

    return (
        <div className="fixed inset-0  z-50  w-1/2 h-1/2 m-auto" onClick={onClose}>
           <div className="bg-white p-6  backdrop-blur-sm shadow-lg">
               <div className="flex justify-center items-center ">
                   <div>
                       <h3>Управление покемоном clerify</h3>
                   </div>
                   <div>
                       <RxCross1/>
                   </div>
               </div>
               <div className="" onClick={(e) => e.stopPropagation()}>
                   <div>
                       <button>Накормить</button>
                   </div>
                   <div>
                       <button>Статистика</button>
                   </div>
               </div>
               {children}
           </div>
        </div>
    )
}