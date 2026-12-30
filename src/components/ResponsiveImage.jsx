import { useEffect, useRef, useState } from "react";

const photos = {
  campus: "Students approaching a historic German university",
  library: "Student researching German degree programs in a library",
  documents: "Application documents, pen and laptop on a desk",
  arrival: "Student with luggage arriving at a German train station",
  "germany-students-campus":
    "International students walking on a German university campus",
  "eurostep-consultation": "Student and adviser reviewing university options",
  "scholarship-financial-planning":
    "Student planning a budget for university in Germany",
  heidelberg:
    "Two students walking along the Neckar river in Heidelberg, Germany",
};

export default function ResponsiveImage({
  name,
  priority = false,
  sizes = "(min-width: 1024px) 520px, 95vw",
  alt = photos[name],
  ...props
}) {
  const image = useRef(null);
  const [settled, setSettled] = useState(null);
  useEffect(() => {
    if (image.current.complete) setSettled(name);
  }, [name]);
  const [width, height, variants] =
    name === "heidelberg"
      ? [1860, 846, [768, 1280, 1860]]
      : ["campus", "library", "documents", "arrival"].includes(name)
        ? [768, 512, [480, 768]]
        : [1122, 1402, [480, 768, 1122]];
  const url = (size) =>
    import.meta.env.BASE_URL + "media/" + name + "-" + size + ".webp";
  return (
    <img
      {...props}
      ref={image}
      data-loading={settled === name ? undefined : ""}
      onLoad={() => setSettled(name)}
      onError={() => setSettled(name)}
      alt={alt}
      width={width}
      height={height}
      src={url(768)}
      srcSet={variants.map((size) => url(size) + " " + size + "w").join(", ")}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
