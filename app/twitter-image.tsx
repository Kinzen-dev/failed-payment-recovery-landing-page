import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "RecoverPay — Stop Losing Revenue to Failed Payments";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0a0a0a",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background gradient orbs */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-80px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(5,150,105,0.25) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            left: "-60px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(20,184,166,0.2) 0%, transparent 70%)",
          }}
        />

        {/* Subtle grid pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: "0",
            opacity: 0.06,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "60px 80px",
            position: "relative",
            gap: "24px",
          }}
        >
          {/* Logo / Brand */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #059669, #14b8a6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              R
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                color: "rgba(255,255,255,0.9)",
                letterSpacing: "-0.02em",
              }}
            >
              RecoverPay
            </span>
          </div>

          {/* Headline */}
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "white",
              maxWidth: "900px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span>Stop Losing Revenue</span>
            <span
              style={{
                background: "linear-gradient(135deg, #059669, #14b8a6)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              to Failed Payments
            </span>
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontSize: "22px",
              color: "rgba(255,255,255,0.55)",
              maxWidth: "700px",
              lineHeight: 1.5,
            }}
          >
            Recover 60%+ of failed SaaS payments automatically with smart retry
            logic tailored to each failure reason.
          </div>

          {/* Bottom accent bar */}
          <div
            style={{
              width: "120px",
              height: "4px",
              borderRadius: "2px",
              background: "linear-gradient(90deg, #059669, #14b8a6)",
              marginTop: "8px",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
