"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Download, Search, AlertCircle, CheckCircle, FileText } from "lucide-react"

// Real names from names.md
const names = [
  "Aniekpeno Nelson",
  "Yenehun Tewele Reta", 
  "Sheudeen,  Al_mustapha Temitope",
  "Peter Adewuyi",
  "Samsudeen ONIKEDE",
  "Pelumi Blessing Egbeleke",
  "Desmond Ayobami Oladeji",
  "Tiamiyu Warith Ademola",
  "Egbo Blessing Nnenna",
  "Onwubiko Somtochukwu Vivian",
  "Oruwuihe Chukwudera David",
  "Hassanu Aminu",
  "AHMAD BASHIR",
  "Huzaifa Muhammad Bello",
  "Shamsuddeen Ahmad Idris",
  "Ndubuisi Success Ifeanyichukwu",
  "Adebayo Pelumi Toyin",
  "SANDRA OGECHUKWU UGWU",
  "Yoonus Adam Oluwadamilola",
  "Victoria Kayange",
  "Dorcas Nwaeke"
];

// Map names to appointment letter file paths (renamed to match names)
const nameToFileMap: Record<string, string> = {};
names.forEach((name, index) => {
  // Create a safe filename by removing special characters and ensuring proper encoding
  const safeFileName = name.replace(/[^a-zA-Z0-9\s_,]/g, '').replace(/\s+/g, ' ').trim();
  const fileName = `${safeFileName}.pdf`;
  // Store both the original name and lowercase version for search
  nameToFileMap[name.toLowerCase().trim()] = `/appointment-letters/${encodeURIComponent(fileName)}`;
  nameToFileMap[name.trim()] = `/appointment-letters/${encodeURIComponent(fileName)}`;
});

export function CertificateSearch() {
  const [name, setName] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [result, setResult] = useState<{ name: string; fileUrl: string } | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Try exact match first
    let foundName = names.find(n => n.toLowerCase().trim() === name.toLowerCase().trim());
    
    // If no exact match, try partial match
    if (!foundName) {
      foundName = names.find(n => 
        n.toLowerCase().includes(name.toLowerCase().trim()) || 
        name.toLowerCase().includes(n.toLowerCase().trim())
      );
    }

    if (foundName) {
      // Clean the name to match the actual file name format
      const cleanName = foundName.replace(/[^a-zA-Z0-9\s_,]/g, '').replace(/\s+/g, ' ').trim();
      const fileName = `${cleanName}.pdf`;
      setStatus("success")
      setResult({
        name: foundName,
        fileUrl: `/appointment-letters/${encodeURIComponent(fileName)}`
      })
    } else {
      setStatus("error")
      setResult(null)
    }
  }

  const handleDownload = () => {
    if (result) {
      // Clean the name to match the actual file name format
      const cleanName = result.name.replace(/[^a-zA-Z0-9\s_,]/g, '').replace(/\s+/g, ' ').trim();
      const fileName = `${cleanName}.pdf`;
      // Create a temporary link to trigger download
      const link = document.createElement('a');
      link.href = `/appointment-letters/${encodeURIComponent(fileName)}`;
      link.download = `appointment-letter-${result.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  const handleView = () => {
    if (result) {
      // Clean the name to match the actual file name format
      const cleanName = result.name.replace(/[^a-zA-Z0-9\s_,]/g, '').replace(/\s+/g, ' ').trim();
      const fileName = `${cleanName}.pdf`;
      // Open the PDF in a new tab
      window.open(`/appointment-letters/${encodeURIComponent(fileName)}`, '_blank');
    }
  }

  return (
    <Card className="w-full max-w-lg mx-auto border-primary/20 shadow-lg bg-card/80 backdrop-blur-sm">
      <CardHeader className="text-center bg-gradient-to-r from-primary/10 to-accent/10 pb-6">
        <CardTitle className="text-2xl sm:text-3xl font-bold text-primary">
          Find Your Certificate
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-foreground/80">
          Enter your name to retrieve your appointment letter
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2 sm:pt-4">
        <form onSubmit={handleSearch} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-semibold text-foreground">
              Your Name
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="name"
                className="pl-9 h-11 text-base border-primary/30 bg-secondary/20 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={status === "loading"}
                required
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Enter your name as it appears in our records
            </p>
          </div>

          <Button
            type="submit"
            className="w-full h-11 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-primary-foreground font-semibold shadow-md hover:shadow-lg transition-all text-base"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <span className="flex items-center justify-center">
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
                Searching...
              </span>
            ) : (
              "Search Certificate"
            )}
          </Button>
        </form>

        {status === "success" && result && (
          <div className="mt-5 space-y-3 animate-in fade-in duration-300">
            <Alert className="border-green-200 bg-green-50/80 dark:bg-green-950/30 dark:border-green-800">
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertDescription className="text-green-800 dark:text-green-200 font-semibold text-sm">
                Appointment letter found for {result.name}!
              </AlertDescription>
            </Alert>

            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="pt-3">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Appointee Name</p>
                      <p className="text-base sm:text-lg font-bold text-foreground">{result.name}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <Button
                onClick={handleDownload}
                className="flex-1 h-10 bg-gradient-to-r from-accent to-accent/90 hover:from-accent/90 hover:to-accent/80 text-accent-foreground font-semibold shadow-md hover:shadow-lg transition-all text-sm"
              >
                <Download className="mr-1.5 h-4 w-4" />
                Download PDF
              </Button>
              <Button
                onClick={handleView}
                variant="outline"
                className="flex-1 h-10 border-primary/50 text-primary font-semibold shadow-sm hover:bg-primary/5 transition-all text-sm"
              >
                <FileText className="mr-1.5 h-4 w-4" />
                View Online
              </Button>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="mt-5 animate-in fade-in duration-300">
            <Alert className="border-red-200 bg-red-50/80 dark:bg-red-950/30 dark:border-red-800">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
              <AlertDescription className="text-red-800 dark:text-red-200 text-sm">
                No appointment letter found for "{name}". Please check the spelling and try again.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
