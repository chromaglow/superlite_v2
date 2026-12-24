// The unpublished draft. Lives in Cloudflare only, behind the login; the live site has no way to reach it.
import { DurableObject } from 'cloudflare:workers';

export class Drafts extends DurableObject {
  async read() {
    return (await this.ctx.storage.get('draft')) ?? null;
  }

  async write(draft) {
    await this.ctx.storage.put('draft', draft);
  }

  async clear() {
    await this.ctx.storage.delete('draft');
  }
}

export const draftStore = (env) => env.DRAFTS.getByName('look');
