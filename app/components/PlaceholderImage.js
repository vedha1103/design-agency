'use client'

import Image from 'next/image'

export default function PlaceholderImage({ width = 600, height = 400, text = 'Image' }) {
  return (
    <Image
      src={`https://picsum.photos/seed/${text}/${width}/${height}`}
      alt={text}
      width={width}
      height={height}
      className="object-cover"
    />
  )
}