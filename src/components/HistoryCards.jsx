import "./HistoryCards.css"
const HistoryCards = (props) => {

    return (
        <>
        <div className="historyCard">
            <div className="information">
                <h3>{props.title}</h3>
                <p>{props.content}</p>
            </div>
            <div className="image">
                <img src={props.imagePath} alt={props.imageAlt} />
            </div>
        </div>
        </>
    )
}

export default HistoryCards;