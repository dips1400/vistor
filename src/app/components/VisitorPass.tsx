import { QRCodeSVG } from 'qrcode.react';
import { Download, Printer, Share2, CheckCircle, Shield, MapPin, Calendar, Clock, User, Building2 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';

export default function VisitorPass() {
  const location = useLocation();
  const navigate = useNavigate();
  const visitorData = location.state?.visitorData || {
    name: 'John Doe',
    mobile: '+63 912 345 6789',
    department: 'Administration',
    personToMeet: 'Jane Smith',
    visitDate: '2026-05-26',
    visitTime: '14:30',
    purpose: 'Business Permit Application'
  };

  const passId = `VIS-${Date.now().toString().slice(-6)}`;
  const qrData = JSON.stringify({
    id: passId,
    name: visitorData.name,
    mobile: visitorData.mobile,
    department: visitorData.department,
    date: visitorData.visitDate,
    time: visitorData.visitTime
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert('Pass downloaded as PDF');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Success Banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6 flex items-center gap-4">
        <div className="bg-green-100 p-3 rounded-full">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-green-900">Visitor Pass Generated Successfully!</h3>
          <p className="text-green-700">The visitor can now use this QR code for entry and exit.</p>
        </div>
      </div>

      {/* Digital Pass Card */}
      <div className="bg-white rounded-xl shadow-xl border-2 border-gray-200 overflow-hidden">
        {/* Pass Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Shield className="w-12 h-12" />
              <div>
                <h2 className="text-2xl font-bold">Municipal Office</h2>
                <p className="text-blue-100">Visitor Pass</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-100">Pass ID</div>
              <div className="text-xl font-bold">{passId}</div>
            </div>
          </div>
        </div>

        {/* Pass Body */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Visitor Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-4">VISITOR INFORMATION</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Full Name</div>
                      <div className="font-medium text-gray-900 text-lg">{visitorData.name}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Department</div>
                      <div className="font-medium text-gray-900">{visitorData.department}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Meeting With</div>
                      <div className="font-medium text-gray-900">{visitorData.personToMeet}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-sm font-medium text-gray-500 mb-4">VISIT DETAILS</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Visit Date</div>
                      <div className="font-medium text-gray-900">
                        {new Date(visitorData.visitDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Visit Time</div>
                      <div className="font-medium text-gray-900">{visitorData.visitTime}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Purpose</div>
                      <div className="font-medium text-gray-900">{visitorData.purpose}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-6 rounded-2xl border-4 border-blue-600 shadow-lg">
                <QRCodeSVG
                  value={qrData}
                  size={240}
                  level="H"
                  includeMargin={true}
                />
              </div>
              <div className="mt-6 text-center">
                <p className="font-medium text-gray-900 mb-1">Scan this code at the gate</p>
                <p className="text-sm text-gray-500">Valid for the scheduled visit date only</p>
              </div>
            </div>
          </div>

          {/* Validity Badge */}
          <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center justify-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">This pass is currently VALID</span>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-6 p-6 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-3">Important Instructions:</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>Present this QR code at the security gate for scanning</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>Carry a valid photo ID for verification</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>Scan the same QR code when exiting the premises</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>This pass is non-transferable and valid only for the specified date</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap gap-4">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          <Download className="w-5 h-5" />
          Download PDF
        </button>
        <button
          onClick={handlePrint}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Printer className="w-5 h-5" />
          Print Pass
        </button>
        <button
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Share2 className="w-5 h-5" />
          Share
        </button>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-blue-600 hover:text-blue-700 font-medium"
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
}
