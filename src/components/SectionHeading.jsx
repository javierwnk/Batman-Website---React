import './SectionHeading.css'
const SectionHeading = (props) => {
    return(
        <>
        <h3 className="sectionHeading">{props.heading}</h3>
        </>
    )
}

export default SectionHeading;