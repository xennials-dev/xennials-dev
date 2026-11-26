SELECT jsonb_object_keys(content::jsonb) FROM mastra_messages WHERE id = '0d82550a-df50-40d9-b60e-ce9c5d0253e0';
SELECT jsonb_array_length(content::jsonb->'steps') FROM mastra_messages WHERE id = '0d82550a-df50-40d9-b60e-ce9c5d0253e0';
SELECT jsonb_array_length(content::jsonb->'toolInvocations') FROM mastra_messages WHERE id = '0d82550a-df50-40d9-b60e-ce9c5d0253e0';
SELECT jsonb_path_query(content::jsonb, '$.**.errorText') FROM mastra_messages WHERE id = '0d82550a-df50-40d9-b60e-ce9c5d0253e0';
