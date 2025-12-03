import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import { useAppContext } from "../context/AppContext";

const OutputScreen = () => {
  const navigate = useNavigate();
  const { outputImageUrl, resetState } = useAppContext();
  const canvasRef = useRef(null);
  const [qrCodeGenerated, setQrCodeGenerated] = useState(false);

  useEffect(() => {
    if (!outputImageUrl) {
      navigate("/");
      return;
    }

    generateQRCode();
  }, [outputImageUrl, navigate]);

  const generateQRCode = async () => {
    if (canvasRef.current && outputImageUrl) {
      try {
        await QRCode.toCanvas(canvasRef.current, outputImageUrl, {
          width: 200,
          margin: 1,
          scale: 10,
          color: {
            dark: "#000000",
            light: "#ffffff",
          },
        });
        setQrCodeGenerated(true);
      } catch (error) {
        console.error("Error generating QR code:", error);
      }
    }
  };

  const handleStartOver = () => {
    resetState();
    navigate("/");
  };

  return (
    <div
      className="screen-container"
      style={{
        backgroundImage: "url(/images/common_bg.png)",
        backgroundColor: "#0f172a",
      }}
    >
      <div className="screen-content">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "40px",
            width: "100%",
            height: "100%",
            paddingTop: "40px",
          }}
        >
          {/* Output Image */}
          <div
            style={{
              width: "668px",
              height: "857px",
              border: "14px solid #FF6900",
              overflow: "hidden",
              backgroundColor: "#FFFFFF",
              flexShrink: 0,
            }}
          >
            <img
              src={outputImageUrl}
              alt="Transformed"
              style={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
              }}
            />
          </div>

          {/* QR Code and Controls Row */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: "40px",
              width: "100%",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                backgroundColor: "white",
                padding: "4px",
                // borderRadius: "15px",
                flexShrink: 0,
              }}
            >
              <canvas
                ref={canvasRef}
                style={{ display: "block", width: "180px", height: "180px" }}
              ></canvas>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "20px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-family)",
                  fontSize: "44px",
                  fontWeight: "500",
                  color: "white",
                  textAlign: "left",

                  margin: 0,
                  maxWidth: "400px",
                  lineHeight: "1.2",
                }}
              >
                Scan the QR CODE to download image
              </p>

              <button
                onClick={handleStartOver}
                style={{
                  padding: "15px 60px",
                  fontSize: "42px",
                  fontWeight: "600",
                  backgroundColor: "#FFFFFF",
                  color: "black",
                  border: "none",
                  borderRadius: "100px",
                  cursor: "pointer",
                  fontFamily: "var(--font-family)",
                  textTransform: "uppercase",
                  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
              >
                RESTART
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutputScreen;
