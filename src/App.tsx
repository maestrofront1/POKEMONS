import './App.css'
import {MainPage} from "./Pages/Main";
import {DndProvider} from "react-dnd";
import {HTML5Backend} from "react-dnd-html5-backend";


function App() {

  return (
    <div className="m-4">
       <DndProvider  backend={HTML5Backend}>
           <MainPage/>
       </DndProvider>
    </div>
  )
}

export default App
