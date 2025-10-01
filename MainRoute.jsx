import { BrowserRouter , Routes , Route } from "react-router-dom"
import Home from "../pages/Home"
import About from "../pages/About"
import WaterFall from "../pages/WaterFall"
import Mountain from "../pages/Mountain"
import Park from "../pages/Park"
import Beach from "../pages/Beach"
import Scenic from "../pages/Scenic"
export default function MainRoute(){
    return(
        <>
            
                <Routes>
                    <Route path="*" element={'error 404'} />
                    <Route path="/" element={<Home/>} />
                    <Route path="/about" element={<About/>} />
                    <Route path="/waterfall" element={<WaterFall/>} />
                    <Route path="/mountain" element={<Mountain/>}/>
                    <Route path="/park" element={<Park/>}/>
                    <Route path="/beach" element={<Beach/>}/>
                    <Route path="/scenic" element={<Scenic/>}/>
                </Routes>
           
        </>
    )
}