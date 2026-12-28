export default function ResponsiveImage({
  name,
  admission = false,
  priority = false,
  sizes,
  ...props
}) {
  const width = admission ? 1079 : 1122;
  const height = admission ? 1439 : 1402;
  const url = (size) =>
    import.meta.env.BASE_URL + "media/" + name + "-" + size + ".webp";
  return (
    <img
      {...props}
      width={width}
      height={height}
      src={url(768)}
      srcSet={[480, 768, width]
        .map((size) => url(size) + " " + size + "w")
        .join(", ")}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
