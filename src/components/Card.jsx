import './Card.css'
const Card = ({image, altImage, title, alias, description, capabilities}) => {
    return(
        <>
        <div className="card">
            <div className="cardImage">
                <img src={image} alt={altImage} />
            </div>
            <div className="cardContent">
                <h3>{title}</h3>
                {alias && <p className="alias">{alias}</p>}
                <p className="description">
                {description}
                </p>
                {capabilities && <p className="capabilities"><span className="bold">Capabilities:</span> {capabilities}</p>}
            </div>
        </div>
        </>
    )
}

export default Card;