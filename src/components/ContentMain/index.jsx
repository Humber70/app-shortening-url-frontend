import Input from './Input/Input'
import SectionIllustrator from './SectionIllustator/SectionIllustrator'
import SectionInfo from './SectionInfo/SectionInfo'
import SectionCards from './SectionCards/SectionCards'

import css from './index.module.css'

export default function ContentMain () {
  return (
    <main className={css.containerLayout}>
      <SectionIllustrator />
      <Input />
      <SectionInfo />
      <SectionCards />
    </main>
  )
}