
import Slidebar from "../components/Slidebar";
import Mountain from "../components/Mountain";
import WaterFall from "../components/WaterFall";
import Park from "../components/Park";
import Beach from "../components/Beach";
import Scenic from "../components/Scenic";
export default function Home(){
    return(
        <>
            <div>
                <div className="px-3">
                    <Slidebar/>
                    <WaterFall/>
                    <Mountain/>
                    <Park/>
                    <Beach/>
                    <Scenic/>
                </div>
            </div>
        </>
    )
}