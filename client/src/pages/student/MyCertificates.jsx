import React, { useState } from 'react';
import { 
  useGetUserCertificatesQuery, 
  useDownloadCertificateMutation 
} from '@/Features/api/certificateApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  CalendarDays, 
  Download, 
  QrCode, 
  CheckCircle,
  Search,
  ArrowUpDown,
  Award,
  Trophy
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QRCodeSVG } from 'qrcode.react';

const MyCertificates = () => {
  const { data: certificates = [], isLoading, isError, refetch } = useGetUserCertificatesQuery();
  const [downloadCertificate] = useDownloadCertificateMutation();
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const handleDownload = async (certificateId) => {
    try {
      const response = await downloadCertificate(certificateId);
      if (response.data) {
        const url = window.URL.createObjectURL(response.data.data);
        const a = document.createElement('a');
        a.href = url;
        a.download = `certificate_${certificateId}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
      }
    } catch (error) {
      toast.error('Download failed: ' + (error.message || 'Unknown error'));
    }
  };

  const handleVerify = (certificate) => {
    setSelectedCertificate(certificate);
    setShowQrModal(true);
  };

  // Filter and sort certificates
  const filteredAndSortedCertificates = React.useMemo(() => {
    let result = [...certificates];
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(cert => 
        cert.courseTitle.toLowerCase().includes(term) || 
        cert.userName.toLowerCase().includes(term)
      );
    }
    
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.issuedAt) - new Date(a.issuedAt));
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.issuedAt) - new Date(b.issuedAt));
        break;
      case 'course':
        result.sort((a, b) => a.courseTitle.localeCompare(b.courseTitle));
        break;
      default:
        break;
    }
    
    return result;
  }, [certificates, searchTerm, sortBy]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8 pt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-indigo-800 dark:text-indigo-200 mb-2">My Certificates</h1>
            <p className="text-indigo-600/80 dark:text-indigo-300/80 max-w-2xl mx-auto">Loading your achievements...</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="hover:shadow-lg transition-all border-2 border-indigo-100/50 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-800">
                <CardHeader className="pb-3">
                  <Skeleton className="h-6 w-3/4 rounded-lg bg-indigo-100 dark:bg-gray-700" />
                  <Skeleton className="h-4 w-1/2 mt-2 rounded-lg bg-indigo-100 dark:bg-gray-700" />
                </CardHeader>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-full rounded-lg bg-indigo-100 dark:bg-gray-700" />
                  <Skeleton className="h-4 w-2/3 rounded-lg bg-indigo-100 dark:bg-gray-700" />
                </CardContent>
                <CardFooter className="flex justify-between pt-4">
                  <Skeleton className="h-10 w-24 rounded-lg bg-indigo-100 dark:bg-gray-700" />
                  <Skeleton className="h-10 w-24 rounded-lg bg-indigo-100 dark:bg-gray-700" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center pt-16">
        <div className="text-center max-w-md mx-auto p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 border-rose-100 dark:border-rose-900/50">
          <h1 className="text-3xl font-bold mb-4 text-rose-600 dark:text-rose-400">Oops!</h1>
          <p className="text-rose-500 dark:text-rose-300 mb-6">Failed to load your certificates. Please try again.</p>
          <Button 
            onClick={refetch} 
            className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-indigo-700 dark:hover:bg-indigo-800"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (!certificates || certificates.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center ">
        <div className="text-center max-w-md mx-auto p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 border-indigo-100 dark:border-indigo-900/50">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-amber-400 to-amber-500 dark:from-amber-500 dark:to-amber-600 p-4 rounded-full mb-4">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-4 text-indigo-800 dark:text-indigo-200">No Certificates Yet</h1>
          <p className="text-indigo-600/90 dark:text-indigo-300/90 mb-6">
            You haven't earned any certificates yet. Complete courses to unlock achievements!
          </p>
          <Button className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 dark:from-indigo-700 dark:to-purple-700 dark:hover:from-indigo-800 dark:hover:to-purple-800 text-white shadow-md">
            Browse Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 p-8 pt-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600 p-3 rounded-full mb-4 shadow-lg">
            <Award className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-2">
            My Certificates
          </h1>
          <p className="text-indigo-600/90 dark:text-indigo-300/90 max-w-2xl mx-auto text-lg">
            Your collection of earned achievements and certificates
          </p>
        </div>
        
        {/* Search and Sort Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md border-2 border-indigo-100/50 dark:border-gray-700">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-indigo-400 dark:text-indigo-300" />
            <Input
              placeholder="Search by course or name..."
              className="pl-10 h-11 rounded-lg border-indigo-200 dark:border-gray-600 focus:border-indigo-400 dark:focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 dark:focus:ring-indigo-900 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full md:w-48">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full h-11 rounded-lg border-indigo-200 dark:border-gray-600 focus:border-indigo-400 dark:focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 dark:focus:ring-indigo-900 text-indigo-800 dark:text-indigo-200 bg-white dark:bg-gray-800">
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  <span>
                    {sortBy === 'newest' && 'Newest First'}
                    {sortBy === 'oldest' && 'Oldest First'}
                    {sortBy === 'course' && 'Course Name'}
                  </span>
                </div>
              </SelectTrigger>
              <SelectContent className="rounded-lg border-indigo-200 dark:border-gray-600 bg-white dark:bg-gray-800">
                <SelectItem value="newest" className="hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-md text-indigo-800 dark:text-indigo-200">Newest First</SelectItem>
                <SelectItem value="oldest" className="hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-md text-indigo-800 dark:text-indigo-200">Oldest First</SelectItem>
                <SelectItem value="course" className="hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-md text-indigo-800 dark:text-indigo-200">Course Name</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Certificates Grid */}
        {filteredAndSortedCertificates.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md border-2 border-indigo-100/50 dark:border-gray-700">
            <p className="text-indigo-600/80 dark:text-indigo-300/80 mb-4">No certificates match your search criteria</p>
            <Button 
              variant="outline" 
              className="rounded-lg px-6 py-3 border-indigo-300 dark:border-gray-600 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-gray-700 hover:border-indigo-400 dark:hover:border-gray-500"
              onClick={() => {
                setSearchTerm('');
                setSortBy('newest');
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedCertificates.map((cert) => (
              <Card key={cert._id} className="hover:shadow-lg transition-all border-2 border-indigo-100/50 dark:border-gray-700 rounded-xl overflow-hidden flex flex-col h-full bg-gradient-to-b from-white to-indigo-50/30 hover:to-indigo-50/50 dark:from-gray-800 dark:to-gray-700/80 dark:hover:to-gray-700">
                <CardHeader className="pb-3 border-b border-indigo-100/50 dark:border-gray-700">
                  <h2 className="text-xl font-semibold text-indigo-900 dark:text-indigo-100 line-clamp-2">{cert.courseTitle}</h2>
                  <div className="flex items-center gap-1 text-sm text-indigo-600/90 dark:text-indigo-300/90">
                    <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                    <span>Verified Certificate</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 py-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600 flex items-center justify-center text-white font-medium shadow-sm">
                      {cert.userName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-indigo-900 dark:text-indigo-100">{cert.userName}</p>
                      <p className="text-sm text-indigo-600/80 dark:text-indigo-300/80 flex items-center gap-1">
                        <CalendarDays className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                        Issued: {new Date(cert.issuedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between border-t border-indigo-100/50 dark:border-gray-700 pt-4 pb-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleVerify(cert)}
                    className="flex-1 mr-2 rounded-lg h-10 hover:bg-indigo-50 dark:hover:bg-gray-700 border-indigo-300 dark:border-gray-600 text-indigo-600 dark:text-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-200"
                  >
                    <QrCode className="h-4 w-4 mr-2 text-indigo-500 dark:text-indigo-400" />
                    Verify
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => handleDownload(cert._id)}
                    className="flex-1 rounded-lg h-10 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 dark:from-indigo-700 dark:to-purple-700 dark:hover:from-indigo-800 dark:hover:to-purple-800 text-white shadow-sm"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* QR Verification Modal */}
        <Dialog open={showQrModal} onOpenChange={setShowQrModal}>
          <DialogContent className="sm:max-w-md rounded-xl border-2 border-indigo-100 dark:border-gray-700 bg-gradient-to-b from-white to-indigo-50/30 dark:from-gray-800 dark:to-gray-700/80">
            <DialogHeader>
              <DialogTitle className="text-indigo-800 dark:text-indigo-200">Verify Certificate</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center space-y-6 py-4">
              {selectedCertificate && (
                <>
                  <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border-2 border-indigo-100 dark:border-gray-700 shadow-sm">
                    <QRCodeSVG 
                      value={`${window.location.origin}/verify/${selectedCertificate.verificationCode}`}
                      size={200}
                      level="H"
                      includeMargin={true}
                      fgColor="#4f46e5" // indigo-600
                      bgColor="transparent"
                    />
                  </div>
                  <div className="text-center space-y-2">
                    <p className="font-medium text-lg text-indigo-900 dark:text-indigo-100">{selectedCertificate.courseTitle}</p>
                    <p className="text-indigo-700 dark:text-indigo-300">
                      Issued to: {selectedCertificate.userName}
                    </p>
                    <p className="text-sm text-indigo-600/80 dark:text-indigo-300/80 flex items-center justify-center gap-1">
                      <CalendarDays className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                      {new Date(selectedCertificate.issuedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className="bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 text-emerald-800 dark:text-emerald-200 px-4 py-1.5 border border-emerald-200 dark:border-emerald-800/50 rounded-full shadow-sm">
                    <CheckCircle className="h-4 w-4 mr-1.5 text-emerald-600 dark:text-emerald-400" />
                    Valid Certificate
                  </Badge>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default MyCertificates;