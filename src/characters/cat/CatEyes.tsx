interface CatEyesProps {
  visible: boolean
  imageSrc: string
}

export function CatEyes({ visible, imageSrc }: CatEyesProps) {
  return (
    <img
      className={`cat-eyes-layer ${visible ? 'is-visible' : ''}`}
      src={imageSrc}
      alt=""
      draggable="false"
    />
  )
}
