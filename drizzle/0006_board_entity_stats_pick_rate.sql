CREATE OR REPLACE VIEW "board_entity_stats" AS
SELECT
	p."set_number",
	p."kind",
	p."key",
	CASE
		WHEN p."kind" = 'unit' THEN p."key"
		WHEN p."kind" = 'item-unit' THEN split_part(p."key", chr(1), 1)
	END AS "unit_id",
	CASE
		WHEN p."kind" = 'item' THEN p."key"
		WHEN p."kind" = 'item-unit' THEN split_part(p."key", chr(1), 2)
	END AS "item_id",
	CASE WHEN p."kind" = 'augment' THEN p."key" END AS "augment_id",
	CASE WHEN p."kind" = 'trait' THEN p."key" END AS "trait_id",
	p."sample" AS "games",
	coalesce(round(p."place_sum"::numeric / NULLIF(p."sample", 0), 2), 0)::double precision AS "avg_placement",
	coalesce(round(p."top4_count"::numeric / NULLIF(p."sample", 0), 4), 0)::double precision AS "top4_rate",
	coalesce(round(p."win_count"::numeric / NULLIF(p."sample", 0), 4), 0)::double precision AS "win_rate",
	coalesce(
		round(
			(
				CASE
					WHEN p."kind" IN ('item', 'item-unit') THEN (p."extra" ->> 'boards')::numeric
					ELSE p."sample"::numeric
				END
			) / NULLIF(s."boards", 0),
			4
		),
		0
	)::double precision AS "pick_rate",
	p."extra",
	s."computed_at"
FROM "board_patterns" p
JOIN "board_studies" s ON s."set_number" = p."set_number"
WHERE p."kind" IN ('unit', 'item', 'augment', 'trait', 'item-unit');
