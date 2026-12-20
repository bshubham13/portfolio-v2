import { ImageResponse } from "next/og";
export const dynamic = 'force-static';

export const alt =
  "Shubham Bhosale — Java Backend Engineer. Secure backend systems, from legacy Spring to modern Spring Boot.";

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "space-between",
          backgroundColor: "#050609",
          padding: "54px 64px 48px",
          color: "#ece7da",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(201,163,91,0.16) 0%, rgba(5,6,9,0) 48%), radial-gradient(900px 480px at 78% 26%, rgba(201,163,91,0.22), rgba(5,6,9,0) 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(201,163,91,0.5)",
                color: "#f0d69a",
                fontSize: 20,
                letterSpacing: 1,
              }}
            >
              SB
            </div>
            <div
              style={{
                fontSize: 13,
                letterSpacing: 5,
                color: "#8d887b",
                textTransform: "uppercase",
              }}
            >
              Portfolio — 2026
            </div>
          </div>
          <div
            style={{
              fontSize: 13,
              letterSpacing: 4,
              color: "#8d887b",
              textTransform: "uppercase",
            }}
          >
            Pune, India
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            marginTop: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 17,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#c9a35b",
              marginBottom: 22,
            }}
          >
            <div style={{ width: 32, height: 1, backgroundColor: "#c9a35b" }} />
            Java Backend Engineer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 104,
              fontWeight: 300,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            Shubham Bhosale
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#c3bcac",
              marginTop: 26,
              maxWidth: 920,
              lineHeight: 1.45,
            }}
          >
            I build secure backend systems — from legacy Spring applications to
            modern Spring Boot products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(201,163,91,0.26)",
            paddingTop: 22,
            position: "relative",
          }}
        >
          <div style={{ fontSize: 17, color: "#8d887b" }}>
            github.com/bshubham13
          </div>
          <div
            style={{
              fontSize: 13,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#c9a35b",
            }}
          >
            Spring Boot · MySQL · React · Security
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
