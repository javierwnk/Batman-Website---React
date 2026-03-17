import Navigation from "./Navigation";
import './Header.css'
import logo from "../images/logo.png"

const Header = ({setActivePage}) => {
    return(
        <>
            <header>
                <div className="logo">
                    <a onClick={()=>setActivePage("Home")}>
                        <h1>Batman</h1>
                        <img src={logo} alt="Batman Logo" />
                    </a>
                </div>

                <Navigation setActivePage={setActivePage} />
            </header>
        </>
    )
}

export default Header;