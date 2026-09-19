/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare namespace App {
  interface Platform {
    env: {
      COUNTER: DurableObject;
    };
    cf?: CloudflareRequestInitiatorInfo;
    caches: CacheStorage & { default: Cache };
  }
}
