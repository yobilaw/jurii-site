export const nodeBgConfig = {
  colors: {
    node: "#E5E7EB", // light neutral (tailwind gray-200)
    line: "#9CA3AF", // gray-400
  },
  highlight: {
    color: "#33eda7",
    opacity: 0.1,
    maxActive: 1,
    intervalMin: 3000,
    intervalMax: 6000,
    durationMin: 300,
    durationMax: 800,
  },
  opacity: {
    node: 0.5,
    line: 0.17,
  },
  motion: {
    fps: 30,
    nodeCount: 65,
    maxDistance: 18,
    velocity: 0.05,
  },
  bounds: {
    x: 60,
    y: 35,
  },
  breakpoints: {
    mobile: 768,
  },
}
