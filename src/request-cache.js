// Used by both the status poller and panel reads. Only successful responses are published.
const retentionMs = 5 * 60 * 1000;

function keyFor(host, spec) {
  return JSON.stringify([
    host.id,
    host.origin,
    spec.kind,
    spec.period,
    spec.agent,
    spec.limit,
  ]);
}

export class RequestCache {
  #entries = new Map();

  peek(host, spec) {
    return this.#entries.get(keyFor(host, spec))?.snapshot;
  }

  async read(host, spec, { ttl, mode = 'auto' }, load) {
    const now = Date.now();
    for (const [key, entry] of this.#entries) {
      if (!entry.pending && now - entry.lastUsed >= retentionMs) this.#entries.delete(key);
    }

    const key = keyFor(host, spec);
    let entry = this.#entries.get(key);
    if (!entry) {
      entry = { hostId: host.id, origin: host.origin };
      this.#entries.set(key, entry);
    }
    entry.lastUsed = now;
    const previous = entry.pending;
    const refresh = mode === 'refresh' || mode === 'live';
    if (previous && (!refresh || entry.refreshing)) return previous;
    if (!refresh && entry.snapshot && !entry.stale && now - entry.fetchedAt < ttl) return entry.snapshot;

    // A refresh following an automatic read needs its own source query. Serialize them
    // so an older response cannot overwrite the newer one. Later readers join the refresh.
    const controller = entry.controller ?? new AbortController();
    entry.controller = controller;
    entry.refreshing = refresh;
    const ready = previous ? previous.catch(() => {}) : Promise.resolve();
    const pending = ready.then(async () => {
      controller.signal.throwIfAborted();
      const data = await load(controller.signal, mode);
      // A non-cancellable transport can still finish after switching hosts or credentials.
      controller.signal.throwIfAborted();
      entry.fetchedAt = Date.now();
      // Panels use updated as a change token even if two reads finish in the same millisecond.
      const updated = Math.max(entry.fetchedAt, (entry.snapshot?.updated ?? 0) + 1);
      entry.snapshot = { data, updated };
      entry.lastUsed = entry.fetchedAt;
      entry.stale = false;
      return entry.snapshot;
    });
    entry.pending = pending;
    try {
      return await pending;
    } finally {
      if (entry.pending === pending) {
        entry.controller = undefined;
        entry.pending = undefined;
      }
    }
  }

  invalidate(host) {
    for (const entry of this.#entries.values()) {
      if (entry.hostId === host.id && entry.origin === host.origin) entry.stale = true;
    }
  }

  cancelPending() {
    for (const entry of this.#entries.values()) {
      entry.controller?.abort();
      entry.controller = undefined;
      entry.pending = undefined;
    }
  }

  clear(hostId) {
    for (const [key, entry] of this.#entries) {
      if (hostId !== undefined && hostId !== entry.hostId) continue;
      entry.controller?.abort();
      this.#entries.delete(key);
    }
  }
}
