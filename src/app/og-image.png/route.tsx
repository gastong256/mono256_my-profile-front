import { ImageResponse } from "next/og";

import { siteContent } from "@/content/site";

export const runtime = "edge";

const size = {
  width: 1200,
  height: 630,
};

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0C1A33",
        color: "#F2EEDF",
        padding: "40px 80px 46px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #182A4A",
          paddingTop: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #E8C97A",
              color: "#E8C97A",
              fontFamily: "Georgia, Times New Roman, serif",
              fontSize: 24,
              lineHeight: 1,
            }}
          >
            G
          </div>
          <div
            style={{
              color: "#C8C4B5",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 14,
            }}
          >
            {siteContent.domain}
          </div>
        </div>
        <div
          style={{
            color: "#7E8AA0",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 13,
          }}
        >
          argentina · remote
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            color: "#E8C97A",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 2,
            marginBottom: 46,
            textTransform: "uppercase",
          }}
        >
          ~/WHOAMI
        </div>
        <div
          style={{
            fontFamily: "Georgia, Times New Roman, serif",
            fontSize: 96,
            fontWeight: 400,
            letterSpacing: -2,
            lineHeight: 1,
          }}
        >
          {siteContent.name}
        </div>
        <div
          style={{
            color: "#C8C4B5",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 20,
            marginTop: 28,
          }}
        >
          Senior Software Engineer · Backend · Automation · DevOps
        </div>
        <div
          style={{
            color: "#C8C4B5",
            display: "flex",
            flexDirection: "column",
            fontSize: 22,
            lineHeight: 1.45,
            marginTop: 72,
          }}
        >
          <span>
            Backend services, automation workflows and integration layers
          </span>
          <span>
            that operate in real environments across SaaS and banking
            infrastructure.
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #182A4A",
          color: "#7E8AA0",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: 13,
          paddingTop: 24,
        }}
      >
        <span>$ cat ./about.md</span>
        <span>mono256 workspace system · v1.1.1</span>
      </div>
    </div>,
    size
  );
}
