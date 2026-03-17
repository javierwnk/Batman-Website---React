import PageSection from "../components/PageSection";
import PageTitle from "../components/PageTitle";
import villainsData from '../data/villains.json';
import alliesData from '../data/allies.json';
import joker from '../images/allies-villains/joker.jpg';
import freeze from '../images/allies-villains/mr-freeze.jpg';
import riddler from '../images/allies-villains/riddler.jpg';
import robin from '../images/allies-villains/robin.jpg';
import redRobin from '../images/allies-villains/red-robin.jpg';
import nightwing from '../images/allies-villains/nightwing.jpg';

const Villains = () => {

    const villainsImages = [joker,riddler,freeze]
    const alliesImages = [nightwing,redRobin,robin]

    return (
        <>
         <PageTitle title="Villains & Allies" subtitle="The rogues gallery and trusted companions" />
         <PageSection title="Villains" cardType="card" data={villainsData} images={villainsImages}/>
         <PageSection title="Allies" cardType="card" data={alliesData} images={alliesImages} />
        </>
    )
}

export default Villains;