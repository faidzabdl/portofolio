import { Image as ImageIcon } from 'lucide-react'

export default function PhotoCard({ src, alt, label = 'profile.jpg', className = '' }) {
  return (
    <figure className={`photo-card ${className}`}>
     
      <div className="photo-card-frame">
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </figure>
  )
}
