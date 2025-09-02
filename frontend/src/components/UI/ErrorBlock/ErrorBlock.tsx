import type { FC } from "react";
import classes from "./ErrorBlock.module.css"

const ErrorBlock: FC<{title: string, message: string, errors?: any[]}> = ({title, message, errors}) => {
    return (
        <div className={classes.errorBlock}>
            <div className={classes.icon}>!</div>
            <div className="error-block-text">
                <h2 className={classes.h2}>{title}</h2>
                <p className={classes.p}>{message}</p>
                {errors && Object.values(errors).length > 0 && (
                    <ul>
                        {Object.values(errors).map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}

export default ErrorBlock