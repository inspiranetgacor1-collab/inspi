import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StarRating } from "./StarRating";
import { staffList, divisions, type Rating } from "@/data/staffData";
import { toast } from "sonner";

interface RatingFormProps {
  onSubmit: (rating: Omit<Rating, "id">) => void;
}

export function RatingForm({ onSubmit }: RatingFormProps) {
  const [selectedStaffId, setSelectedStaffId] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const filteredStaff = selectedDivision
    ? staffList.filter((s) => s.division === selectedDivision)
    : staffList;

  const selectedStaff = staffList.find((s) => s.id === selectedStaffId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedStaffId || rating === 0) {
      toast.error("Mohon pilih staff dan berikan rating");
      return;
    }

    const staff = staffList.find((s) => s.id === selectedStaffId);
    if (!staff) return;

    onSubmit({
      staffId: selectedStaffId,
      staffName: staff.name,
      division: staff.division,
      rating,
      comment: comment.trim(),
      timestamp: new Date().toISOString(),
    });

    setIsSubmitted(true);
    toast.success("Terima kasih! Penilaian Anda telah terkirim.");
  };

  const handleReset = () => {
    setSelectedStaffId("");
    setSelectedDivision("");
    setRating(0);
    setComment("");
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mb-6">
          <Check className="w-8 h-8 text-primary-foreground" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Penilaian Terkirim!</h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          Terima kasih atas partisipasi Anda. Penilaian ini akan membantu
          meningkatkan kualitas InspiraNet.
        </p>
        <Button onClick={handleReset} variant="outline">
          Beri Penilaian Lagi
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="division">Filter Divisi (Opsional)</Label>
        <Select value={selectedDivision} onValueChange={(value) => {
          setSelectedDivision(value);
          setSelectedStaffId("");
        }}>
          <SelectTrigger id="division">
            <SelectValue placeholder="Semua Divisi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Divisi</SelectItem>
            {divisions.map((div) => (
              <SelectItem key={div} value={div}>
                {div}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="staff">Nama Staff yang Dinilai *</Label>
        <Select value={selectedStaffId} onValueChange={setSelectedStaffId}>
          <SelectTrigger id="staff">
            <SelectValue placeholder="Pilih Staff" />
          </SelectTrigger>
          <SelectContent>
            {filteredStaff.map((staff) => (
              <SelectItem key={staff.id} value={staff.id}>
                {staff.name} - {staff.role}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedStaff && (
          <p className="text-sm text-muted-foreground">
            Divisi: {selectedStaff.division}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Penilaian *</Label>
        <StarRating rating={rating} onRatingChange={setRating} size="lg" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="comment">Komentar / Masukan (Opsional)</Label>
        <Textarea
          id="comment"
          placeholder="Berikan komentar konstruktif untuk membantu peningkatan kinerja..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          maxLength={500}
        />
        <p className="text-xs text-muted-foreground text-right">
          {comment.length}/500 karakter
        </p>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/50 border border-accent">
        <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Penilaian ini bersifat anonim.</strong>{" "}
          Tidak ada identitas penilai yang disimpan. Data hanya digunakan untuk
          evaluasi internal InspiraNet.
        </p>
      </div>

      <Button type="submit" className="w-full" size="lg">
        Kirim Penilaian
      </Button>
    </form>
  );
}
