import HistoryCards from "../components/HistoryCards";
import SectionHeading from "../components/SectionHeading";
import './Home.css';
import data from '../data/origin-story.json';
import wayneDeath from '../images/death-of-the-waynes.jpeg';
import training from '../images/wayne-training.webp';
import becomingBatman from '../images/becoming-batman.jpeg';
import ctaImage from '../images/cta.jpg';

const Home = () => {
    const images = [wayneDeath, training, becomingBatman]
    let cards = data.map((story, index) => {
                    return ( <HistoryCards title={story.title} content={story.content} imagePath={images[index]} imageAlt={story.imageAlt} /> )
                })

    return (
        <>
        <div className="cta" style={{backgroundImage: `url(${ctaImage})`}}>
            <h2>Batman: The Dark Knight</h2>
            <p>Vengeance. Justice. The Night.</p>
        </div>

        <div className="history">
            <SectionHeading heading="Batman's Origin Story" />
            <div className="historyCardsContainer">
                {cards} 
            </div>
        </div>
        </>
    )
}

export default Home;