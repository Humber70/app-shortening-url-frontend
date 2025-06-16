import css from './SectionCards.module.css'
import Cards from '../../ui/Cards/Cards'

export default function SectionCards () {
  return (
    <section className={css.contentCards}>
      <Cards title='Bran Regognition' description='Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.' urlImage='/assets/icons/icon-brand-recognition.svg' altImage='icon-brand'/>

      <Cards title='Detailed Records' description='Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.' urlImage='/assets/icons/icon-detailed-records.svg' altImage='icon-detailed'/>

      <Cards title='Fully Customizable' description='Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.' urlImage='/assets/icons/icon-fully-customizable.svg' altImage='icon-fully'/>
    </section>
  )
}