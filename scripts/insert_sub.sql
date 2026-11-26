INSERT INTO "Subscription" (
    id, "organizationId", "subscriptionTier", provider, period, "totalChannels", "isLifetime", "createdAt", "updatedAt"
) VALUES (
    'sub_lifetime_techstarz101',
    'c92302d0-9451-42c9-aaac-883352f79e59',
    'ULTIMATE',
    'manual',
    'YEARLY',
    100,
    true,
    NOW(),
    NOW()
) ON CONFLICT ("organizationId") DO UPDATE SET
    "subscriptionTier" = 'ULTIMATE',
    "isLifetime" = true,
    "totalChannels" = 100,
    "updatedAt" = NOW();
SELECT * FROM "Subscription" WHERE "organizationId" = 'c92302d0-9451-42c9-aaac-883352f79e59';
