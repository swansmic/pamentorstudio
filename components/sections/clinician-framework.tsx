const CENTER_LABEL = "The Developing Clinician";

const AREAS: { label: string; lines: string[] }[] = [
  { label: "Knowledge", lines: ["Knowledge"] },
  { label: "Learning", lines: ["Learning"] },
  { label: "Clinical Reasoning", lines: ["Clinical", "Reasoning"] },
  { label: "Application", lines: ["Application"] },
  { label: "Professionalism", lines: ["Professionalism"] },
  { label: "Reflection", lines: ["Reflection"] },
];

const CX = 320;
const CY = 260;
const ORBIT = 185;
const NODE_R = 64;
const CENTER_R = 96;

const nodes = AREAS.map((area, i) => {
  const angle = ((-90 + i * 60) * Math.PI) / 180;
  return {
    ...area,
    x: Math.round(CX + ORBIT * Math.cos(angle)),
    y: Math.round(CY + ORBIT * Math.sin(angle)),
  };
});

const hexPoints = nodes.map((n) => `${n.x},${n.y}`).join(" ");

/**
 * "The Developing Clinician" framework: a central node surrounded by six
 * interconnected areas. The SVG is decorative (aria-hidden); the list below
 * carries the same content for screen readers and is the visible layout on
 * small screens.
 */
export function ClinicianFramework() {
  return (
    <figure className="w-full">
      <svg
        viewBox="0 0 640 520"
        className="hidden md:block w-full max-w-2xl mx-auto h-auto"
        aria-hidden
        focusable="false"
      >
        <circle cx={CX} cy={CY} r={255} className="fill-mist" />
        <polygon
          points={hexPoints}
          className="fill-none stroke-powder"
          strokeWidth={2}
        />
        {nodes.map((n) => (
          <line
            key={`spoke-${n.label}`}
            x1={CX}
            y1={CY}
            x2={n.x}
            y2={n.y}
            className="stroke-studio-blue"
            strokeWidth={1.5}
          />
        ))}

        <circle cx={CX} cy={CY} r={CENTER_R} className="fill-primary" />
        <text
          x={CX}
          textAnchor="middle"
          className="fill-primary-foreground font-heading"
          fontSize={21}
          fontWeight={600}
        >
          <tspan x={CX} y={CY - 4}>
            The Developing
          </tspan>
          <tspan x={CX} y={CY + 22}>
            Clinician
          </tspan>
        </text>

        {nodes.map((n) => {
          const lineHeight = 17;
          const startY = n.y + 5 - ((n.lines.length - 1) * lineHeight) / 2;
          return (
            <g key={n.label}>
              <circle
                cx={n.x}
                cy={n.y}
                r={NODE_R}
                className="fill-white stroke-powder"
                strokeWidth={2}
              />
              <text
                textAnchor="middle"
                className="fill-navy font-sans"
                fontSize={13}
                fontWeight={600}
              >
                {n.lines.map((line, i) => (
                  <tspan key={line} x={n.x} y={startY + i * lineHeight}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="md:sr-only bg-mist rounded p-4">
        <p className="font-heading text-xl font-semibold text-primary-foreground bg-primary rounded px-6 py-5 text-center mb-4">
          {CENTER_LABEL}
        </p>
        <p className="sr-only">is supported by six interconnected areas:</p>
        <ul role="list" className="grid grid-cols-2 gap-3">
          {AREAS.map((area) => (
            <li
              key={area.label}
              className="border border-powder rounded bg-white px-4 py-3 text-center text-sm font-semibold text-navy"
            >
              {area.label}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
