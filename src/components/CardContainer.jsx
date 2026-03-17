import Card from "./Card";
import VideoCard from "./VideoCard"
import './CardContainer.css'
import ImageCard from "./ImageCard";

const CardContainer = ({type, data, images}) => {

    let content;

    switch (type) {
        case "video":
            content = data.map((data, index) => {
                return <VideoCard title={data.title} description={data.description} src={data.url} />
            })
            break;

        case "card":
            content = data.map((data, index) => {
                return <Card image={images[index]} altImage={data.imageAlt} title={data.name} alias={data.alias} description={data.description} capabilities={data.capabilities} />
            })
            break;

        case "image":
            content = data.map((data, index) => {
                return <ImageCard image={images[index]} description={data} />
            })
            break;
            
        default:
            content = <div className="card"><h3>There is no content to show</h3></div>
            break;
    }
    
    if(type == "video") {
        
    } 

    return(
        <>
        <div className="cardContainer">
           {content}
        </div>
        </>
    )
}

export default CardContainer;