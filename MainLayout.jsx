import Footer from "../components/Footer";
import Nav from "../components/Nav";
import MainRoute from "../Routes/MainRoute";

export default function MainLayout(){
    return(
        <>
            <Nav/>
                <MainRoute/>
            <Footer/>
        </>
    )
}