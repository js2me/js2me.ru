import { generateApi } from 'swagger-typescript-api';

export const methods = ['GET', 'DELETE'] as const;
export const idTypes = ['integer', 'string'] as const;

async function example(method: typeof methods[number], type: typeof idTypes[number]) {
  const verb = method.toLowerCase();
  const operationId = verb + 'User';
  const { files } = await generateApi({
    output: false,
    silent: true,
    httpClientType: 'fetch',
    spec: {
      openapi: '3.0.3',
      info: { title: 'Users', version: '1.0.0' },
      paths: {
        '/users/{id}': {
          [verb]: {
            operationId,
            parameters: [{ name: 'id', in: 'path', required: true, schema: { type } }],
            responses: method === 'GET'
              ? { 200: { description: 'User', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } } }
              : { 204: { description: 'Deleted' } },
          },
        },
      },
      components: {
        schemas: {
          User: { type: 'object', required: ['id', 'name'], properties: { id: { type }, name: { type: 'string' } } },
        },
      },
    },
  });

  // Show the generated method verbatim, without the enclosing client and HTTP helpers.
  const lines = files[0].fileContent.split('\n');
  const start = lines.findIndex(line => line.trimStart().startsWith(operationId + ': ('));
  const end = lines.findIndex((line, i) => i > start && line.trim() === '}),');
  if (start < 0 || end < 0) throw new Error(`Missing generated example for ${method} (${type})`);
  const code = lines.slice(start, end + 1).map(line => line.replace(/^    /, '')).join('\n');
  return { method, type, operationId, code };
}

// This module is imported only by Astro frontmatter. Both locales share one build.
export const examples = Promise.all(methods.flatMap(method => idTypes.map(type => example(method, type))));
