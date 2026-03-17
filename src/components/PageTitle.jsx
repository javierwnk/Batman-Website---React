import './PageTitle.css'

const PageTitle = (props) => {
    return(
        <>
        <div className="pageTitle">
            <h2>{props.title}</h2>
            <p>{props.subtitle}</p>
        </div>
        </>
    )
}

export default PageTitle