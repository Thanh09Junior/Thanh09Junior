import { ImageResponse } from "next/og";

export const alt =
  "Lumi — V.T.Thanh Assistant | Personal AI Engineering Supervisor";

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
          backgroundColor: "#0B0F14",
          color: "#F1F5F9",
          padding: "44px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1px solid #1E2836",
            borderRadius: "20px",
            padding: "52px 60px",
            backgroundColor: "#0B0F14",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              width: "670px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  border: "1px solid #1E2836",
                  backgroundColor: "#111822",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    backgroundColor: "#E5A952",
                    marginRight: "10px",
                  }}
                />
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    color: "#E5A952",
                  }}
                >
                  VTTA-01
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontSize: "52px",
                  fontWeight: 700,
                  lineHeight: 1.12,
                  letterSpacing: "-0.02em",
                  color: "#F1F5F9",
                  marginBottom: "20px",
                }}
              >
                Lumi — V.T.Thanh Assistant
              </div>
              <div
                style={{
                  fontSize: "25px",
                  fontWeight: 400,
                  lineHeight: 1.45,
                  color: "#9AA8B8",
                }}
              >
                Personal AI engineering supervisor for Van Trung Thanh
                (JuniorThanhBQ).
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                paddingTop: "22px",
                borderTop: "1px solid #1E2836",
                fontSize: "18px",
                color: "#9AA8B8",
                letterSpacing: "0.01em",
              }}
            >
              0 non-essential cookies · Strict CSP · Next.js on Vercel
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "280px",
              height: "280px",
              borderRadius: "20px",
              border: "1px solid #1E2836",
              backgroundColor: "#0F151E",
            }}
          >
            <svg viewBox="0 0 120 120" width="220" height="220">
              <g strokeLinejoin="round" strokeLinecap="round">
                <polygon
                  points="22,14 35,42 24,52"
                  fill="#F1F5F9"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="22,14 44,30 35,42"
                  fill="#9AA8B8"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="98,14 85,42 96,52"
                  fill="#CBD5E1"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="98,14 76,30 85,42"
                  fill="#9AA8B8"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="60,26 60,56 40,54 44,30"
                  fill="#F1F5F9"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="60,26 76,30 80,54 60,56"
                  fill="#CBD5E1"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="44,30 40,54 36,70 16,66 24,52 35,42"
                  fill="#F1F5F9"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="76,30 85,42 96,52 104,66 84,70 80,54"
                  fill="#CBD5E1"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="40,54 60,56 50,84 36,70"
                  fill="#CBD5E1"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="80,54 84,70 70,84 60,56"
                  fill="#CBD5E1"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="16,66 36,70 50,84 60,106 32,86"
                  fill="#F1F5F9"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="104,66 88,86 60,106 70,84 84,70"
                  fill="#CBD5E1"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="60,56 70,84 60,88 50,84"
                  fill="#F1F5F9"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="50,84 60,88 70,84 60,106"
                  fill="#9AA8B8"
                  stroke="#263241"
                  strokeWidth="0.9"
                />
                <polygon
                  points="22,14 44,30 60,26 76,30 98,14 96,52 104,66 88,86 60,106 32,86 16,66 24,52"
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="1"
                />
                <polygon points="39,61 48,61 52,66 43,66" fill="#0B0F14" />
                <polygon points="81,61 72,61 68,66 77,66" fill="#0B0F14" />
                <circle cx="45.5" cy="63.5" r="1.6" fill="#E5A952" />
                <circle cx="74.5" cy="63.5" r="1.6" fill="#E5A952" />
                <polygon points="53,85 60,83 67,85 60,94" fill="#0B0F14" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
