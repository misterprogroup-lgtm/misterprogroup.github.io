import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at top, rgba(245, 193, 93, 0.3), transparent 42%), linear-gradient(145deg, #050505 0%, #0b0b0b 60%, #060606 100%)"
        }}
      >
        <div
          style={{
            display: "flex",
            height: 118,
            width: 118,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 34,
            background: "linear-gradient(135deg, #f97316 0%, #f5c15d 55%, #b45309 100%)"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 8
            }}
          >
            <span style={{ height: 20, width: 20, borderRadius: 5, background: "rgba(5, 5, 5, 0.92)" }} />
            <span style={{ height: 20, width: 20, borderRadius: 5, background: "rgba(5, 5, 5, 0.42)" }} />
            <span style={{ height: 20, width: 20, borderRadius: 5, background: "rgba(5, 5, 5, 0.42)" }} />
            <span style={{ height: 20, width: 20, borderRadius: 5, background: "rgba(5, 5, 5, 0.92)" }} />
          </div>
        </div>
      </div>
    ),
    size
  );
}
