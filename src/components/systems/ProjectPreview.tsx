'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Expand, X } from 'lucide-react'

const shots = {
  frontdesk: {
    file: 'frontdesk.jpg',
    alt: 'A single confirmed booking and 49 conflicts in the local booking test',
    crop: 'w-[155%] max-w-none',
  },
  northstar: {
    file: 'northstar.png',
    alt: 'Northstar’s dashboard for exploring Olist order data',
    crop: 'w-full',
  },
  hardcase: {
    file: 'hardcase.png',
    alt: 'The Hardcase scientific search workbench and its model selection controls',
    crop: 'w-full',
  },
  trajectory: {
    file: 'trajectory.gif',
    alt: 'A recorded fixture in Trajectory showing an invalid tool call and its error message',
    crop: 'w-full',
  },
}

export function ProjectPreview({ slug, name }: { slug: keyof typeof shots; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState(false)
  const shot = shots[slug]
  const src = '/previews/' + shot.file
  return (
    <>
      <button
        type="button"
        className="group/preview border-edge bg-sunken relative aspect-[2/1] w-full cursor-zoom-in overflow-hidden rounded-lg border text-left"
        aria-label={`Enlarge ${name} screenshot`}
        aria-haspopup="dialog"
        onClick={() => {
          setExpanded(true)
          dialog.current?.showModal()
        }}
      >
        <span className="absolute inset-0 overflow-clip">
          <Image
            src={src}
            alt=""
            width={1440}
            height={900}
            unoptimized
            className={`absolute top-0 left-0 h-auto origin-top-left motion-safe:transition-transform motion-safe:group-hover/preview:scale-[1.025] ${shot.crop}`}
          />
        </span>
        <span className="bg-canvas text-ink border-edge absolute right-2 bottom-2 grid size-9 place-items-center rounded-full border shadow-md">
          <Expand size={16} aria-hidden />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={`${name} screenshot`}
        data-lenis-prevent=""
        className="bg-raised text-ink border-edge fixed inset-0 m-auto w-[min(96vw,1220px)] max-w-none rounded-xl border p-3 backdrop:bg-black/80"
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="mb-2 flex items-center justify-between gap-4 pl-2">
          <span className="font-semibold">{name}</span>
          <button
            type="button"
            aria-label="Close screenshot"
            className="hover:text-accent grid size-11 place-items-center"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden size={21} />
          </button>
        </div>
        {expanded && (
          <Image
            className="mx-auto max-h-[72dvh] w-full rounded-md object-contain"
            width={1440}
            height={900}
            src={src}
            alt={shot.alt}
            unoptimized
          />
        )}
        <p className="text-ink-2 px-2 pt-3 pb-1 text-sm">{shot.alt}.</p>
      </dialog>
    </>
  )
}
