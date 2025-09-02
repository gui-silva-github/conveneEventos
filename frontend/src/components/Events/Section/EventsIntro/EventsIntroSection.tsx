import { Link } from "react-router-dom"

import type { FC } from "react"
import classes from "./EventsIntroSection.module.css"

const EventsIntroSection: FC = () => {
    
    return (
        <section
            className={`${classes.overviewSection} content-section`}
        >
            <h2 className={classes.overh2}>
                Conecte-se com pessoas incríveis <br/> ou 
                <strong className={classes.overStrong}> descubra uma nova paixão</strong>
            </h2>
            <p className={classes.overP}>Qualquer um pode organizar e juntar-se em eventos no Convene Eventos</p>
            <p className={classes.overP}>
                <Link to="/events/new" className="button">
                    Crie seu primeiro evento
                </Link>
            </p>
        </section>
    )

}

export default EventsIntroSection