import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LogOut,
  Download,
  Users,
  Star,
  MessageSquare,
  Filter,
  ArrowLeft,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StarRating } from "@/components/StarRating";
import { useAuth } from "@/hooks/useAuth";
import { useRatings } from "@/hooks/useRatings";
import { divisions, staffList } from "@/data/staffData";
import { toast } from "sonner";
import logo from "@/assets/logo-inspiranet.png";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AdminDashboard = () => {
  const { isAuthenticated, isLoading, logout } = useAuth();
  const { ratings, getStaffStats, exportToCSV } = useRatings();
  const navigate = useNavigate();

  const [filterDivision, setFilterDivision] = useState("all");
  const [filterStaff, setFilterStaff] = useState("all");

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/admin");
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    logout();
    toast.success("Berhasil logout");
    navigate("/admin");
  };

  const handleExportCSV = () => {
    const csv = exportToCSV();
    if (!csv) {
      toast.error("Tidak ada data untuk diexport");
      return;
    }

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `inspiranet-ratings-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Data CSV berhasil diexport!");
  };

  const handleExportPDF = () => {
    if (ratings.length === 0) {
      toast.error("Tidak ada data untuk diexport");
      return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // Header
    doc.setFontSize(18);
    doc.setTextColor(30, 64, 175);
    doc.text("InspiraNet - Laporan Penilaian Internal", pageWidth / 2, 20, { align: "center" });
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Tanggal Export: ${new Date().toLocaleString("id-ID")}`, pageWidth / 2, 28, { align: "center" });

    // Summary Stats
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Total Penilaian: ${totalRatings}`, 14, 40);
    doc.text(`Rata-rata Rating: ${avgRating.toFixed(1)} / 5`, 14, 48);
    doc.text(`Total Komentar: ${totalComments}`, 14, 56);

    // Staff Summary Table
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text("Ringkasan Per Staff", 14, 70);

    const statsData = Object.entries(stats)
      .sort((a, b) => b[1].averageRating - a[1].averageRating)
      .map(([, data]) => [
        data.staffName,
        data.division,
        data.totalRatings.toString(),
        `${data.averageRating.toFixed(1)} / 5`,
      ]);

    autoTable(doc, {
      startY: 75,
      head: [["Staff", "Divisi", "Jumlah", "Rata-rata"]],
      body: statsData,
      theme: "striped",
      headStyles: { fillColor: [30, 64, 175] },
      styles: { fontSize: 9 },
    });

    // All Ratings Table
    const finalY = (doc as any).lastAutoTable.finalY || 75;
    
    doc.setFontSize(14);
    doc.setTextColor(30, 64, 175);
    doc.text("Detail Penilaian", 14, finalY + 15);

    const ratingsData = ratings
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .map((r) => [
        r.staffName,
        r.division,
        `${r.rating} / 5`,
        r.comment || "-",
        new Date(r.timestamp).toLocaleString("id-ID"),
      ]);

    autoTable(doc, {
      startY: finalY + 20,
      head: [["Staff", "Divisi", "Rating", "Komentar", "Tanggal"]],
      body: ratingsData,
      theme: "striped",
      headStyles: { fillColor: [30, 64, 175] },
      styles: { fontSize: 8, cellWidth: "wrap" },
      columnStyles: {
        3: { cellWidth: 50 },
      },
    });

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(
        "Data penilaian digunakan sebagai bahan evaluasi internal InspiraNet",
        pageWidth / 2,
        doc.internal.pageSize.getHeight() - 10,
        { align: "center" }
      );
    }

    doc.save(`inspiranet-ratings-${new Date().toISOString().split("T")[0]}.pdf`);
    toast.success("Data PDF berhasil diexport!");
  };

  const stats = getStaffStats();

  const filteredRatings = ratings.filter((r) => {
    if (filterDivision !== "all" && r.division !== filterDivision) return false;
    if (filterStaff !== "all" && r.staffId !== filterStaff) return false;
    return true;
  });

  const totalRatings = ratings.length;
  const avgRating =
    ratings.length > 0
      ? ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length
      : 0;
  const totalComments = ratings.filter((r) => r.comment.trim()).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-3">
              <img src={logo} alt="InspiraNet Logo" className="h-8 w-auto" />
              <div>
                <h1 className="font-bold text-primary">Admin Dashboard</h1>
                <p className="text-xs text-muted-foreground">
                  Hasil Penilaian Internal
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleExportCSV} className="gap-2">
              <Download className="w-4 h-4" />
              CSV
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportPDF} className="gap-2">
              <FileText className="w-4 h-4" />
              PDF
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total Penilaian
                    </p>
                    <p className="text-3xl font-bold">{totalRatings}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Rata-rata Rating
                    </p>
                    <p className="text-3xl font-bold">{avgRating.toFixed(1)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total Komentar
                    </p>
                    <p className="text-3xl font-bold">{totalComments}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Staff Summary */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                Ringkasan Per Staff
              </CardTitle>
            </CardHeader>
            <CardContent>
              {Object.keys(stats).length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Belum ada penilaian
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Staff</TableHead>
                        <TableHead>Divisi</TableHead>
                        <TableHead className="text-center">Jumlah</TableHead>
                        <TableHead>Rata-rata</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {Object.entries(stats)
                        .sort((a, b) => b[1].averageRating - a[1].averageRating)
                        .map(([staffId, data]) => (
                          <TableRow key={staffId}>
                            <TableCell className="font-medium">
                              {data.staffName}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {data.division}
                            </TableCell>
                            <TableCell className="text-center">
                              {data.totalRatings}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <StarRating
                                  rating={Math.round(data.averageRating)}
                                  readonly
                                  size="sm"
                                />
                                <span className="text-sm font-medium">
                                  {data.averageRating.toFixed(1)}
                                </span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* All Ratings */}
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Semua Penilaian
                </CardTitle>
                <div className="flex items-center gap-3">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <Select value={filterDivision} onValueChange={setFilterDivision}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter Divisi" />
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
                  <Select value={filterStaff} onValueChange={setFilterStaff}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Filter Staff" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua Staff</SelectItem>
                      {staffList.map((staff) => (
                        <SelectItem key={staff.id} value={staff.id}>
                          {staff.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {filteredRatings.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Tidak ada penilaian
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Staff</TableHead>
                        <TableHead>Divisi</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead className="min-w-[200px]">Komentar</TableHead>
                        <TableHead>Tanggal</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRatings
                        .sort(
                          (a, b) =>
                            new Date(b.timestamp).getTime() -
                            new Date(a.timestamp).getTime()
                        )
                        .map((rating) => (
                          <TableRow key={rating.id}>
                            <TableCell className="font-medium">
                              {rating.staffName}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {rating.division}
                            </TableCell>
                            <TableCell>
                              <StarRating
                                rating={rating.rating}
                                readonly
                                size="sm"
                              />
                            </TableCell>
                            <TableCell className="max-w-[300px]">
                              {rating.comment || (
                                <span className="text-muted-foreground italic">
                                  Tidak ada komentar
                                </span>
                              )}
                            </TableCell>
                            <TableCell className="text-muted-foreground whitespace-nowrap">
                              {new Date(rating.timestamp).toLocaleString("id-ID", {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;
