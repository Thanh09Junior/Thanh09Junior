/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import { ImageResponse } from "next/og";

export const alt =
  "Asto — V.T.Thanh Assistant | Personal AI Engineering Supervisor";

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
          backgroundColor: "#090E15",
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
            border: "1px solid #1D2838",
            borderRadius: "20px",
            padding: "52px 60px",
            backgroundColor: "#090E15",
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
                  border: "1px solid #1D2838",
                  backgroundColor: "#111823",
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
                Asto — V.T.Thanh Assistant
              </div>
              <div
                style={{
                  fontSize: "25px",
                  fontWeight: 400,
                  lineHeight: 1.45,
                  color: "#9FB0C4",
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
                borderTop: "1px solid #1D2838",
                fontSize: "18px",
                color: "#9FB0C4",
                letterSpacing: "0.01em",
              }}
            >
              0 HTTP cookies · Strict CSP · Next.js on Vercel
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
              border: "1px solid #1D2838",
              backgroundColor: "#111823",
            }}
          >
            <svg viewBox="0 0 64 64" width="210" height="210" fill="none">
              <path
                d="M25 21L36 9L38 18Z"
                fill="#CBD5E1"
                stroke="#E2E8F0"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <path
                d="M7 34L23 23L32 18L47 7L46 23C53 29 56 38 52 50L39 57C39 48 35 43 27 42L18 40L7 34Z"
                fill="#F1F5F9"
                stroke="#E2E8F0"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path d="M36 19L44.5 11.5L43.5 22Z" fill="#CBD5E1" />
              <path
                d="M31 35C40 34 47 39 51.5 49.5L39 57C39 48 35 43 27 42Z"
                fill="#CBD5E1"
                opacity="0.92"
              />
              <path
                d="M28 36C36 35 43 39 47.5 47.5"
                stroke="#090E15"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.35"
              />
              <path d="M7 34L12.5 31L12.5 36.6Z" fill="#090E15" />
              <path
                d="M21.5 29.6L26.2 27.2L28.8 29.8L24.2 31.8Z"
                fill="#60A5FA"
              />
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
