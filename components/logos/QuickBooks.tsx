import { type SVGProps } from "react";

export default function QuickBooks(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      height="1em"
      style={{
        flex: "none",
        lineHeight: 1,
      }}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      {...props}
    >
      <title>{"QuickBooks"}</title>
      <rect width="24" height="24" rx="4" fill="#0077C5" />
      <circle cx="12" cy="8" r="2" fill="#ffffff" />
      <rect x="8" y="11" width="8" height="2" rx="1" fill="#ffffff" />
      <rect x="6" y="14" width="12" height="2" rx="1" fill="#ffffff" />
      <rect x="9" y="17" width="6" height="1" rx="0.5" fill="#ffffff" />
    </svg>
  );
}
