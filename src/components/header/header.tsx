import { NavLink } from "react-router-dom";
import "./header.scss";

export const Header = () => {
    const getClassActive = ({ isActive }: {isActive: boolean}): string => {
        return isActive ? 'header-link active' : 'header-link';
    }
    return (
        <header className="header">
            <div className="header-container">
                <NavLink to="/" className={getClassActive}>Home</NavLink>
                <NavLink to="/todo" className={getClassActive}>ToDo</NavLink>
            </div>
        </header>
    )
}