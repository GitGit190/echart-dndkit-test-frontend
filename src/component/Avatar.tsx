import avatar from '../assets/mock-avatar.png'

export default function Avatar({ name, className = 'size-8 rounded-full' }: { name?: string; className?: string }) {
  return <img src={avatar} alt={name ?? ''} className={`shrink-0 object-cover ${className}`} />
}
