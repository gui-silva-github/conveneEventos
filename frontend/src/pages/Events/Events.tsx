import { Link, Outlet } from "react-router-dom";

import Header from "../../components/Common/Header/Header"
import EventsIntroSection from "../../components/Events/Section/EventsIntro/EventsIntroSection"
import FindEventSection from "../../components/Events/Section/FindEvent/FindEventSection"
import NewEventsSection from "../../components/Events/Section/NewEvents/NewEventsSection"
import type { FC } from "react";

const Events: FC = () => {
    return (
        <>
            <Outlet />
            <Header>
                <Link to="/events/new" className="button">
                    Novo Evento
                </Link>
            </Header>
            <main>
                <EventsIntroSection />
                <NewEventsSection />
                <FindEventSection />
            </main>
        </>
    )
}

export default Events