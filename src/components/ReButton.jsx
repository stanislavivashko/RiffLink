import styles from './ReButton.module.css'
export default function Button({
    children,
    onClick,
    variant = 'def',
    disabled = false,
    type = "button",
    className = ''
}){
    const ButtonClassName = `${styles.btn} ${styles[variant] || ''}${className}`;
    return(
        <button
        type={type}
        onClick = {onClick}
        disabled = {disabled}
        className={ButtonClassName}
        >
            {children}
        </button>
    )
}
