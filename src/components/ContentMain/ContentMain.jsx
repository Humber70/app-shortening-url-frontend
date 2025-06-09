import Button from '../Button/Button'
import css from './ContentMain.module.css'

export default function ContentMain () {
  return (
    <main className={css.containerLayout}>
        <section className={css.sectionIllustrator}>
          <div className={css.contentDescription}>
            <h1>More than just shorter links</h1>
            <p>Build your brand’s recognition and get detailed insights on how your links are performing.</p>
            <Button />
          </div>
          <div className={css.contentImageIllustrator}>
            <img src="/assets/images/illustration-working.svg" alt="illustration-working" />
          </div>
        </section>
        <section>
          <form onSubmit={ e => e.preventDefault() }>
            <input type="text" placeholder="shorten a linkg here..."/>
            <button type="submit">shorten it!</button>
          </form>
        </section>
        <section>
          <h1>Advanced Statistics</h1>
          <p>Track how your links are performing across the web with our advanced statistics dashboard.</p>
        </section>
        <section>
          <ol>
            <li>
              <img src="/assets/icons/icon-brand-recognition.svg" alt="icon-brand" />
              <h2>Brand Recognition</h2>
              <p>Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.</p>
            </li>

            <li>
              <img src="/assets/icons/icon-detailed-records.svg" alt="icon-detailed" />
              <h2>Detailed Records</h2>
              <p>Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.</p>
            </li>

            <li>
              <img src="/assets/icons/icon-fully-customizable.svg" alt="icon-fully" />
              <h2>Fully Customizable</h2>
              <p>Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.</p>
            </li>
          </ol>
        </section>
      </main>
  )
}