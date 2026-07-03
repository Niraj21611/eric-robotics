/**
 * Format system uptime (in seconds) to a human-readable HH:MM:SS format.
 */
export function formatUptime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return [
    h.toString().padStart(2, '0'),
    m.toString().padStart(2, '0'),
    s.toString().padStart(2, '0'),
  ].join(':');
}

/**
 * Format voltage levels for battery readouts.
 */
export function formatVoltage(voltage: number): string {
  return `${voltage.toFixed(1)} V`;
}

/**
 * Format current levels in Amperes.
 */
export function formatCurrent(current: number): string {
  return `${current.toFixed(2)} A`;
}

/**
 * Format temperature readouts in Celsius.
 */
export function formatTemperature(celsius: number): string {
  return `${celsius.toFixed(1)} °C`;
}

/**
 * Format velocity components.
 */
export function formatVelocity(linear: number, angular: number): string {
  return `v: ${linear.toFixed(2)} m/s | ω: ${angular.toFixed(2)} rad/s`;
}

/**
 * Format latencies/ping response times.
 */
export function formatPing(ms: number): string {
  return `${Math.round(ms)} ms`;
}

/**
 * Format joint angles, formatting to degrees with visual marker.
 */
export function formatAngle(angleDegrees: number): string {
  return `${angleDegrees.toFixed(1)}°`;
}
