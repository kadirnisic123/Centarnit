"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "@/components/NewsCard";
import { Reveal } from "@/components/Reveal";
import { news, newsCategories } from "@/data/news";
import { cn } from "@/utils/cn";
import styles from "./news.module.css";

export function NewsGrid() {
  const [active, setActive] = useState<string>("Sve");

  const filtered = useMemo(() => {
    if (active === "Sve") return news;
    return news.filter((article) => article.category === active);
  }, [active]);

  return (
    <>
      <div className={styles.filters} role="tablist" aria-label="Kategorije vesti">
        {newsCategories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={active === category}
            className={cn(
              styles.filter,
              active === category && styles.filterActive,
            )}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((article, index) => (
            <Reveal key={article.slug} delay={(index % 3) * 80}>
              <NewsCard article={article} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>
          Trenutno nema vesti u ovoj kategoriji.
        </p>
      )}
    </>
  );
}
