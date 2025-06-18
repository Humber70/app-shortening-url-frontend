import css from './Footer.module.css' 
import Button from "../ui/Button/Button"

export default function Footer () {
    return (
        <footer className={css.footer}>
            <div className={css.sectionButtonFooter}>
                <h1>Boost your links today</h1>
                <Button />
            </div>
            <div className={css.sectionContactFooter}>
                <img src="/assets/images/logo.svg" alt="logo" />
                <ol>
                    <li>Features</li>
                    <li><a href="">Link Shortening</a></li>
                    <li><a href="">Branded Links</a></li>
                    <li><a href="">Analytics</a></li>
                </ol>
                <ol>
                    <li>Resources</li>
                    <li><a href="">Blog</a></li>
                    <li><a href="">Developers</a></li>
                    <li><a href="">Support</a></li>
                </ol>
                <ol>
                    <li>Company</li>
                    <li><a href="">About</a></li>
                    <li><a href="">Our Team</a></li>
                    <li><a href="">Careers</a></li>
                    <li><a href="">Contact</a></li> 
                </ol>
                <div>
                    <img src="/assets/icons/icon-facebook.svg" alt="icon-facebook" />
                    <img src="/assets/icons/icon-twitter.svg" alt="icon-twitter" />
                    <img src="/assets/icons/icon-pinterest.svg" alt="icon-pinterest" />
                    <img src="/assets/icons/icon-instagram.svg" alt="icon-instagram" />
                </div>
            </div>
      </footer>
    )
}