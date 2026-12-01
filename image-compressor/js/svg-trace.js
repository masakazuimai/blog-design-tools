const ALPHA_THRESHOLD = 128

export function isLineArt({ data }) {
  const colorCounts = new Uint32Array(512)
  let visible = 0

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < ALPHA_THRESHOLD) continue
    const bin = ((data[i] >> 5) << 6) | ((data[i + 1] >> 5) << 3) | (data[i + 2] >> 5)
    colorCounts[bin]++
    visible++
  }

  let most = 0
  let second = 0
  for (const count of colorCounts) {
    if (count > most) {
      second = most
      most = count
    } else if (count > second) {
      second = count
    }
  }
  return visible > 0 && most + second >= visible * 0.95
}

export function traceLineArt({ data, width, height }) {
  const mask = new Uint8Array(width * height)
  let hasAlpha = false
  const luminance = new Uint8Array(mask.length)
  const histogram = new Uint32Array(256)
  let totalLight = 0
  for (let pixel = 0; pixel < mask.length; pixel++) {
    const i = pixel * 4
    if (data[i + 3] < 255) {
      hasAlpha = true
      break
    }
    const light = Math.round(0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2])
    luminance[pixel] = light
    histogram[light]++
    totalLight += light
  }

  let threshold = 0
  let darkCount = 0
  if (!hasAlpha) {
    let count = 0
    let light = 0
    let bestVariance = 0
    for (let level = 0; level < 255; level++) {
      count += histogram[level]
      light += level * histogram[level]
      const remaining = mask.length - count
      if (!count || !remaining) continue
      const difference = light / count - (totalLight - light) / remaining
      const variance = count * remaining * difference ** 2
      if (variance > bestVariance) {
        bestVariance = variance
        threshold = level
        darkCount = count
      }
    }
    if (!darkCount) return { path: '', fill: '#000000' }
  }

  const darkForeground = darkCount <= mask.length / 2
  let red = 0
  let green = 0
  let blue = 0
  let count = 0
  for (let pixel = 0; pixel < mask.length; pixel++) {
    const i = pixel * 4
    const foreground = hasAlpha ? data[i + 3] >= ALPHA_THRESHOLD : (luminance[pixel] <= threshold) === darkForeground
    mask[pixel] = Number(foreground)
    if (foreground) {
      red += data[i]
      green += data[i + 1]
      blue += data[i + 2]
      count++
    }
  }

  const fill = '#' + [red, green, blue].map((sum) => Math.round(sum / (count || 1)).toString(16).padStart(2, '0')).join('')
  return { path: traceBinaryToPath(mask, width, height), fill }
}

export function traceBinaryToPath(mask, width, height, { minArea = 4, tolerance = 0.65 } = {}) {
  const stride = width + 1
  const edges = new Uint8Array(stride * (height + 1))
  const steps = [1, stride, -1, -stride]
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pixel = y * width + x
      if (!mask[pixel]) continue
      const corner = y * stride + x
      if (y === 0 || !mask[pixel - width]) edges[corner] |= 1
      if (x === width - 1 || !mask[pixel + 1]) edges[corner + 1] |= 2
      if (y === height - 1 || !mask[pixel + width]) edges[corner + stride + 1] |= 4
      if (x === 0 || !mask[pixel - 1]) edges[corner + stride] |= 8
    }
  }

  const paths = []
  for (let start = 0; start < edges.length; start++) {
    while (edges[start]) {
      let direction = 31 - Math.clz32(edges[start] & -edges[start])
      let vertex = start
      const points = []
      let area = 0
      do {
        edges[vertex] &= ~(1 << direction)
        const x = vertex % stride
        const y = Math.floor(vertex / stride)
        const next = vertex + steps[direction]
        const right = (direction + 1) % 4
        let nextDirection = (direction + 3) % 4
        if (edges[next] & (1 << right)) {
          nextDirection = right
        } else if (edges[next] & (1 << direction)) {
          nextDirection = direction
        }
        area += direction === 1 ? x : direction === 3 ? -x : 0
        if (next === start || nextDirection !== direction) {
          points.push([next % stride, Math.floor(next / stride)])
        }
        vertex = next
        direction = nextDirection
      } while (vertex !== start)

      if (Math.abs(area) < minArea) continue
      const simplified = simplifyRing(points, tolerance)
      paths.push('M' + simplified.map((point) => point.join(' ')).join(' ') + 'Z')
    }
  }
  return paths.join('')
}

function simplifyRing(points, tolerance) {
  const first = points[0]
  let opposite = 1
  let farthest = 0
  for (let i = 1; i < points.length; i++) {
    const distance = (points[i][0] - first[0]) ** 2 + (points[i][1] - first[1]) ** 2
    if (distance > farthest) {
      farthest = distance
      opposite = i
    }
  }

  const closed = [...points, first]
  const keep = new Uint8Array(closed.length)
  keep[0] = keep[opposite] = 1
  const ranges = [[0, opposite], [opposite, points.length]]
  while (ranges.length) {
    const [start, end] = ranges.pop()
    const [x, y] = closed[start]
    const dx = closed[end][0] - x
    const dy = closed[end][1] - y
    const lengthSquared = dx * dx + dy * dy
    let split = -1
    let maxDistance = tolerance ** 2
    for (let i = start + 1; i < end; i++) {
      const px = closed[i][0] - x
      const py = closed[i][1] - y
      const projection = lengthSquared ? Math.max(0, Math.min(1, (px * dx + py * dy) / lengthSquared)) : 0
      const distance = (px - projection * dx) ** 2 + (py - projection * dy) ** 2
      if (distance > maxDistance) {
        maxDistance = distance
        split = i
      }
    }
    if (split >= 0) {
      keep[split] = 1
      ranges.push([start, split], [split, end])
    }
  }

  const simplified = points.filter((_, i) => keep[i])
  return simplified.length >= 3 ? simplified : points
}
