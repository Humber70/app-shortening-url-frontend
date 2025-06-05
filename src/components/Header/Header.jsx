import css from './Header.module.css'

export default function Header () {
    return (
        <header className={css.header}>
            <nav className={css.navigation}>
                <img src="/assets/images/logo.svg" alt="logo" />
                <ul className={css.listNavigation}>
                    <li><a href="#">Features</a></li>
                    <li><a href="#Pricing">Pricing</a></li>
                    <li><a href="#Resource">Resource</a></li>
                </ul>
            </nav>
            <div>
                <button>Login</button>
                <button>Sign Up</button>
            </div>
        </header>
    )
}