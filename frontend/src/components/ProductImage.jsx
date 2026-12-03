import { useState } from "react";

const cloudinaryUpload = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/.+)$/;

export default function ProductImage({ src, alt, sizes, widths = [240, 480, 720], ...props }) {
  const [failedSource, setFailedSource] = useState(null);
  const upload = failedSource === src ? null : src?.match(cloudinaryUpload);
  const imageAtWidth = (width) =>
    `${upload[1]}c_fill,w_${width},h_${Math.round(width * 9 / 8)}/f_auto/q_auto/${upload[2]}`;

  return (
    <img
      {...props}
      src={upload ? imageAtWidth(widths[0]) : src || undefined}
      srcSet={upload ? widths.map((width) => `${imageAtWidth(width)} ${width}w`).join(", ") : undefined}
      sizes={upload ? sizes : undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={upload ? () => setFailedSource(src) : undefined}
    />
  );
}
