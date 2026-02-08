import "dotenv/config";
import Fastify from "fastify";
import type { GameState } from "@shared/types";

const app = Fastify({ logger: true });

function basicAuth(req: any, reply: any, done: any) {
  const header = req.headers["authorization"];
  if (!header?.startsWith("Basic ")) return reply.code(401).send();

  const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
  const [user, pass] = decoded.split(":");

  // MVP: Credentials aus ENV
  if (user !== process.env.BASIC_USER || pass !== process.env.BASIC_PASS) {
    return reply.code(401).send();
  }

  // Identität für später:
  req.user = user;
  done();
}

app.get("/health", async () => ({ ok: true }));

app.get("/game/state", { preHandler: basicAuth }, async (req: any) => {
  const state: GameState = {
    id: "demo",
    players: ["alice", "bob"],
    currentPlayer: "alice"
  };
  return state;
});

const port = Number(process.env.PORT ?? 3000);
app.listen({ port, host: "0.0.0.0" });
