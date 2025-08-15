import { type SVGProps } from "react";

export default function WooCommerce(props: SVGProps<SVGSVGElement>) {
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
      <title>{"WooCommerce"}</title>
      <rect width="24" height="24" rx="4" fill="#96588A" />
      <path
        d="M6 8c0-.6.4-1 1-1h2c.6 0 1 .4 1 1v1c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V8zm7 0c0-.6.4-1 1-1h2c.6 0 1 .4 1 1v1c0 .6-.4 1-1 1h-2c-.6 0-1-.4-1-1V8zM6 13c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v3c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1v-3z"
        fill="#ffffff"
      />
    </svg>
  );
}
