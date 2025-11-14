import css from './Header.module.css'
import IconBar from '../ui/IconBar/IconBar';
import { useToggle } from '../../hooks/useToggle.js';

export default function Header () {

    const { toggle, handleAlternate } = useToggle(false)

    return (
        <header className={css.header}>
            <div className={css.contentNavigator}>
                <div className={css.contentLogo}>
                    <img src="/assets/images/logo.svg" alt="logo" />
                    <IconBar methodToggle={handleAlternate}/>
                </div>
                <nav className={`${css.navigation} ${toggle ? css.isOpen : css.isClose}`}>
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