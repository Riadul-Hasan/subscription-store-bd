"use client";

import { motion } from "framer-motion";
import { Activity, Database, Server } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

export function HealthStatus() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get("/health")
      .then((response) => {
        if (active) setHealth(response.data);
      })
      .catch(() => {
        if (active) setError("Backend is not reachable.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-10 w-full max-w-xl rounded-xl border bg-card p-5 text-left"
    >
      <h2 className="mb-4 flex items-center gap-2 font-semibold">
        <Activity className="size-4" />
        API health
      </h2>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {!health && !error && <p className="text-sm text-muted-foreground">Checking...</p>}
      {health && (
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <Server className="size-4 text-muted-foreground" />
            <dt>Server</dt>
            <dd className="ml-auto font-medium">{health.serverStatus}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Database className="size-4 text-muted-foreground" />
            <dt>Database</dt>
            <dd className="ml-auto font-medium">{health.databaseStatus}</dd>
          </div>
        </dl>
      )}
    </motion.section>
  );
}
