import { useRouter } from "../routing/Router.jsx";

export default function ResponsiveDetails({ initiallyOpen = true, children, ...props }) {
  const { isPhone } = useRouter();
  return (
    <details {...props} open={initiallyOpen && !isPhone}>
      {children}
    </details>
  );
}
