import type { SVGProps } from 'react';

type SceneSVGProps = SVGProps<SVGSVGElement>;

export function SceneA(props: SceneSVGProps) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="400" height="500" fill="#D9E0D1" />
      <circle cx="318" cy="92" r="38" fill="#F4E3B0" opacity=".85" />
      <path d="M0 405Q120 360 220 395T400 380V500H0Z" fill="#C4D0B9" />
      <rect y="432" width="400" height="68" fill="#B4C2A8" />
      <path d="M92 432V232a108 108 0 0 1 216 0V432" fill="none" stroke="#4F6149" strokeWidth="5" />
      <g fill="#EBD9D0">
        <circle cx="92" cy="232" r="11" />
        <circle cx="106" cy="176" r="10" />
        <circle cx="146" cy="136" r="11" />
        <circle cx="200" cy="124" r="12" />
        <circle cx="254" cy="136" r="11" />
        <circle cx="294" cy="176" r="10" />
        <circle cx="308" cy="232" r="11" />
        <circle cx="92" cy="310" r="9" />
        <circle cx="308" cy="310" r="9" />
      </g>
      <g fill="#7F9475">
        <circle cx="124" cy="152" r="7" />
        <circle cx="174" cy="126" r="6" />
        <circle cx="228" cy="126" r="6" />
        <circle cx="278" cy="152" r="7" />
        <circle cx="98" cy="204" r="6" />
        <circle cx="302" cy="204" r="6" />
      </g>
      <g fill="#2E3A2F">
        <circle cx="168" cy="262" r="17" />
        <rect x="148" y="282" width="40" height="152" rx="10" />
        <circle cx="234" cy="268" r="15" />
      </g>
      <path d="M216 284Q234 278 252 284L284 442H184Z" fill="#FAF6F0" />
      <path d="M234 254q42 22 30 122" fill="none" stroke="#FAF6F0" strokeWidth="3" />
    </svg>
  );
}

export function SceneB(props: SceneSVGProps) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="400" height="500" fill="#EBD9D0" />
      <path d="M40 470Q110 330 210 410" fill="none" stroke="#7F9475" strokeWidth="3" />
      <g fill="#7F9475">
        <ellipse cx="90" cy="400" rx="16" ry="7" transform="rotate(-50 90 400)" />
        <ellipse cx="130" cy="372" rx="16" ry="7" transform="rotate(-30 130 372)" />
        <ellipse cx="170" cy="384" rx="16" ry="7" transform="rotate(20 170 384)" />
      </g>
      <circle cx="166" cy="250" r="52" fill="none" stroke="#4F6149" strokeWidth="9" />
      <circle cx="234" cy="250" r="52" fill="none" stroke="#4F6149" strokeWidth="9" />
      <path d="M166 190l10-13 10 13-10 11z" fill="#FAF6F0" />
      <circle cx="330" cy="110" r="5" fill="#FAF6F0" />
      <circle cx="70" cy="130" r="4" fill="#FAF6F0" />
    </svg>
  );
}

export function SceneC(props: SceneSVGProps) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="400" height="500" fill="#E7DDCF" />
      <path d="M0 80Q100 150 200 80T400 80" fill="none" stroke="#5A4D3C" strokeWidth="2" />
      <g fill="#F4E3B0">
        <circle cx="50" cy="112" r="9" />
        <circle cx="110" cy="124" r="9" />
        <circle cx="170" cy="106" r="9" />
        <circle cx="230" cy="106" r="9" />
        <circle cx="290" cy="124" r="9" />
        <circle cx="350" cy="112" r="9" />
      </g>
      <g fill="#F4E3B0" opacity=".35">
        <circle cx="110" cy="124" r="22" />
        <circle cx="290" cy="124" r="22" />
        <circle cx="200" cy="100" r="22" />
      </g>
      <rect y="440" width="400" height="60" fill="#D3C6B2" />
      <g fill="#3A3226">
        <circle cx="176" cy="266" r="16" />
        <rect x="156" y="284" width="40" height="150" rx="10" transform="rotate(-4 176 360)" />
        <circle cx="226" cy="272" r="14" />
      </g>
      <path d="M208 288Q226 282 244 288L292 446H186Z" fill="#FAF6F0" />
    </svg>
  );
}

