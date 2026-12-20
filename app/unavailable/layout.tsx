import "./unavailable.css";

// Tailwind is loaded only for this route (see unavailable.css), so it never
// touches the rest of the site's plain-CSS design. The page is in English, so
// it is laid out left-to-right inside the Arabic (RTL) document.
export default function UnavailableLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" dir="ltr">
      {children}
    </div>
  );
}
