/**
 * Clean, subtle small blurry white lines arranged neatly across
 * the deep dark obsidian background for a sleek modern finish.
 */

const WHITE_LINES = [
  { top: '9%', left: '8%', width: '130px', rotate: '-18deg', variant: 'ambient-line' },
  { top: '14%', right: '11%', width: '160px', rotate: '16deg', variant: 'ambient-line--soft' },
  { top: '23%', left: '26%', width: '95px', rotate: '-12deg', variant: 'ambient-line--soft' },
  { top: '29%', right: '24%', width: '120px', rotate: '-20deg', variant: 'ambient-line' },
  { top: '41%', left: '4%', width: '145px', rotate: '14deg', variant: 'ambient-line--accent' },
  { top: '48%', right: '6%', width: '150px', rotate: '-14deg', variant: 'ambient-line--accent' },
  { top: '57%', left: '19%', width: '105px', rotate: '-16deg', variant: 'ambient-line--soft' },
  { top: '65%', right: '18%', width: '135px', rotate: '18deg', variant: 'ambient-line' },
  { top: '76%', left: '7%', width: '125px', rotate: '12deg', variant: 'ambient-line--soft' },
  { top: '83%', right: '10%', width: '165px', rotate: '-15deg', variant: 'ambient-line' },
  { top: '91%', left: '38%', width: '140px', rotate: '0deg', variant: 'ambient-line--soft' },
];

export function AmbientBackground() {
  return (
    <div className="ambient-lines" aria-hidden="true">
      {/* Subtle monochrome atmospheric depth glows */}
      <div
        className="ambient-glow"
        style={{
          top: '-160px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '680px',
          height: '360px',
          background: 'rgba(255, 255, 255, 0.05)',
        }}
      />
      <div
        className="ambient-glow"
        style={{
          top: '44%',
          left: '-140px',
          width: '440px',
          height: '340px',
          background: 'rgba(255, 255, 255, 0.025)',
        }}
      />
      <div
        className="ambient-glow"
        style={{
          bottom: '-120px',
          right: '-120px',
          width: '460px',
          height: '340px',
          background: 'rgba(255, 255, 255, 0.03)',
        }}
      />

      {/* Crisp small blurry white accent lines */}
      {WHITE_LINES.map((line, index) => (
        <div
          key={index}
          className={`ambient-line ${line.variant === 'ambient-line' ? '' : line.variant}`}
          style={{
            top: line.top,
            left: line.left,
            right: line.right,
            width: line.width,
            transform: `rotate(${line.rotate})`,
          }}
        />
      ))}
    </div>
  );
}
