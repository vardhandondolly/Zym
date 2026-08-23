import useReveal from "../hooks/useReveal";

export default function Reveal({
  as: Tag = "div",
  animation = "fade-up",
  delay = 0,
  className = "",
  children,
  ...rest
}) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${animation} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
