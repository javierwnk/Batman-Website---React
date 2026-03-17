import PageSection from "../components/PageSection";
import PageTitle from "../components/PageTitle";
import profilesData from '../data/characters.json'
import bruce from "../images/profiles/bruce-wayne.jpg"
import alfred from "../images/profiles/alfred.jpg"
import grayson from "../images/profiles/dick-grayson.jpg"
import james from "../images/profiles/james-gordon.jpg"
import lucius from "../images/profiles/lucius.jpg"
import rachel from "../images/profiles/rachel.jpg"

const Profiles = () => {

    const images = [bruce,grayson,alfred,james,lucius,rachel]

    return (
        <>
         <PageTitle title="Character Profiles" subtitle="Meet the key figures in the Batman universe" />
         <PageSection title="The Dark Knight and His Allies" cardType="card" data={profilesData} images={images}/>
        </>
    )
}

export default Profiles;