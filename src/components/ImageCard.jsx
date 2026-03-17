import "./ImageCard.css"

const ImageCard = ({image,description}) => {
    return(
        <>
        <div className="imageCard">
            <img src={image} alt={description} />
        </div>
        </>
    )
}

export default ImageCard;