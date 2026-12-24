// Talking to the Worker. An expired login shows up as a redirect to the login page, not as an answer.
/** The request may or may not have been carried out: nobody said. */
const unclear = (message) => Object.assign(new Error(message), { code: 'unsure' });

export async function api(path, body) {
  let response;
  try {
    response = await fetch(`/_admin/api/${path}`, {
      method: body ? 'POST' : 'GET',
      redirect: 'manual',
      cache: 'no-store',
      headers: body ? { 'content-type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw unclear('The admin did not answer. Check your connection, then reload the page.');
  }
  if (response.type === 'opaqueredirect' || response.status === 403 && !/json/.test(response.headers.get('content-type') ?? '')) {
    throw new Error('Your login has run out. Reload the page to log in again.');
  }
  let answer;
  try {
    answer = await response.json();
  } catch {
    throw unclear('The admin gave an answer this page cannot read. Reload the page.');
  }
  if (!response.ok) throw Object.assign(new Error(answer.message ?? 'Something went wrong.'), { code: answer.error });
  return answer;
}
