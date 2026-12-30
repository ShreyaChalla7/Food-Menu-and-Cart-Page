import React from 'react';

export default function DishPlate({ id, name }) {
  const gradId = `steel-plate-${id}`;

  const renderFood = () => {
    switch (id) {
      case 1: // Idli Sambar
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#4E9A2F" />
            <line x1="38" y1="92" x2="162" y2="92" stroke="#64B543" strokeWidth="1.5" opacity="0.4" />
            <circle cx="128" cy="76" r="24" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="128" cy="76" r="19" fill="#D95D14" />
            <circle cx="122" cy="71" r="2.5" fill="#F29F3D" />
            <circle cx="132" cy="126" r="19" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="132" cy="126" r="15" fill="#F7F8F5" />
            <circle cx="76" cy="88" r="20" fill="#F7F7F4" stroke="#E5E5DF" strokeWidth="1.5" />
            <circle cx="74" cy="86" r="14" fill="#FFFFFF" opacity="0.9" />
            <circle cx="84" cy="126" r="20" fill="#F7F7F4" stroke="#E5E5DF" strokeWidth="1.5" />
            <circle cx="82" cy="124" r="14" fill="#FFFFFF" opacity="0.9" />
            <circle cx="104" cy="108" r="19" fill="#F7F7F4" stroke="#E5E5DF" strokeWidth="1.5" />
            <circle cx="102" cy="106" r="13" fill="#FFFFFF" opacity="0.9" />
          </g>
        );
      case 2: // Masala Dosa
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#4E9A2F" />
            <circle cx="92" cy="60" r="18" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="92" cy="60" r="14" fill="#D95D14" />
            <circle cx="128" cy="60" r="16" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="128" cy="60" r="12" fill="#F7F8F5" />
            <g transform="rotate(-18 100 112)">
              <rect x="26" y="88" width="148" height="44" rx="14" fill="#C97C23" stroke="#8E4E0D" strokeWidth="1.5" />
              <rect x="30" y="92" width="140" height="22" rx="10" fill="#E09B38" opacity="0.7" />
              <ellipse cx="32" cy="110" rx="8" ry="20" fill="#F2C86B" stroke="#8E4E0D" strokeWidth="1.2" />
              <ellipse cx="168" cy="110" rx="8" ry="20" fill="#9E5710" />
            </g>
          </g>
        );
      case 3: // Paneer Butter Masala
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#D4571B" />
            <circle cx="100" cy="100" r="56" fill="#E26A27" opacity="0.6" />
            <path d="M58 84 Q88 60 120 76" fill="none" stroke="#F6C99E" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
            <rect x="64" y="76" width="22" height="20" rx="4" fill="#FAF6EC" transform="rotate(-12 75 86)" />
            <rect x="108" y="68" width="20" height="20" rx="4" fill="#FAF6EC" transform="rotate(14 118 78)" />
            <rect x="86" y="98" width="22" height="20" rx="4" fill="#FAF6EC" transform="rotate(8 97 108)" />
            <rect x="118" y="106" width="20" height="20" rx="4" fill="#FAF6EC" transform="rotate(-18 128 116)" />
            <rect x="64" y="114" width="20" height="18" rx="4" fill="#FAF6EC" transform="rotate(20 74 123)" />
            <circle cx="98" cy="86" r="3" fill="#2D7A32" />
          </g>
        );
      case 4: // Chicken Biryani
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#E7C266" />
            <circle cx="100" cy="100" r="60" fill="#F2D785" />
            {[
              [62,72],[78,64],[102,58],[124,66],[138,82],[60,104],[140,108],
              [70,132],[96,138],[122,130],[88,82],[112,88],[90,116],[114,116]
            ].map(([x,y], idx) => (
              <ellipse key={idx} cx={x} cy={y} rx="5" ry="2" fill={idx % 2 === 0 ? '#FFFFFF' : '#D9822B'} transform={`rotate(${(idx * 37) % 180} ${x} ${y})`} />
            ))}
            <ellipse cx="78" cy="96" rx="18" ry="13" fill="#A34419" transform="rotate(-22 78 96)" />
            <ellipse cx="122" cy="88" rx="16" ry="12" fill="#8C3712" transform="rotate(18 122 88)" />
            <ellipse cx="104" cy="122" rx="17" ry="12" fill="#9E4016" transform="rotate(-8 104 122)" />
            <circle cx="98" cy="92" r="3.5" fill="#2A7B35" />
          </g>
        );
      case 5: // Veg Fried Rice
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#EAE6DF" />
            <circle cx="100" cy="100" r="60" fill="#F8F5EF" />
            {[
              [66,70],[86,60],[112,62],[132,76],[58,96],[140,98],
              [66,126],[90,138],[118,132],[134,118],[82,86],[116,86],
              [100,104],[80,116],[118,112]
            ].map(([x,y], idx) => (
              <ellipse key={idx} cx={x} cy={y} rx="5.2" ry="2.2" fill="#FFFFFF" stroke="#E0DCD4" strokeWidth="0.6" transform={`rotate(${(idx * 41) % 180} ${x} ${y})`} />
            ))}
            <rect x="74" y="78" width="7" height="7" rx="1.5" fill="#EA6A1A" />
            <rect x="116" y="74" width="7" height="7" rx="1.5" fill="#EA6A1A" />
            <rect x="92" y="120" width="7" height="7" rx="1.5" fill="#EA6A1A" />
            <circle cx="96" cy="76" r="4" fill="#3E9B42" />
            <circle cx="70" cy="108" r="4" fill="#3E9B42" />
            <circle cx="110" cy="100" r="4" fill="#3E9B42" />
          </g>
        );
      case 6: // Egg Curry (Sold out)
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#C4C9CE" />
            <circle cx="100" cy="100" r="56" fill="#B2B9BF" />
            <ellipse cx="82" cy="76" rx="16" ry="20" fill="#F4F5F7" transform="rotate(-16 82 76)" />
            <circle cx="82" cy="77" r="7.5" fill="#9AA2A9" />
            <ellipse cx="122" cy="96" rx="16" ry="20" fill="#F4F5F7" transform="rotate(20 122 96)" />
            <circle cx="122" cy="97" r="7.5" fill="#9AA2A9" />
            <ellipse cx="88" cy="124" rx="16" ry="20" fill="#F4F5F7" transform="rotate(-10 88 124)" />
            <circle cx="88" cy="125" r="7.5" fill="#9AA2A9" />
          </g>
        );
      case 7: // Gulab Jamun
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#C88A2C" />
            <circle cx="100" cy="100" r="58" fill="#D9A143" opacity="0.6" />
            <circle cx="82" cy="80" r="20" fill="#78350F" />
            <circle cx="76" cy="74" r="6" fill="#A15223" opacity="0.55" />
            <circle cx="120" cy="82" r="20" fill="#70300B" />
            <circle cx="114" cy="76" r="6" fill="#A15223" opacity="0.55" />
            <circle cx="84" cy="120" r="20" fill="#6D2E0A" />
            <circle cx="78" cy="114" r="6" fill="#A15223" opacity="0.55" />
            <circle cx="120" cy="118" r="19" fill="#7C3A12" />
            <circle cx="114" cy="112" r="5.5" fill="#A15223" opacity="0.55" />
          </g>
        );
      case 8: // Filter Coffee
        return (
          <g>
            <circle cx="100" cy="100" r="56" fill="#DCE3E8" stroke="#97A4AE" strokeWidth="4" />
            <circle cx="100" cy="100" r="46" fill="#8B5A32" />
            <circle cx="100" cy="100" r="42" fill="#A67449" opacity="0.6" />
            <circle cx="86" cy="86" r="4" fill="#EFE4D7" opacity="0.7" />
            <circle cx="96" cy="80" r="2.5" fill="#EFE4D7" opacity="0.7" />
            <circle cx="118" cy="96" r="3" fill="#EFE4D7" opacity="0.65" />
          </g>
        );
      case 9: // Mango Lassi
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#F29F18" />
            <circle cx="100" cy="100" r="58" fill="#FBBF24" />
            <path d="M68 96 Q100 62 128 96 Q106 130 78 118" fill="none" stroke="#FFFBEB" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
            <circle cx="100" cy="94" r="3" fill="#1E7A3C" />
            <circle cx="112" cy="102" r="2.5" fill="#D97706" />
          </g>
        );
      case 10: // Rava Upma
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#F5E6B8" />
            <circle cx="100" cy="100" r="54" fill="#FBF2D5" />
            <circle cx="82" cy="82" r="3.5" fill="#1F2937" />
            <circle cx="122" cy="90" r="3.2" fill="#1F2937" />
            <circle cx="96" cy="120" r="3.5" fill="#1F2937" />
            <ellipse cx="108" cy="76" rx="8" ry="4.5" fill="#D9A05B" transform="rotate(-25 108 76)" />
            <ellipse cx="80" cy="112" rx="7" ry="4" fill="#D9A05B" transform="rotate(20 80 112)" />
            <rect x="96" y="94" width="8" height="8" rx="2" fill="#EA580C" />
            <circle cx="118" cy="116" r="4.5" fill="#2E7D32" />
            <circle cx="74" cy="96" r="4" fill="#2E7D32" />
          </g>
        );
      case 11: // Medu Vada
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#4E9A2F" />
            <circle cx="82" cy="114" r="28" fill="#C97C23" stroke="#8C4E0D" strokeWidth="2" />
            <circle cx="82" cy="114" r="9" fill="#4E9A2F" />
            <circle cx="122" cy="86" r="27" fill="#B86B1A" stroke="#7A4209" strokeWidth="2" />
            <circle cx="122" cy="86" r="8.5" fill="#4E9A2F" />
            <circle cx="128" cy="130" r="18" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="128" cy="130" r="14" fill="#F7F8F5" />
          </g>
        );
      case 12: // Butter Garlic Naan
        return (
          <g>
            <ellipse cx="100" cy="100" rx="56" ry="44" fill="#E8C282" stroke="#B68239" strokeWidth="2" transform="rotate(-14 100 100)" />
            <ellipse cx="78" cy="88" rx="12" ry="8" fill="#9E5710" opacity="0.55" />
            <ellipse cx="118" cy="112" rx="14" ry="9" fill="#8C4A0B" opacity="0.5" />
            <ellipse cx="110" cy="82" rx="9" ry="6" fill="#9E5710" opacity="0.45" />
            <circle cx="88" cy="108" r="3" fill="#2E7D32" />
            <circle cx="104" cy="96" r="3.5" fill="#2E7D32" />
            <circle cx="122" cy="96" r="2.8" fill="#2E7D32" />
          </g>
        );
      case 13: // Mutton Rogan Josh
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#9E2A1B" />
            <circle cx="100" cy="100" r="56" fill="#B83321" opacity="0.7" />
            <ellipse cx="78" cy="90" rx="20" ry="15" fill="#6D1F14" transform="rotate(-18 78 90)" />
            <ellipse cx="122" cy="94" rx="18" ry="14" fill="#5D1910" transform="rotate(22 122 94)" />
            <ellipse cx="98" cy="122" rx="20" ry="14" fill="#6A1D12" />
            <circle cx="96" cy="78" r="3.5" fill="#FDE68A" opacity="0.85" />
            <circle cx="112" cy="114" r="3" fill="#2E7D32" />
          </g>
        );
      case 14: // Rasmalai
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#FDE68A" />
            <circle cx="100" cy="100" r="56" fill="#FEF3C7" />
            <ellipse cx="82" cy="88" rx="22" ry="18" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="1.5" />
            <ellipse cx="120" cy="114" rx="22" ry="18" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="1.5" />
            <circle cx="82" cy="88" r="3" fill="#16A34A" />
            <circle cx="76" cy="84" r="2" fill="#D97706" />
            <circle cx="120" cy="114" r="3" fill="#16A34A" />
            <circle cx="126" cy="110" r="2" fill="#D97706" />
          </g>
        );
      case 15: // Masala Chai
        return (
          <g>
            <circle cx="100" cy="100" r="54" fill="#B45309" stroke="#78350F" strokeWidth="4" />
            <circle cx="100" cy="100" r="44" fill="#C2824E" />
            <circle cx="100" cy="100" r="38" fill="#D69E6B" opacity="0.6" />
            <path d="M78 88 Q100 72 122 88" fill="none" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
            <circle cx="94" cy="96" r="2.5" fill="#78350F" opacity="0.5" />
            <circle cx="110" cy="106" r="2" fill="#78350F" opacity="0.5" />
          </g>
        );
      case 16: // Mysore Bonda
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#4E9A2F" />
            <circle cx="128" cy="126" r="19" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="128" cy="126" r="15" fill="#F7F8F5" />
            <circle cx="76" cy="84" r="19" fill="#D0872A" stroke="#9A5B10" strokeWidth="1.5" />
            <circle cx="114" cy="76" r="19" fill="#C47B20" stroke="#9A5B10" strokeWidth="1.5" />
            <circle cx="80" cy="120" r="19" fill="#C97F24" stroke="#9A5B10" strokeWidth="1.5" />
            <circle cx="102" cy="104" r="18" fill="#D99234" stroke="#9A5B10" strokeWidth="1.5" />
          </g>
        );
      case 17: // Puri Bhaji
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#F8F3E6" />
            <circle cx="128" cy="76" r="24" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="128" cy="76" r="19" fill="#D9822B" />
            <circle cx="122" cy="72" r="4" fill="#FDE68A" />
            <circle cx="134" cy="80" r="3" fill="#2E7D32" />
            <circle cx="78" cy="96" r="24" fill="#D99A44" stroke="#A6691F" strokeWidth="1.5" />
            <circle cx="96" cy="126" r="23" fill="#E2A954" stroke="#A6691F" strokeWidth="1.5" />
            <circle cx="68" cy="124" r="20" fill="#CFA04E" stroke="#A6691F" strokeWidth="1.5" />
          </g>
        );
      case 18: // Punjabi Samosa
        return (
          <g>
            <circle cx="100" cy="100" r="66" fill="#F3EFE6" />
            <circle cx="130" cy="124" r="18" fill="#D9E2E8" stroke="#8C99A3" strokeWidth="2" />
            <circle cx="130" cy="124" r="14" fill="#2E7D32" />
            <polygon points="56,118 96,62 118,118" fill="#C98A32" stroke="#8E5612" strokeWidth="2" />
            <polygon points="94,134 128,72 152,126" fill="#D6993F" stroke="#8E5612" strokeWidth="2" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label={name}>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6F8F9" />
          <stop offset="50%" stopColor="#BCC6CE" />
          <stop offset="100%" stopColor="#8E9BA6" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill={`url(#${gradId})`} stroke="#97A4AE" strokeWidth="2" />
      <circle cx="100" cy="100" r="78" fill="#E3E8EC" stroke="#B0BBC3" strokeWidth="1.5" />
      {renderFood()}
    </svg>
  );
}
