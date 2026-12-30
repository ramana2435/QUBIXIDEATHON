export const EntrepreneurAmbientBg = () => {
  // Clean minimal background - no animations to interfere with content
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-cosmic-dark via-cosmic-dark to-cosmic-dark/95" />
    </div>
  );
};
