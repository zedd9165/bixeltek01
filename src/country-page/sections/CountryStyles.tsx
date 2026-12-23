/** Keyframes for the country template (same motion vocabulary as MetaCityStyles). */
export default function CountryStyles() {
  return (
    <style>{`
      @keyframes cp-float  { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
      @keyframes cp-flow   { from { background-position: 0 0 } to { background-position: 0 40px } }
      @keyframes cp-flow-x { from { background-position: 0 0 } to { background-position: 40px 0 } }
      .cp-float   { animation: cp-float 6s ease-in-out infinite }
      .cp-float-2 { animation: cp-float 7.5s ease-in-out -2s infinite }
      .cp-flow-y  { background-image: linear-gradient(to bottom, rgb(var(--bx-primary) / .85) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: cp-flow 1.6s linear infinite }
      .cp-flow-x  { background-image: linear-gradient(to right, rgb(var(--bx-primary) / .85) 0 8px, transparent 8px 20px); background-size: 40px 2px; background-repeat: repeat-x; animation: cp-flow-x 1.6s linear infinite }
      .cp-flow-y-green { background-image: linear-gradient(to bottom, rgba(21, 128, 61, 0.85) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: cp-flow 1.6s linear infinite }
      .cp-flow-x-green { background-image: linear-gradient(to right, rgba(21, 128, 61, 0.85) 0 8px, transparent 8px 20px); background-size: 40px 2px; background-repeat: repeat-x; animation: cp-flow-x 1.6s linear infinite }
      .cp-flow-y-red { background-image: linear-gradient(to bottom, rgba(185, 28, 28, 0.85) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: cp-flow 1.6s linear infinite }
      .cp-flow-x-red { background-image: linear-gradient(to right, rgba(185, 28, 28, 0.85) 0 8px, transparent 8px 20px); background-size: 40px 2px; background-repeat: repeat-x; animation: cp-flow-x 1.6s linear infinite }
      .cp-flow-y-gold { background-image: linear-gradient(to bottom, rgba(234, 179, 8, 0.9) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: cp-flow 1.6s linear infinite }
      .cp-flow-x-gold { background-image: linear-gradient(to right, rgba(234, 179, 8, 0.9) 0 8px, transparent 8px 20px); background-size: 40px 2px; background-repeat: repeat-x; animation: cp-flow-x 1.6s linear infinite }
      .cp-flow-y-blue { background-image: linear-gradient(to bottom, rgba(37, 99, 235, 0.85) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: cp-flow 1.6s linear infinite }
      .cp-flow-x-blue { background-image: linear-gradient(to right, rgba(37, 99, 235, 0.85) 0 8px, transparent 8px 20px); background-size: 40px 2px; background-repeat: repeat-x; animation: cp-flow-x 1.6s linear infinite }
      .cp-flow-y-cyan { background-image: linear-gradient(to bottom, rgba(6, 182, 212, 0.85) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: cp-flow 1.6s linear infinite }
      .cp-flow-x-cyan { background-image: linear-gradient(to right, rgba(6, 182, 212, 0.85) 0 8px, transparent 8px 20px); background-size: 40px 2px; background-repeat: repeat-x; animation: cp-flow-x 1.6s linear infinite }
      .cp-flow-y-orange { background-image: linear-gradient(to bottom, rgba(234, 88, 12, 0.85) 0 8px, transparent 8px 20px); background-size: 2px 40px; animation: cp-flow 1.6s linear infinite }
      .cp-flow-x-orange { background-image: linear-gradient(to right, rgba(234, 88, 12, 0.85) 0 8px, transparent 8px 20px); background-size: 40px 2px; background-repeat: repeat-x; animation: cp-flow-x 1.6s linear infinite }
      @media (prefers-reduced-motion: reduce) {
        .cp-float,.cp-float-2,.cp-flow-y,.cp-flow-x,.cp-flow-y-green,.cp-flow-x-green,.cp-flow-y-red,.cp-flow-x-red,.cp-flow-y-gold,.cp-flow-x-gold,.cp-flow-y-blue,.cp-flow-x-blue,.cp-flow-y-cyan,.cp-flow-x-cyan,.cp-flow-y-orange,.cp-flow-x-orange { animation: none !important }
      }
    `}</style>
  );
}
