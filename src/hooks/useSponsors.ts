"use client";

import { useEffect, useState } from "react";
import { getSponsors } from "../services/homePage";

export interface Sponsor {
  id: number;
  title: string;
  sponsor_type: string;
  website_url: string;
  image: string | null;
}

export function useSponsors() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [sponsorOffsetLimit, setSponsorOffsetLimit] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        setLoading(true);

        const response = await getSponsors();

        const mergedSponsors = response?.data?.margedSponsors;

        setSponsors(mergedSponsors?.sponsors ?? []);
        setSponsorOffsetLimit(
          Math.max(0, mergedSponsors?.sponsor_offset_limit ?? 0),
        );
      } catch (err) {
        console.error("Failed to fetch sponsors:", err);
        setError("Failed to load sponsors");
      } finally {
        setLoading(false);
      }
    };

    fetchSponsors();
  }, []);

  return {
    sponsors,
    sponsorOffsetLimit,
    loading,
    error,
  };
}
