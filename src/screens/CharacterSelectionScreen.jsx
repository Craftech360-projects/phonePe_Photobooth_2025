import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const CharacterSelectionScreen = () => {
  const navigate = useNavigate();
  const { gender, setSelectedCharacter, setCharacterImageUrl } =
    useAppContext();
  const [characters, setCharacters] = useState([]);

  // Hardcoded URLs as requested
  const BASE_URL =
    "https://ozkbnimjuhaweigscdby.supabase.co/storage/v1/object/public/phonepe_character_images";

  useEffect(() => {
    if (!gender) {
      navigate("/gender-selection");
      return;
    }

    loadCharacters();
  }, [gender, navigate]);

  const loadCharacters = () => {
    const chars = [];
    const genderPath = gender.toLowerCase();

    for (let i = 1; i <= 5; i++) {
      const num = i.toString().padStart(2, "0");
      const filename = `${genderPath}_${num}.png`;

      // Local path for UI display
      const localPath = `/images/${filename}`;

      // Remote URL for processing
      const remoteUrl = `${BASE_URL}/${genderPath}/${filename}`;

      chars.push({
        id: i,
        displayUrl: localPath,
        remoteUrl: remoteUrl,
        name: `Character ${i}`,
      });
    }

    setCharacters(chars);
  };

  const handleCharacterSelect = (character) => {
    setSelectedCharacter(character);
    // Save the remote Supabase URL for processing
    setCharacterImageUrl(character.remoteUrl);
    navigate("/face-capture");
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
        <h2
          style={{
            fontFamily: "var(--font-family)",
            fontSize: "80px",
            fontWeight: "700",
            color: "white",
            marginBottom: "40px",
            textTransform: "uppercase",
          }}
        >
          SELECT YOUR STYLE
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            justifyItems: "center",
            gap: "30px",
            maxWidth: "1100px", // Enough for 2 * 480 + gap
            margin: "0 auto",
          }}
        >
          {characters.map((character, index) => (
            <div
              key={character.id}
              onClick={() => handleCharacterSelect(character)}
              style={{
                cursor: "pointer",
                transition: "transform 0.2s ease",

                // If it's the last item and we have an odd number (5), span 2 columns to center it
                gridColumn:
                  index === characters.length - 1 && characters.length % 2 !== 0
                    ? "1 / -1"
                    : "auto",
                width: "480px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)"; // Reduced scale slightly for large images
                e.currentTarget.style.borderColor = "var(--color-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              <img
                src={character.displayUrl}
                alt={character.name}
                style={{
                  width: "480px",
                  height: "300px",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CharacterSelectionScreen;
