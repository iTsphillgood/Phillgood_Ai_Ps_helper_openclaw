import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");

db.exec(`
    CREATE TABLE IF NOT EXISTS chunks (
      id TEXT PRIMARY KEY,
      path TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT 'memory',
      start_line INTEGER NOT NULL,
      end_line INTEGER NOT NULL,
      hash TEXT NOT NULL,
      model TEXT NOT NULL,
      text TEXT NOT NULL,
      embedding TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
`);

// Insert 100k rows
const insert = db.prepare(`INSERT INTO chunks (id, path, source, start_line, end_line, hash, model, text, embedding, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
db.exec("BEGIN");
for (let i = 0; i < 100000; i++) {
    insert.run(`id_${i}`, `path_${i % 1000}`, i % 2 === 0 ? "memory" : "other", 0, 10, "hash", "model", "text", "embedding", 123);
}
db.exec("COMMIT");

// Test with old indexes
db.exec(`CREATE INDEX IF NOT EXISTS idx_chunks_path ON chunks(path);`);
db.exec(`CREATE INDEX IF NOT EXISTS idx_chunks_source ON chunks(source);`);

const start1 = performance.now();
const query = db.prepare(`SELECT * FROM chunks WHERE path = ? AND source = ?`);
for (let i = 0; i < 1000; i++) {
    query.all(`path_${i}`, "memory");
}
const end1 = performance.now();
console.log(`Old schema took: ${end1 - start1}ms`);

// Test with new indexes
db.exec(`DROP INDEX IF EXISTS idx_chunks_path;`);
db.exec(`CREATE INDEX IF NOT EXISTS idx_chunks_path_source ON chunks(path, source);`);

const start2 = performance.now();
for (let i = 0; i < 1000; i++) {
    query.all(`path_${i}`, "memory");
}
const end2 = performance.now();
console.log(`New schema took: ${end2 - start2}ms`);
