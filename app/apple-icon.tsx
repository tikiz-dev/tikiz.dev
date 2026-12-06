import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1b1e23 0%, #121417 100%)",
          position: "relative",
        }}
      >
        <svg
          width="180"
          height="180"
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 22h28M32 22v26"
            stroke="#f5f5f6"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="47" cy="45" r="5" fill="#f0b44c" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
