import { useIsFetching } from "@tanstack/react-query";
import type { FC } from "react";
import classes from "./Header.module.css"

const Header: FC<{children: React.ReactNode}> = ({ children }) => {
    const fetching = useIsFetching()

    return (
        <>
            <div className={classes.loading}>
                {fetching > 0 && <progress />}
            </div>
            <header className={classes.mainHeader} id="header-title">
                <div className={classes.headerTitle}>
                    <h1>Convene Eventos</h1>
                </div>
                <nav className={classes.nav}>{children}</nav>
            </header>
        </>
    )
}

export default Header