insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'generated-images',
  'generated-images',
  false,
  26214400,
  array['image/png', 'image/jpeg', 'image/webp', 'application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Users can read their generated image objects"
on storage.objects for select
to authenticated
using (
  bucket_id = 'generated-images'
  and owner = auth.uid()
);

create policy "Users can upload their generated image objects"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'generated-images'
  and owner = auth.uid()
);

create policy "Users can update their generated image objects"
on storage.objects for update
to authenticated
using (
  bucket_id = 'generated-images'
  and owner = auth.uid()
)
with check (
  bucket_id = 'generated-images'
  and owner = auth.uid()
);

create policy "Users can delete their generated image objects"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'generated-images'
  and owner = auth.uid()
);
