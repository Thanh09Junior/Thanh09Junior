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
                  backgroundColor: "#60A5FA",
                  marginRight: "10px",
                }}
              />
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: "#60A5FA",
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
            <svg viewBox="0 0 64 64" width="210" height="210" fill="none">
              <path
                d="M12 10L24 22H40L52 10L55 32L32 54L9 32L12 10Z"
                fill="#F1F5F9"
                stroke="#E2E8F0"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M12 10L20 26L9 32L12 10Z" fill="#CBD5E1" opacity="0.9" />
              <path
                d="M52 10L44 26L55 32L52 10Z"
                fill="#CBD5E1"
                opacity="0.9"
              />
              <path
                d="M24 22L32 42L40 22"
                stroke="#090E15"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.35"
              />
              <circle cx="24.5" cy="31.5" r="2.6" fill="#60A5FA" />
              <circle cx="39.5" cy="31.5" r="2.6" fill="#60A5FA" />
              <path d="M32 45L28.5 41.5H35.5L32 45Z" fill="#090E15" />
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
