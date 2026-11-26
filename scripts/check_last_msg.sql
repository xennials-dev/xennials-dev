SELECT id, role, type, "createdAt", jsonb_pretty(content::jsonb) as formatted_content FROM mastra_messages WHERE thread_id = 'e1fb15bb-6b1b-4eb4-859a-8d660592d8ad' ORDER BY "createdAt" DESC LIMIT 2;
