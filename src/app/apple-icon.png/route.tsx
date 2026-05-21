import { ImageResponse } from "next/og";

export const runtime = "edge";

const size = {
  width: 180,
  height: 180,
};

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0C1A33",
      }}
    >
      <div
        style={{
          width: 146,
          height: 146,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid #E8C97A",
          color: "#E8C97A",
          fontFamily: "Georgia, Times New Roman, serif",
          fontSize: 92,
          lineHeight: 1,
        }}
      >
        G
      </div>
    </div>,
    size
  );
}
