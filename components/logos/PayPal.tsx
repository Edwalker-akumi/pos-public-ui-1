import { type SVGProps } from "react";

export default function PayPal(props: SVGProps<SVGSVGElement>) {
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
      <title>{"PayPal"}</title>
      <defs>
        <linearGradient
          id="paypal-gradient"
          x1="0%"
          x2="100%"
          y1="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#0070BA" />
          <stop offset="100%" stopColor="#003087" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="4" fill="url(#paypal-gradient)" />
      <path
        d="M7.5 6h4.2c2.1 0 3.8 1.7 3.8 3.8 0 2.1-1.7 3.8-3.8 3.8H9.2l-.8 3.9H6.7L7.5 6zm2.7 5.6h1.5c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5h-1.5l-.5 3z"
        fill="#ffffff"
      />
    </svg>
  );
}
