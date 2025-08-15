import { type SVGProps } from "react";

export default function Square(props: SVGProps<SVGSVGElement>) {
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
      <title>{"Square"}</title>
      <rect width="24" height="24" rx="4" fill="#000000" />
      <rect x="6" y="6" width="12" height="12" rx="2" fill="#ffffff" />
    </svg>
  );
}
