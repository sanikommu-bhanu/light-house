import { useState, useRef } from 'react';
import './Section1.css';

const Section1 = () => {
  const sectionRef = useRef(null);
  const [sectionBeamStyle, setSectionBeamStyle] = useState({ width: 0, angle: 0 });
  const beamOrigin = { x: 670, y: -100 };

  const handleMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const dx = mouseX - beamOrigin.x;
    const dy = mouseY - beamOrigin.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    setSectionBeamStyle({ width: distance, angle });

    // Reveal individual letters that fall inside the beam cone
    const letters = sectionRef.current.querySelectorAll('.beam-letter');
    letters.forEach((letter) => {
      const letterRect = letter.getBoundingClientRect();
      const sectionRect = sectionRef.current.getBoundingClientRect();

      const center = {
        x: letterRect.left + letterRect.width / 2 - sectionRect.left,
        y: letterRect.top + letterRect.height / 2 - sectionRect.top,
      };

      const dxL = center.x - beamOrigin.x;
      const dyL = center.y - beamOrigin.y;
      const distToLetter = Math.sqrt(dxL * dxL + dyL * dyL);
      const angleToLetter = Math.atan2(dyL, dxL) * (180 / Math.PI);
      const angleDiff = Math.abs(angle - angleToLetter);

      const isHit = angleDiff < 5 && distToLetter < distance;
      letter.style.opacity = isHit ? 1 : 0;
    });
  };

  return (
    <div id="section1" className="section1" onMouseMove={handleMouseMove} ref={sectionRef}>
      {/* FIX: public folder assets must use absolute /path, not ./path */}
      <img src="/images/section1.png" alt="Deep ocean lighthouse" className="section1-img" />

      <div
        className="section1-beam"
        style={{
          width: `${sectionBeamStyle.width}px`,
          transform: `translate(${beamOrigin.x}px, ${beamOrigin.y}px) rotate(${sectionBeamStyle.angle}deg)`,
        }}
      />

      <h1 className="section1-heading" aria-label="Exploring Deeper Waters">
        {'Exploring Deeper Waters'.split('').map((char, i) => (
          <span key={i} className="beam-letter">
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
    </div>
  );
};

export default Section1;
