import { ImageResponse } from "next/og";

export const alt = "Antalya fotoğrafçı ve videocu Oğuzhan Çaldıran";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          color: "white",
          background: "linear-gradient(135deg, #030712 55%, #3b1d7a)",
        }}
      >
        <div style={{ fontSize: 34, color: "#a5b4fc" }}>Antalya</div>
        <div style={{ fontSize: 80, marginTop: 12 }}>Oğuzhan Çaldıran</div>
        <div style={{ fontSize: 46, marginTop: 24 }}>
          Fotoğrafçı & Videographer
        </div>
        <div style={{ fontSize: 30, marginTop: 36, color: "#9ca3af" }}>
          Video çekimi · Drone · Sosyal medya · Dijital pazarlama
        </div>
      </div>
    ),
    size,
  );
}
