import './VideoCard.css'

const VideoCard = ({title, description, src}) => {
    return(
        <>
        <div className="videoCard">
            <div className="video">
                <iframe width="560" height="315" src={src} title={title} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen=""></iframe>
            </div>
            <div className="videoInfo">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
        </>
    )
}

export default VideoCard;