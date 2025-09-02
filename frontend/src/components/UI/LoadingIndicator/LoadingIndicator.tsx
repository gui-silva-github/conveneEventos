import type { FC } from "react"
import classes from "./LoadingIndicator.module.css"

const LoadingIndicator: FC = () => {
    return (
        <div className={classes['lds-ring']}>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>
    )
}

export default LoadingIndicator