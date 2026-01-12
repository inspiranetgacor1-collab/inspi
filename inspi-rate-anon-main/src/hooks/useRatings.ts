import { useState, useEffect } from "react";
import type { Rating } from "@/data/staffData";

const STORAGE_KEY = "inspiranet_ratings";

export function useRatings() {
  const [ratings, setRatings] = useState<Rating[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setRatings(JSON.parse(stored));
      } catch {
        setRatings([]);
      }
    }
  }, []);

  const addRating = (rating: Omit<Rating, "id">) => {
    const newRating: Rating = {
      ...rating,
      id: crypto.randomUUID(),
    };
    const updated = [...ratings, newRating];
    setRatings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const getStaffStats = () => {
    const stats: Record<
      string,
      {
        staffName: string;
        division: string;
        totalRatings: number;
        averageRating: number;
        ratings: Rating[];
      }
    > = {};

    ratings.forEach((r) => {
      if (!stats[r.staffId]) {
        stats[r.staffId] = {
          staffName: r.staffName,
          division: r.division,
          totalRatings: 0,
          averageRating: 0,
          ratings: [],
        };
      }
      stats[r.staffId].ratings.push(r);
      stats[r.staffId].totalRatings++;
    });

    Object.values(stats).forEach((s) => {
      const sum = s.ratings.reduce((acc, r) => acc + r.rating, 0);
      s.averageRating = sum / s.totalRatings;
    });

    return stats;
  };

  const exportToCSV = () => {
    if (ratings.length === 0) return "";

    const headers = ["Staff", "Divisi", "Rating", "Komentar", "Tanggal"];
    const rows = ratings.map((r) => [
      r.staffName,
      r.division,
      r.rating.toString(),
      `"${r.comment.replace(/"/g, '""')}"`,
      new Date(r.timestamp).toLocaleString("id-ID"),
    ]);

    return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  };

  return {
    ratings,
    addRating,
    getStaffStats,
    exportToCSV,
  };
}
