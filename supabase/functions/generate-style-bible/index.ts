import { corsHeaders } from '../_shared/cors.ts';
import { createServiceClient } from '../_shared/database.ts';

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const supabase = createServiceClient();
  const { data: healthcheck } = await supabase.from('storage.buckets').select('id').limit(1);
  const body = await request.json().catch(() => ({}));

  console.info('generate-style-bible invoked', {
    deckId: body.deckId,
    hasConcept: Boolean(body.concept),
    databaseReachable: Boolean(healthcheck)
  });

  return Response.json(
    {
      ok: true,
      message: 'Style bible orchestration placeholder is ready for local development.',
      storageBucket: 'generated-images',
      databaseReachable: Boolean(healthcheck)
    },
    { headers: corsHeaders }
  );
});
