import style from './Button.module.scss'

export default function Button({onClick, children}) {

    return (
        <button
            className={style.button}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
