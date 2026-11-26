import { useRouter } from "../routing/Router.jsx";

// Dense content collapses on phones (always closed to start) and is shown in
// full on larger screens, where a plain heading replaces the toggle.
export default function Disclosure({
  summary,
  summaryClassName = "",
  className = "",
  children,
  ...props
}) {
  const { isPhone } = useRouter();

  if (!isPhone) {
    return (
      <div className={className} {...props}>
        <div className={summaryClassName}>{summary}</div>
        {children}
      </div>
    );
  }

  return (
    <details className={className} {...props}>
      <summary className={summaryClassName}>{summary}</summary>
      {children}
    </details>
  );
}
