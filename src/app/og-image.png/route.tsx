import { ImageResponse } from "next/og";

import { homeContent } from "@/content/home";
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
            color: "#A2AEC3",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 13,
          }}
        >
          {homeContent.hero.location}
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
          {homeContent.hero.role}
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
          Backend engineering · DevOps · Automation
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
            I build backend services and automate production workflows
          </span>
          <span>for payments, banking and SaaS.</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #182A4A",
          color: "#A2AEC3",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: 13,
          paddingTop: 24,
        }}
      >
        <span>{homeContent.hero.stack.join(" · ")}</span>
        <span>{siteContent.contactEmail}</span>
      </div>
    </div>,
    size
  );
}
