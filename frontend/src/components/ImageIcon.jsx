const ImageIcon = ({ src, alt = "icon", className = "h-8 w-8" }) => {
  return (
    <img 
      src={src} 
      alt={alt} 
      className={`${className} object-contain`}
      loading="lazy"
    />
  )
}

export default ImageIcon