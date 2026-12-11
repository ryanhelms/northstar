// Production Cloudflare Worker entrypoint exporting RepoRouterDO and the Web-Standard fetch handler.

import { RepoRouterDO, type WorkerRuntimeEnv } from './repo-router-do.ts';
import { handleWorkerFetch } from './router-handler.ts';

export { RepoRouterDO };

export default {
  fetch(request: Request, env: WorkerRuntimeEnv): Promise<Response> {
    return handleWorkerFetch(request, env);
  },
};
