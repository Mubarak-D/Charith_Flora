import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Charith Flora — Fresh Flowers & Bouquets in Galle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #f4dcdd 0%, #fbf7ef 55%, #dfe6d6 100%)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#b8465f", letterSpacing: 6, textTransform: "uppercase" }}>
          Fresh Flowers · Galle
        </div>
        <div style={{ display: "flex", fontSize: 96, color: "#1c3a2a", fontWeight: 700, marginTop: 12, lineHeight: 1.05 }}>
          Charith Flora
        </div>
        <div style={{ display: "flex", fontSize: 40, color: "#2f5741", marginTop: 20, maxWidth: 900 }}>
          Bouquets, wedding car decor & delivery across Galle District
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#2f5741", marginTop: 40 }}>
          Order in minutes on WhatsApp
        </div>
      </div>
    ),
    size,
  );
}
