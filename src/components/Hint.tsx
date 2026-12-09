export function Hint() {
  return (
    <p className="text-center text-xs text-muted">
      <span className="pointer-coarse:hidden">Arrow keys or WASD to move. Space to pause.</span>
      <span className="hidden pointer-coarse:inline">Swipe the board or use the controls.</span>
    </p>
  );
}
