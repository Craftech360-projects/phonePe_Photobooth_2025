import React from 'react';
import { useNavigate } from 'react-router-dom';

const WelcomeScreen = () => {
    const navigate = useNavigate();

    const handleStart = () => {
        navigate('/gender-selection');
    };

    return (
        <div
            className="screen-container"
            style={{
                backgroundImage: 'url(/images/welcome_screen_bg.png)',
                backgroundColor: '#0f172a',
            }}
        >
            <div className="screen-content">
                <button
                    onClick={handleStart}
                    style={{
                        position: 'absolute',
                        top: '150px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        padding: '18px 120px',
                        fontSize: '75px',
                        fontWeight: '600',
                        backgroundColor: 'white',
                        color: 'black',
                        border: 'none',
                        borderRadius: '100px',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-family)',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
                        transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'translateX(-50%) scale(1.05)';
                        e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'translateX(-50%) scale(1)';
                        e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
                    }}
                >
                    START
                </button>
            </div>
        </div>
    );
};

export default WelcomeScreen;
