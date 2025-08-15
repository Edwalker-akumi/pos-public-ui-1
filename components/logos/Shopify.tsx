import { type SVGProps } from "react";

export default function Shopify(props: SVGProps<SVGSVGElement>) {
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
      <title>{"Shopify"}</title>
      <rect width="24" height="24" rx="4" fill="#95BF47" />
      <path
        d="M16.8 7.2c0-.1-.1-.2-.2-.2-.1 0-1.8-.1-1.8-.1s-1.2-1.2-1.3-1.3c-.1-.1-.3-.1-.4 0L12.5 6c-.4-.1-.9-.2-1.4-.2-2.1 0-3.6 1.3-4.1 3.1-.8.2-1.4.4-1.5.4-.5.2-.5.2-.6.6L4.5 18h11.4l.9-10.8zm-4.3-.7c-.3.1-.6.2-1 .3V6.4c.3 0 .6.1.8.3.1.2.2.5.2.8zm-1.8-.3v.4c-.4.1-.8.2-1.2.4.4-1.5 1.1-2.2 1.9-2.4.1.5.1 1.1-.7 1.6zm-.9-2.7c.2 0 .4.1.6.2-.9.3-1.8 1.2-2.2 3-.3.1-.6.2-.9.3.5-1.5 1.5-3.5 2.5-3.5z"
        fill="#ffffff"
      />
    </svg>
  );
}
