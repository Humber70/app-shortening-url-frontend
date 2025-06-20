import css from './Footer.module.css' 
import Button from "../ui/Button/Button"
import FooterSocialIcons from './FooterSocialIcons/FooterSocialIcons'

export default function Footer () {
    return (
        <footer className={css.footer}>
            <div className={css.sectionButtonFooter}>
                <h1>Boost your links today</h1>
                <Button />
            </div>
            <div className={css.sectionContactFooter}>
                <a className={css.logoFooter} href="/">Shortly</a>
                <ol>
                    <li className={css.titleLink}>Features</li>
                    <li><a href="">Link Shortening</a></li>
                    <li><a href="">Branded Links</a></li>
                    <li><a href="">Analytics</a></li>
                </ol>
                <ol>
                    <li className={css.titleLink}>Resources</li>
                    <li><a href="">Blog</a></li>
                    <li><a href="">Developers</a></li>
                    <li><a href="">Support</a></li>
                </ol>
                <ol>
                    <li className={css.titleLink}>Company</li>
                    <li><a href="">About</a></li>
                    <li><a href="">Our Team</a></li>
                    <li><a href="">Careers</a></li>
                    <li><a href="">Contact</a></li> 
                </ol>
                <FooterSocialIcons />
            </div>
      </footer>
    )
}