export function SceneD(props: SceneSVGProps) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="400" height="500" fill="#E3EAD9" />
      <circle cx="300" cy="150" r="42" fill="#F4E3B0" opacity=".9" />
      <path d="M0 330Q100 270 200 320T400 300V500H0Z" fill="#C4D0B9" />
      <path d="M0 390Q140 340 260 385T400 370V500H0Z" fill="#A9BB9C" />
      <path d="M0 450Q160 410 400 440V500H0Z" fill="#8DA380" />
      <path d="M120 330L200 262L280 330Z" fill="#FAF6F0" />
      <rect x="132" y="330" width="136" height="50" fill="#EFE8DC" />
      <path d="M186 380v-30a14 14 0 0 1 28 0v30z" fill="#4F6149" />
      <g fill="#6F8665">
        <circle cx="70" cy="340" r="22" />
        <circle cx="335" cy="350" r="26" />
      </g>
      <g fill="#4F6149">
        <rect x="68" y="360" width="4" height="26" />
        <rect x="333" y="372" width="4" height="26" />
      </g>
    </svg>
  );
}

export function SceneE(props: SceneSVGProps) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="400" height="500" fill="#F3E6D8" />
      <g stroke="#7F9475" strokeWidth="4" fill="none">
        <path d="M200 430V300" />
        <path d="M200 430Q160 360 150 290" />
        <path d="M200 430Q240 360 252 290" />
        <path d="M200 430Q130 380 112 320" />
        <path d="M200 430Q270 380 290 320" />
      </g>
      <rect x="178" y="392" width="44" height="14" rx="4" fill="#FAF6F0" />
      <g>
        <circle cx="200" cy="268" r="30" fill="#FAF6F0" />
        <circle cx="150" cy="280" r="26" fill="#E0B9AA" />
        <circle cx="252" cy="280" r="26" fill="#C98B7A" />
        <circle cx="112" cy="312" r="22" fill="#D9E0D1" />
        <circle cx="290" cy="312" r="22" fill="#EBD9D0" />
        <circle cx="200" cy="268" r="9" fill="#F4E3B0" />
        <circle cx="150" cy="280" r="7" fill="#FAF6F0" />
        <circle cx="252" cy="280" r="7" fill="#F3E6D8" />
      </g>
      <g fill="#7F9475">
        <ellipse cx="170" cy="330" rx="18" ry="7" transform="rotate(-30 170 330)" />
        <ellipse cx="232" cy="332" rx="18" ry="7" transform="rotate(30 232 332)" />
      </g>
    </svg>
  );
}

export function SceneF(props: SceneSVGProps) {
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="800" height="450" fill="#1F2A21" />
      <circle cx="400" cy="210" r="280" fill="#F4E3B0" opacity=".07" />
      <circle cx="400" cy="210" r="190" fill="#F4E3B0" opacity=".1" />
      <circle cx="400" cy="210" r="110" fill="#F4E3B0" opacity=".16" />
      <path d="M0 330Q200 300 400 325T800 310V450H0Z" fill="#161E18" />
      <g fill="#0D130E">
        <circle cx="372" cy="196" r="15" />
        <rect x="354" y="214" width="36" height="130" rx="9" />
        <circle cx="430" cy="200" r="13" />
        <path d="M414 216Q430 211 446 216L476 346H384Z" />
      </g>
    </svg>
  );
}

export const sceneMap = {
  sA: SceneA,
  sB: SceneB,
  sC: SceneC,
  sD: SceneD,
  sE: SceneE,
  sF: SceneF,
} as const;
