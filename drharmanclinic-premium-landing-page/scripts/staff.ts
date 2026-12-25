/**
 * Staff account management CLI.
 *
 *   npm run staff -- list
 *   npm run staff -- add <username> <password> [display name]
 *   npm run staff -- passwd <username> <password>
 *   npm run staff -- disable <username>
 *   npm run staff -- enable <username>
 *
 * Passwords are scrypt-hashed with the same helper the login flow verifies.
 */

import "dotenv/config";
import { Pool } from "pg";

import { isValidUsername, normalizeUsername } from "../src/lib/staff-users";
import { hashPassword, MIN_PASSWORD_LENGTH } from "../src/lib/password";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("[staff] DATABASE_URL is required. Set it in .env.local (see .env.example).");
  process.exit(1);
}

function fail(message: string): never {
  console.error(`[staff] ${message}`);
  process.exit(1);
}

function readPassword(value: string | undefined): string {
  if (!value) fail("password is required");
  if (value.length < MIN_PASSWORD_LENGTH) {
    fail(`password must be at least ${MIN_PASSWORD_LENGTH} characters`);
  }
  return value;
}

async function main(): Promise<void> {
  const [command = "list", ...rest] = process.argv.slice(2);
  const pool = new Pool({ connectionString: databaseUrl, max: 2 });

  try {
    switch (command) {
      case "list": {
        const result = await pool.query(
          "SELECT username, display_name, role, active, created_at FROM staff_users ORDER BY id",
        );
        if (result.rows.length === 0) {
          console.log("[staff] no accounts yet — sign in with ADMIN_PASSWORD to create the owner.");
          return;
        }
        for (const row of result.rows) {
          console.log(
            `${row.username.padEnd(16)} ${String(row.role).padEnd(8)} ${row.active ? "active " : "disabled"} ${row.display_name ?? ""}`,
          );
        }
        return;
      }

      case "add": {
        const [rawUsername, rawPassword, ...displayParts] = rest;
        const username = normalizeUsername(rawUsername ?? "");
        if (!isValidUsername(username)) {
          fail("username must be 3–60 chars of a–z, 0–9, dot, underscore or hyphen");
        }
        const password = readPassword(rawPassword);
        const displayName = displayParts.join(" ").trim() || null;
        const result = await pool.query(
          `INSERT INTO staff_users (username, password_hash, display_name, role)
           VALUES ($1, $2, $3, $4) RETURNING id`,
          [username, hashPassword(password), displayName, "staff"],
        );
        console.log(`[staff] created ${username} (id ${result.rows[0]?.id ?? "?"})`);
        return;
      }

      case "passwd": {
        const [rawUsername, rawPassword] = rest;
        const username = normalizeUsername(rawUsername ?? "");
        const password = readPassword(rawPassword);
        const result = await pool.query(
          "UPDATE staff_users SET password_hash = $2 WHERE username = $1",
          [username, hashPassword(password)],
        );
        if (result.rowCount === 0) fail(`no such account: ${username}`);
        console.log(`[staff] password updated for ${username}`);
        return;
      }

      case "disable":
      case "enable": {
        const username = normalizeUsername(rest[0] ?? "");
        const active = command === "enable";
        const result = await pool.query(
          "UPDATE staff_users SET active = $2 WHERE username = $1",
          [username, active],
        );
        if (result.rowCount === 0) fail(`no such account: ${username}`);
        console.log(`[staff] ${username} is now ${active ? "active" : "disabled"}`);
        return;
      }

      default:
        fail(`unknown command: ${command} (use list, add, passwd, disable, enable)`);
    }
  } finally {
    await pool.end();
  }
}

void main();
