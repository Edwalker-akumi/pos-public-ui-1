import { type SVGProps } from "react";

export default function Stripe(props: SVGProps<SVGSVGElement>) {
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
      <title>{"Stripe"}</title>
      <rect width="24" height="24" rx="4" fill="#635BFF" />
      <path
        d="M10.5 9.5c0-.8.6-1.2 1.5-1.2 1.3 0 2.9.4 4.2 1.1V6.8c-1.3-.6-2.6-.9-4.2-.9-3.4 0-5.8 1.8-5.8 4.8 0 4.7 6.4 3.9 6.4 5.9 0 .8-.7 1.1-1.7 1.1-1.5 0-3.4-.6-4.9-1.4v2.6c1.5.7 3 1 4.9 1 3.5 0 6-1.7 6-4.8 0-5.1-6.4-4.1-6.4-6.2z"
        fill="#ffffff"
      />
    </svg>
  );
}
