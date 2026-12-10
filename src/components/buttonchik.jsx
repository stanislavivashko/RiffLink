export default function Buttonchik({children,onClick, className = ''}){
    return(
        <button type='button'onClick={onClick} className={className} >
            {children}
        </button>
    )
}