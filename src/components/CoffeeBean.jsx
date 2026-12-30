// Centred on 0,0 so it can be placed with a transform.
export function CoffeeBean() {
  return (
    <g className="bean">
      <ellipse rx="10" ry="14" />
      <path d="M-1-13c7 8-6 17 2 26" />
    </g>
  )
}
