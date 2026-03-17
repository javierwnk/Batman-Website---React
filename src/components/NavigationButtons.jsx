import './NavigationButtons.css'
const NavigationButtons = ({onClick, value}) => {
    return(
        <>
        <button className='navButtons' onClick={onClick}>{value}</button>
        </>
    )
}

export default NavigationButtons;