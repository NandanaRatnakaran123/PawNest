import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Appends a submission to `.data/<collection>.jsonl`.
 * Development stand-in for a database: serverless hosts do not keep local files.
 */
export async function saveSubmission(
  collection: "bookings" | "messages",
  data: Record<string, string>,
) {
  const directory = path.join(process.cwd(), ".data");
  await mkdir(directory, { recursive: true });
  const record = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...data,
  };
  await appendFile(
    path.join(directory, `${collection}.jsonl`),
    `${JSON.stringify(record)}\n`,
    "utf8",
  );
}
