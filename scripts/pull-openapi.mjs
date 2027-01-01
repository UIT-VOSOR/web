// Chép đặc tả OpenAPI do Backend xuất (`./gradlew exportOpenApi`) vào repo này.
// Dùng: npm run api:pull [-- <thư mục chứa public.json và admin.json>]
import { readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const source = path.resolve(process.argv[2] ?? "../server/build/openapi");
const target = path.resolve(import.meta.dirname, "../src/lib/api/spec");

/** Sắp xếp theo khóa để diff giữa hai lần chép chỉ gồm thay đổi thật. */
const sortKeys = (object) =>
  Object.fromEntries(Object.entries(object).sort(([a], [b]) => (a < b ? -1 : 1)));

for (const name of ["public.json", "admin.json"]) {
  const file = path.join(source, name);
  let spec;
  try {
    spec = JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    console.error(`Không đọc được ${file}. Chạy ./gradlew exportOpenApi ở repo Backend trước.`);
    console.error(error.message);
    process.exit(1);
  }
  spec.paths = sortKeys(spec.paths);
  spec.components.schemas = sortKeys(spec.components.schemas);
  await writeFile(path.join(target, name), `${JSON.stringify(spec, null, 2)}\n`);

  const exportedAt = (await stat(file)).mtime.toLocaleString("vi-VN");
  console.log(
    `${name}: ${Object.keys(spec.paths).length} đường dẫn, Backend xuất lúc ${exportedAt}`,
  );
}
