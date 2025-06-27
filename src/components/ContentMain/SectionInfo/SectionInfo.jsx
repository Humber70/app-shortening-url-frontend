import css from './SectionInfo.module.css'

export default function SectionInfo () {
  return (
    <section className={css.sectionInfo}>
      <h1>Advanced Statistics</h1>
      <div className={css.sectionInfoPragraph}>
        <p>Track how your links are performing across the web with </p> 
        <p>our advanced statistics dashboard.</p>
      </div>
    </section>
  )
}