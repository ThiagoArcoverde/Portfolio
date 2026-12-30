import { BotDemo } from '../components/BotDemo'
import { OfferWindow } from '../components/OfferWindow'
import { PageDemo } from '../components/PageDemo'

export function FreelanceSection({ content }) {
  const { pages, bots } = content

  return (
    <section className="section section-wrap freelance-section" id="freelas" aria-labelledby="freelance-title">
      <div className="freelance-heading">
        <h2 id="freelance-title">{content.heading}</h2>
        <p>{content.intro}</p>
      </div>
      <div className="offers">
        <OfferWindow title={pages.title} pickerLabel={content.pickerLabel} options={pages.options}>
          {(option, run) => <PageDemo option={option} run={run} content={pages} />}
        </OfferWindow>
        <OfferWindow title={bots.title} pickerLabel={content.pickerLabel} options={bots.options} footer={<a className="text-link" href="#rhythmia">{bots.example} <span aria-hidden="true">↑</span></a>}>
          {(option, run) => <BotDemo option={option} key={run} content={bots} />}
        </OfferWindow>
      </div>
    </section>
  )
}
