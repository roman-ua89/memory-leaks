import { NavLink } from "react-router";

export const Header = () => {

    return (
        <header className="py-5 mb-10">
            <nav className="flex gap-4 justify-center">
                <NavLink to="/" className="btn-yellow">Theory</NavLink>
                <NavLink to="/leak1" className="btn-blue">Global var</NavLink>
                <NavLink to="/leak2" className="btn-blue">Event listeners</NavLink>
                <NavLink to="/leak3" className="btn-blue">Timers</NavLink>
                <NavLink to="/leak4" className="btn-blue">Closures</NavLink>
                <NavLink to="/leak5" className="btn-blue">Detached DOM Element</NavLink>
            </nav>
        </header>

    )
}