// Reads the photo folders from Cloudinary and writes src/data/photos.generated.json.
// Run with `npm run sync:photos`. Credentials come from .env.local and stay there.
import { writeFile } from "node:fs/promises";

const FOLDERS = [
  "colecao-nova-sita",
  "atelie-sita",
  "marca-sita",
  "cafe",
  "modelos",
  "pedido-de-casamento",
  "festa-infantil",
  "diversos",
];
const OUTPUT = new URL("../src/data/photos.generated.json", import.meta.url);

function readCredential(name) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Falta ${name} no .env.local.`);
  return value;
}

const cloudName = readCredential("CLOUDINARY_CLOUD_NAME");
const authorization = `Basic ${Buffer.from(
  `${readCredential("CLOUDINARY_API_KEY")}:${readCredential("CLOUDINARY_API_SECRET")}`,
).toString("base64")}`;

async function listFolder(folder) {
  const photos = [];
  let cursor;
  do {
    const url = new URL(`https://api.cloudinary.com/v1_1/${cloudName}/resources/by_asset_folder`);
    url.searchParams.set("asset_folder", `fotos/${folder}`);
    url.searchParams.set("max_results", "100");
    if (cursor) url.searchParams.set("next_cursor", cursor);
    const response = await fetch(url, { headers: { authorization } });
    const body = await response.json();
    if (!response.ok) throw new Error(`${folder}: ${response.status} ${body.error?.message ?? ""}`);
    for (const resource of body.resources) {
      if (resource.resource_type !== "image") continue;
      photos.push({
        id: resource.public_id.normalize("NFC"),
        publicId: resource.public_id,
        version: resource.version,
        width: resource.width,
        height: resource.height,
      });
    }
    cursor = body.next_cursor;
  } while (cursor);

  if (photos.length === 0) throw new Error(`${folder}: nenhuma foto encontrada. O arquivo não foi alterado.`);
  return photos.sort((a, b) => a.id.localeCompare(b.id, "pt", { numeric: true }));
}

const result = {};
for (const folder of FOLDERS) result[folder] = await listFolder(folder);
await writeFile(OUTPUT, `${JSON.stringify(result, null, 2)}\n`);
for (const folder of FOLDERS) console.log(`${folder}: ${result[folder].length}`);
