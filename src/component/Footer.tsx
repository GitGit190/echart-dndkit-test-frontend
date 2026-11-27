import Facebook from '../assets/facebook.svg?react'
import Twitter from '../assets/twitter.svg?react'
import Github from '../assets/github.svg?react'
import Dribbble from '../assets/dribble.svg?react'

const profiles = [
  { label: 'Facebook', url: 'https://www.facebook.com/themesberg', Icon: Facebook },
  { label: 'Twitter', url: 'https://twitter.com/themesberg', Icon: Twitter },
  { label: 'GitHub', url: 'https://github.com/themesberg', Icon: Github },
  { label: 'Dribbble', url: 'https://dribbble.com/themesberg', Icon: Dribbble },
]

export default function Footer() {
  return <footer className="flex flex-wrap items-center justify-between gap-3 bg-surface p-4 text-label text-text-muted tablet:p-5">
    <p>© 2021 Themesberg, LLC. All rights reserved.</p>
    <div className="flex items-center gap-1">{profiles.map(({ label, url, Icon }) =>
      <a key={label} href={url} aria-label={label} className="icon-btn text-black hover:text-black"><Icon aria-hidden="true" className="size-4" /></a>)}</div>
  </footer>
}
