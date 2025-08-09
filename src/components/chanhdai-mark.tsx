export function KSMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 512 256"
      {...props}
    >
      {/* K letter */}
      <path
        fill="currentColor"
        d="M64 256V0h64v96h64L64 256ZM192 160l96 96h64L224 160l128-96h-64L192 128V0h-64v256Z"
      />
      {/* S letter */}
      <path
        fill="currentColor"
        d="M320 256c-35.3 0-64-28.7-64-64s28.7-64 64-64c17.7 0 32 14.3 32 32s-14.3 32-32 32c-17.7 0-32 14.3-32 32s14.3 32 32 32c35.3 0 64-28.7 64-64s-28.7-64-64-64c-17.7 0-32-14.3-32-32s14.3-32 32-32c35.3 0 64 28.7 64 64s-28.7 64-64 64Z"
      />
    </svg>
  );
}

export function ChanhDaiMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 512 256"
      {...props}
    >
      <text
        x="128"
        y="160"
        fontSize="120"
        fontWeight="bold"
        fill="currentColor"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        K
      </text>
      <text
        x="384"
        y="160"
        fontSize="120"
        fontWeight="bold"
        fill="currentColor"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        S
      </text>
    </svg>
  );
}

export function getMarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 128"><path fill="${color}" d="M32 128V0h32v48h32L32 128ZM96 80l48 48h32L112 80l64-48h-32L96 64V0H64v128Z"/><path fill="${color}" d="M160 128c-17.7 0-32-14.3-32-32s14.3-32 32-32c8.8 0 16 7.2 16 16s-7.2 16-16 16c-8.8 0-16 7.2-16 16s7.2 16 16 16c17.7 0 32-14.3 32-32s-14.3-32-32-32c-8.8 0-16-7.2-16-16s7.2-16 16-16c17.7 0 32 14.3 32 32s-14.3 32-32 32Z"/></svg>`;
}
