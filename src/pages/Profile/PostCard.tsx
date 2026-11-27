import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import Avatar from '../../component/Avatar'
import Comment from '../../assets/comment.svg?react'
import Heart from '../../assets/heart.svg?react'
import More from '../../assets/more.svg?react'

export type Post = { id: string; author: string; date: string; text: string; attachments?: boolean }

export default function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false)
  const [comments, setComments] = useState<string[]>([])
  const { register, control, handleSubmit, reset } = useForm<{ comment: string }>({ defaultValues: { comment: '' } })
  const draft = useWatch({ control, name: 'comment' })
  return <article className="dashboard-card">
    <header className="flex items-center gap-2">
      <Avatar /><div className="flex-1"><p className="font-semibold">{post.author}</p><p className="text-label text-text-muted">{post.date}</p></div>
      <details className="relative">
        <summary className="icon-btn cursor-pointer list-none [&::-webkit-details-marker]:hidden" aria-label="Post options"><More aria-hidden="true" className="size-4" /></summary>
        <p className="absolute right-0 z-10 w-44 rounded-control border border-border bg-surface p-2 text-label shadow-card">Posted {post.date}</p>
      </details>
    </header>
    <p className="my-3 leading-relaxed">{post.text}</p>
    {post.attachments && <div className="grid max-w-md gap-2 min-[390px]:grid-cols-2">
      {['Dashboard preview', 'Reports preview'].map((title, index) => <div key={title} role="img" aria-label={title}
        className="aspect-[16/10] overflow-hidden rounded-card border border-border bg-text-primary p-2.5">
        <div className="flex gap-1 pb-2" aria-hidden="true"><span className="size-1 rounded-full bg-danger-soft" /><span className="size-1 rounded-full bg-warning-soft" /><span className="size-1 rounded-full bg-success-soft" /></div>
        <div aria-hidden="true" className="grid h-4/5 grid-cols-[1fr_3fr] gap-1.5 rounded-control bg-page p-1.5">
          <div className="space-y-1 rounded-sm bg-surface-subtle p-1">{[1, 2, 3].map(i => <div key={i} className="h-1 rounded bg-border" />)}</div>
          <div className="grid grid-cols-2 gap-1"><div className="col-span-2 rounded bg-selected" /><div className={index ? 'rounded bg-progress-soft' : 'rounded bg-success-soft'} /><div className="rounded bg-surface-subtle" /></div>
        </div>
      </div>)}
    </div>}
    <div className="my-3 flex flex-wrap items-center gap-4 border-y border-border py-2 text-label text-text-muted">
      <span className="inline-flex items-center gap-1"><Comment aria-hidden="true" className="size-4" />{7 + comments.length} Comments</span>
      <button type="button" aria-pressed={liked} onClick={() => setLiked(!liked)} className="inline-flex items-center gap-1 rounded hover:text-danger aria-pressed:text-danger">
        <Heart aria-hidden="true" className={`size-4 ${liked ? 'fill-current!' : ''}`} />{12 + Number(liked)} Likes
      </button>
    </div>
    {comments.length > 0 && <ul className="mb-3 space-y-1">{comments.map((comment, index) => <li key={index} className="rounded-control bg-page px-3 py-2">{comment}</li>)}</ul>}
    <form className="flex items-center gap-2" onSubmit={handleSubmit(({ comment }) => {
      setComments(items => [...items, comment.trim()])
      reset()
    })}>
      <input className="field min-w-0" aria-label={`Write a comment on ${post.author}'s post`} placeholder="Write comment"
        {...register('comment', { validate: value => Boolean(value.trim()) })} />
      {draft.trim() && <button className="btn-primary" type="submit">Post</button>}
    </form>
  </article>
}
