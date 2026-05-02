import Logo1 from "../../assets/917c8454708516e26661430e3612741748fe4608.png"
import Logo2 from "../../assets/9504de00287d6021fec5e6dc795f00865f2c1006.png"
import Money from "../../assets/a4d8050ffc856054173b9be93a4b1335564f53c1.png"



export const Header = () => {
    return (
        <div className="flex items-center rounded-[16px] shadow-xl w-full mb-5">
          <div className="flex items-center ">
              <img src={Logo1} alt="logo1" className="w-1/9 p-3"/>
              <span className="border-r-2 border-gray-100 h-13"/>
              <img src={Logo2} alt="logo2" className="w-1/9 p-3"/>
          </div>
          <div className="flex items-center justify-center gap-2">
              <img src={Money} alt="money" className="w-1/7 "/>
              <span className="text-2xl font-bold [-webkit-text-stroke:1.7px_#365FAC] text-[#FFCC01]">100 000 000</span>
          </div>
        </div>
    )
}