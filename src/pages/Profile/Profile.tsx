import Avatar from '../../component/Avatar'
import Location from '../../assets/location.svg?react'
import Occupation from '../../assets/occupation.svg?react'
import PostCard from './PostCard'
import type { Post } from './PostCard'

const message = 'Hi @everyone, the new designs are attached. Go check them out and let me know if I missed anything. Thanks!'
const posts: Post[] = [
  { id: 'thomas-1', author: 'Thomas Lean', date: '13 April at 08:38 PM', text: message, attachments: true },
  { id: 'bonnie-1', author: 'Bonnie Green', date: '12 April at 08:38 PM', text: message },
  { id: 'thomas-2', author: 'Thomas Lean', date: '12 April at 08:29 PM', text: message, attachments: true },
]

const history = [
  { title: 'Experience', entries: [['Tw', 'Twitch', 'Web Developer, New York, USA'], ['A', 'Apple', 'Web Developer, Palo Alto, USA'], ['G', 'Google', 'Frontend Dev, California, USA']] },
  { title: 'Education', entries: [['SU', 'Stanford University', 'Computer Science and Engineering'], ['TJ', 'Thomas Jeff High School', 'Secondary School Certificate']] },
]

export default function Profile() {
  return <div className="grid min-w-0 gap-4 p-3 tablet:grid-cols-[minmax(12rem,1fr)_minmax(0,2fr)] tablet:p-5 min-[1180px]:grid-cols-[minmax(12rem,1fr)_minmax(0,2.45fr)_minmax(11rem,1fr)]">
    <section aria-label="Profile information" className="dashboard-card tablet:col-start-1 tablet:row-start-1 tablet:self-start">
      <Avatar className="size-24 rounded-card" />
      <h1 className="section-title mt-3">Thomas Lean</h1>
      <p className="mt-1 flex items-center gap-1.5 text-label text-text-muted"><Occupation aria-hidden="true" className="size-4" />Frontend Developer</p>
      <p className="flex items-center gap-1.5 text-label text-text-muted"><Location aria-hidden="true" className="size-4" />United States of America</p>
      <dl className="my-4 grid gap-3 break-words">
        <div><dt className="text-label text-text-muted">Email Address</dt><dd>yourname@example.com</dd></div>
        <div><dt className="text-label text-text-muted">Home Address</dt><dd>92 Miles Drive, Newark, NJ 07103, California, United States of America</dd></div>
        <div><dt className="text-label text-text-muted">Phone Number</dt><dd>+00 123 456 789</dd></div>
      </dl>
      <h2 className="font-bold">About me</h2>
      <p className="mt-1 text-label leading-relaxed text-text-muted">Dedicated and accomplished full-stack developer with years of progressive experience working on web applications, programming and product design.</p>
      <h2 className="mb-2 mt-4 font-bold">Software Skills</h2>
      <ul className="flex flex-wrap gap-1.5">{['Figma', 'React', 'HTML', 'CSS'].map(skill => <li key={skill} className="rounded-control bg-selected px-2 py-1 text-label text-primary">{skill}</li>)}</ul>
    </section>
    <section aria-label="Activity feed" className="min-w-0 space-y-3 tablet:col-start-2 tablet:row-start-1 tablet:row-span-2 min-[1180px]:row-span-1">
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </section>
    <aside aria-label="Experience and education" className="dashboard-card space-y-5 self-start tablet:col-start-1 tablet:row-start-2 min-[1180px]:col-start-3 min-[1180px]:row-start-1">
      {history.map(({ title, entries }) => <section key={title}><h2 className="font-bold">{title}</h2><ul className="mt-2 divide-y divide-border">
        {entries.map(([initial, name, description]) => <li key={name} className="flex items-center gap-2 py-2">
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-control bg-selected text-label font-bold text-primary">{initial}</span>
          <div><p className="font-semibold">{name}</p><p className="text-label text-text-muted">{description}</p></div>
        </li>)}
      </ul></section>)}
    </aside>
  </div>
}
