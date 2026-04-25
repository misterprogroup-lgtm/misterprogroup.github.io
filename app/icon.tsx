import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512
};

export const contentType = "image/png";

export default function Icon() {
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
            "radial-gradient(circle at top, rgba(245, 193, 93, 0.34), transparent 40%), linear-gradient(145deg, #050505 0%, #0b0b0b 60%, #060606 100%)"
        }}
      >
        <div
          style={{
            display: "flex",
            height: 320,
            width: 320,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 92,
            background: "linear-gradient(135deg, #f97316 0%, #f5c15d 55%, #b45309 100%)",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.35)"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 18
            }}
          >
            <span style={{ height: 58, width: 58, borderRadius: 12, background: "rgba(5, 5, 5, 0.92)" }} />
            <span style={{ height: 58, width: 58, borderRadius: 12, background: "rgba(5, 5, 5, 0.42)" }} />
            <span style={{ height: 58, width: 58, borderRadius: 12, background: "rgba(5, 5, 5, 0.42)" }} />
            <span style={{ height: 58, width: 58, borderRadius: 12, background: "rgba(5, 5, 5, 0.92)" }} />
          </div>
        </div>
      </div>
    ),
    size
  );
}
