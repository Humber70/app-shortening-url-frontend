import css from './Header.module.css'
import { useState } from 'react';
import IconBar from '../ui/IconBar/IconBar';

export default function Header () {
    const [toggleNavigation, setToggleNavigation] = useState(false);
    const handleToggleNavigation = () => setToggleNavigation(!toggleNavigation)

    return (
        <header className={css.header}>
            <div className={css.contentNavigator}>
                <div className={css.contentLogo}>
                    <img src="/assets/images/logo.svg" alt="logo" />
                    <IconBar eventOnClick={handleToggleNavigation} />
                </div>
                <nav className={`${css.navigation} ${toggleNavigation ? css.isOpen : css.isClose}`}>
                    <ul className={css.listNavigation}>
                        <li><a href="#">Features</a></li>
                        <li><a href="#Pricing">Pricing</a></li>
                        <li><a href="#Resource">Resource</a></li>
                    </ul>
                    <div className={`${css.containerRegister}`}>
                        <button className={css.login}>Login</button>
                        <button className={css.register}>Sign Up</button>
                    </div>
                </nav>
            </div>
        </header>
    )
}