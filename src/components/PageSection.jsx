import CardContainer from './CardContainer';
import SectionHeading from './SectionHeading';
import './PageSection.css'

const PageSection = (props) => {
    return(
        <>
        <div className="pageSection">
        <SectionHeading heading={props.title} />
        <CardContainer type={props.cardType} data={props.data} images={props.images}/>
        </div>
        </>
    )
}

export default PageSection;