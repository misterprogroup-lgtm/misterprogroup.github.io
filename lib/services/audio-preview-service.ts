export function createPreviewWaveBuffer(frequency = 392, durationSeconds = 0.8) {
  const sampleRate = 8000;
  const samples = Math.floor(sampleRate * durationSeconds);
  const buffer = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(buffer);

  function writeString(offset: number, value: string) {
    for (let index = 0; index < value.length; index += 1) {
      view.setUint8(offset + index, value.charCodeAt(index));
    }
  }

  writeString(0, "RIFF");
  view.setUint32(4, 36 + samples * 2, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, samples * 2, true);

  for (let index = 0; index < samples; index += 1) {
    const time = index / sampleRate;
    const attack = Math.min(1, index / (sampleRate * 0.05));
    const release = Math.max(0, 1 - index / samples);
    const amplitude = Math.sin(2 * Math.PI * frequency * time) * 12000 * attack * release;
    view.setInt16(44 + index * 2, Math.round(amplitude), true);
  }

  return Buffer.from(buffer);
}
