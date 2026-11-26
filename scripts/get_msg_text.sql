SELECT jsonb_path_query(content::jsonb, '$.parts[*] ? (@.type == "text").text') FROM mastra_messages WHERE id = '0d82550a-df50-40d9-b60e-ce9c5d0253e0';
