import PageSection from "../components/PageSection";
import PageTitle from "../components/PageTitle";
import moviesData from "../data/movies.json";
import batmanLive from '../images/gallery/batman-live-action.jpg';
import batmanRobin from '../images/gallery/batman-robin.jpg';
import batman from '../images/gallery/batman.jpg';
import joker from '../images/gallery/joker.jpg';

const Media = () => {

    const images = [batman, batmanRobin, joker, batmanLive]
    const altText = ["Batman", "Batman and Robin together in battle position", "The Joker", "Scene from The Batman"]

    return (
        <>
        <PageTitle title="Videos & Media" subtitle="Movie trailers and image gallery" />
        <PageSection title="Movie Trailers" cardType="video" data={moviesData}/>
        <PageSection title="Image Gallery" cardType="image" data={altText} images={images} />
        </>
    )
}

export default Media;