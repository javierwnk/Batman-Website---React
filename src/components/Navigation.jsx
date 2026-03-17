import NavigationButtons from "./NavigationButtons";
import './Navigation.css'

const Navigation = ({setActivePage}) => {
    return(
        <>
        <nav>
            <NavigationButtons onClick={() => setActivePage("Home")} value="Home" />
            <NavigationButtons onClick={() => setActivePage("Profiles")} value="Characters" />
            <NavigationButtons onClick={() => setActivePage("Gadgets")} value="Gadgets & Tech"/>
            <NavigationButtons onClick={() => setActivePage("Villains")} value="Villains & Allies" />
            <NavigationButtons onClick={() => setActivePage("Media")} value="Videos & Media" />
        </nav>
        </>
    )
}

export default Navigation;