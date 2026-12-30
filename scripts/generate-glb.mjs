import fs from "node:fs";
import path from "node:path";

/**
 * Generates clean, valid, lightweight glTF 2.0 binary (.glb) meshes
 * in public/models/ with zero external network dependencies.
 */
function createBoxGlb(width, height, depth) {
  const hw = width / 2;
  const hh = height / 2;
  const hd = depth / 2;

  // 24 vertices (4 per face for crisp flat normals)
  const positions = new Float32Array([
    // +Z
    -hw, -hh,  hd,   hw, -hh,  hd,   hw,  hh,  hd,  -hw,  hh,  hd,
    // -Z
     hw, -hh, -hd,  -hw, -hh, -hd,  -hw,  hh, -hd,   hw,  hh, -hd,
    // +Y
    -hw,  hh,  hd,   hw,  hh,  hd,   hw,  hh, -hd,  -hw,  hh, -hd,
    // -Y
    -hw, -hh, -hd,   hw, -hh, -hd,   hw, -hh,  hd,  -hw, -hh,  hd,
    // +X
     hw, -hh,  hd,   hw, -hh, -hd,   hw,  hh, -hd,   hw,  hh,  hd,
    // -X
    -hw, -hh, -hd,  -hw, -hh,  hd,  -hw,  hh,  hd,  -hw,  hh, -hd,
  ]);

  const normals = new Float32Array([
    0, 0, 1,  0, 0, 1,  0, 0, 1,  0, 0, 1,
    0, 0,-1,  0, 0,-1,  0, 0,-1,  0, 0,-1,
    0, 1, 0,  0, 1, 0,  0, 1, 0,  0, 1, 0,
    0,-1, 0,  0,-1, 0,  0,-1, 0,  0,-1, 0,
    1, 0, 0,  1, 0, 0,  1, 0, 0,  1, 0, 0,
   -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0,
  ]);

  const indices = new Uint16Array([
    0, 1, 2, 0, 2, 3,
    4, 5, 6, 4, 6, 7,
    8, 9,10, 8,10,11,
   12,13,14,12,14,15,
   16,17,18,16,18,19,
   20,21,22,20,22,23,
  ]);

  return packGlb(positions, normals, indices, [-hw, -hh, -hd], [hw, hh, hd], "WebTeamSlab");
}

function createTorusGlb(majorRadius, minorRadius, radialSegments = 48, tubularSegments = 16) {
  const posArr = [];
  const normArr = [];
  const idxArr = [];

  for (let j = 0; j <= radialSegments; j++) {
    const u = (j / radialSegments) * Math.PI * 2;
    const cu = Math.cos(u);
    const su = Math.sin(u);

    for (let i = 0; i <= tubularSegments; i++) {
      const v = (i / tubularSegments) * Math.PI * 2;
      const cv = Math.cos(v);
      const sv = Math.sin(v);

      const x = (majorRadius + minorRadius * cv) * cu;
      const y = (majorRadius + minorRadius * cv) * su;
      const z = minorRadius * sv;
      posArr.push(x, y, z);

      const cx = majorRadius * cu;
      const cy = majorRadius * su;
      const nx = x - cx;
      const ny = y - cy;
      const nz = z;
      const len = Math.hypot(nx, ny, nz) || 1;
      normArr.push(nx / len, ny / len, nz / len);
    }
  }

  for (let j = 1; j <= radialSegments; j++) {
    for (let i = 1; i <= tubularSegments; i++) {
      const a = (tubularSegments + 1) * j + i - 1;
      const b = (tubularSegments + 1) * (j - 1) + i - 1;
      const c = (tubularSegments + 1) * (j - 1) + i;
      const d = (tubularSegments + 1) * j + i;
      idxArr.push(a, b, d, b, c, d);
    }
  }

  const positions = new Float32Array(posArr);
  const normals = new Float32Array(normArr);
  const indices = new Uint16Array(idxArr);
  const r = majorRadius + minorRadius;
  return packGlb(positions, normals, indices, [-r, -r, -minorRadius], [r, r, minorRadius], "WebTeamRing");
}

function packGlb(positions, normals, indices, minPos, maxPos, name) {
  const posBytes = Buffer.from(positions.buffer);
  const normBytes = Buffer.from(normals.buffer);
  const idxBytes = Buffer.from(indices.buffer);
  const idxPad = (4 - (idxBytes.length % 4)) % 4;
  const binRaw = Buffer.concat([posBytes, normBytes, idxBytes, Buffer.alloc(idxPad)]);

  const gltf = {
    asset: { version: "2.0", generator: "WEBTEAMSERVICES Asset Builder" },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0, name }],
    meshes: [
      {
        name,
        primitives: [
          {
            attributes: { POSITION: 0, NORMAL: 1 },
            indices: 2,
          },
        ],
      },
    ],
    buffers: [{ byteLength: binRaw.length }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: posBytes.length, target: 34962 },
      { buffer: 0, byteOffset: posBytes.length, byteLength: normBytes.length, target: 34962 },
      { buffer: 0, byteOffset: posBytes.length + normBytes.length, byteLength: idxBytes.length, target: 34963 },
    ],
    accessors: [
      {
        bufferView: 0,
        componentType: 5126,
        count: positions.length / 3,
        type: "VEC3",
        min: minPos,
        max: maxPos,
      },
      {
        bufferView: 1,
        componentType: 5126,
        count: normals.length / 3,
        type: "VEC3",
      },
      {
        bufferView: 2,
        componentType: 5123,
        count: indices.length,
        type: "SCALAR",
      },
    ],
  };

  const jsonStr = JSON.stringify(gltf);
  const jsonBuf = Buffer.from(jsonStr, "utf8");
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  const jsonChunk = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);

  const totalLength = 12 + 8 + jsonChunk.length + 8 + binRaw.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // "glTF"
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonChunk.length, 0);
  jsonHeader.writeUInt32LE(0x4e4f534a, 4); // "JSON"

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binRaw.length, 0);
  binHeader.writeUInt32LE(0x004e4942, 4); // "BIN"

  return Buffer.concat([header, jsonHeader, jsonChunk, binHeader, binRaw]);
}

const outDir = path.join(process.cwd(), "public", "models");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "wts-ring.glb"), createTorusGlb(1.85, 0.045, 64, 20));
fs.writeFileSync(path.join(outDir, "wts-slab.glb"), createBoxGlb(1.5, 2.4, 0.12));
console.log("Generated optimized GLB models in public/models/");
