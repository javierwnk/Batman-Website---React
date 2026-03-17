import PageSection from "../components/PageSection";
import PageTitle from "../components/PageTitle";
import gadgetsData from '../data/gadgets.json';
import vehiclesData from '../data/vehicles.json';
import batmobile from '../images/vehicles/batmobile.jpg'
import batplane from '../images/vehicles/batplane.jpg'
import batpod from '../images/vehicles/batpod.jpg'
import batarang from '../images/gadgets/Batarang.jpg'
import grapnel from '../images/gadgets/grapnel-gun.jpg'
import belt from '../images/gadgets/utility-belt.jpg'

const Gadgets = () => {

    const vehiclesImages = [batmobile, batpod, batplane]
    const gadgetsImages = [batarang,grapnel,belt]

    return (
        <>
        <PageTitle title="Gadgets & Technology" subtitle="The cutting-edge equipment that makes Batman formidable" />
        <PageSection title="Batarangs & Gadgets" cardType="card" data={gadgetsData} images={gadgetsImages} />
        <PageSection title="Batmobile & Vehicles" cardType="card" data={vehiclesData} images={vehiclesImages} />
        </>
    )
}

export default Gadgets;