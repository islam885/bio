// Зерно поверх всего экрана + лёгкая виньетка-сканлайны.
export default function Grain() {
  return (
    <>
      <div
        aria-hidden
        className="grain-layer pointer-events-none fixed inset-[-20%] z-40 opacity-[0.07] mix-blend-screen animate-grain"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0, transparent 2px, rgba(255,255,255,0.25) 2px, rgba(255,255,255,0.25) 3px)",
        }}
      />
    </>
  );
}
