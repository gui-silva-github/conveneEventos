import type { FC } from "react";
import { Link } from "react-router-dom";

import classes from "./EventItem.module.css"
import ConveneEvent from "../../../models/event";
import addDay from "../../../util/date";

const EventItem: FC<{event: ConveneEvent}> = ({event}) => {
    const date = addDay(event.date)

    return (
        <article className={classes.eventItem}>
            <img className={classes.img} src={`http://localhost:3000/${event.image}`} alt={event.title} />
            <div className={classes.content}>
                <div>
                    <h2 className={classes.h2}>{event.title}</h2>
                    <p className={classes.date}>{date}</p>
                    <p className={classes.location}>{event.location}</p>
                </div>
                <p className={classes.button}>
                    <Link to={`/events/${event.id}`} className="button">
                        Ver detalhes
                    </Link>
                </p>
            </div>
        </article>
    )
}

export default EventItem