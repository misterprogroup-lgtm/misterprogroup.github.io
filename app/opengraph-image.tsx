import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/config/site";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          background:
            "radial-gradient(circle at 20% 20%, rgba(245, 193, 93, 0.28), transparent 28%), radial-gradient(circle at 82% 18%, rgba(249, 115, 22, 0.22), transparent 26%), linear-gradient(145deg, #050505 0%, #0b0b0b 52%, #060606 100%)",
          color: "#fff8f0",
          padding: "54px 58px",
          fontFamily: "Avenir Next, Segoe UI, sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 36,
            background: "rgba(255, 255, 255, 0.04)",
            padding: 36,
            position: "relative",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "auto -12% 0",
              height: 6,
              background: "linear-gradient(90deg, transparent, #f5c15d, #f97316, transparent)"
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "100%"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  display: "flex",
                  height: 86,
                  width: 86,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 26,
                  background: "linear-gradient(135deg, #f97316 0%, #f5c15d 55%, #b45309 100%)"
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
                  <span style={{ height: 16, width: 16, borderRadius: 4, background: "rgba(5, 5, 5, 0.92)" }} />
                  <span style={{ height: 16, width: 16, borderRadius: 4, background: "rgba(5, 5, 5, 0.42)" }} />
                  <span style={{ height: 16, width: 16, borderRadius: 4, background: "rgba(5, 5, 5, 0.42)" }} />
                  <span style={{ height: 16, width: 16, borderRadius: 4, background: "rgba(5, 5, 5, 0.92)" }} />
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span
                  style={{
                    fontSize: 18,
                    letterSpacing: "0.34em",
                    textTransform: "uppercase",
                    color: "rgba(255, 227, 174, 0.84)"
                  }}
                >
                  {siteConfig.name}
                </span>
                <span
                  style={{
                    fontSize: 16,
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "rgba(248, 250, 252, 0.62)"
                  }}
                >
                  Streaming ivoirien premium
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: 34, alignItems: "stretch" }}>
              <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    alignSelf: "flex-start",
                    borderRadius: 999,
                    border: "1px solid rgba(245, 193, 93, 0.24)",
                    background: "rgba(245, 193, 93, 0.08)",
                    padding: "10px 18px",
                    fontSize: 18,
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    color: "rgba(255, 227, 174, 0.9)"
                  }}
                >
                  {siteConfig.slogan}
                </div>

                <div
                  style={{
                    marginTop: 28,
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    fontSize: 64,
                    lineHeight: 1.05,
                    fontWeight: 700,
                    maxWidth: 720
                  }}
                >
                  <span>Ecoutez en streaming gratuitement.</span>
                  <span style={{ color: "#f5c15d" }}>Telechargez en Premium.</span>
                </div>

                <div
                  style={{
                    marginTop: 24,
                    display: "flex",
                    maxWidth: 760,
                    fontSize: 28,
                    lineHeight: 1.45,
                    color: "rgba(248, 250, 252, 0.76)"
                  }}
                >
                  Une plateforme web mobile-first pour la musique tradi-moderne ivoirienne, le zouglou et le coupe-decale.
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: 278,
                  gap: 18
                }}
              >
                {[
                  ["Streaming gratuit", "Tous les visiteurs"],
                  ["Premium mensuel", "8 000 FCFA / mois"],
                  ["Premium annuel", "60 000 FCFA / an"]
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: 28,
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      background: "rgba(255, 255, 255, 0.05)",
                      padding: 22
                    }}
                  >
                    <span
                      style={{
                        fontSize: 15,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "rgba(248, 250, 252, 0.56)"
                      }}
                    >
                      {label}
                    </span>
                    <span style={{ marginTop: 10, fontSize: 26, fontWeight: 700 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
