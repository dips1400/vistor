import { useState } from 'react';
import { QrCode, Camera, CheckCircle, XCircle, AlertTriangle, User, Building2, Calendar, Clock } from 'lucide-react';

type ScanStatus = 'idle' | 'scanning' | 'success' | 'error' | 'expired';

const mockVisitorData = {
  id: 'VIS-123456',
  name: 'John Doe',
  mobile: '+63 912 345 6789',
  department: 'Administration',
  personToMeet: 'Jane Smith',
  visitDate: '2026-05-26',
  visitTime: '14:30',
  purpose: 'Business Permit Application',
  checkInTime: null as string | null,
  checkOutTime: null as string | null
};

export default function Scanner() {
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [visitorInfo, setVisitorInfo] = useState<typeof mockVisitorData | null>(null);
  const [action, setAction] = useState<'entry' | 'exit' | null>(null);

  const simulateScan = (type: 'entry' | 'exit', status: 'success' | 'error' | 'expired' = 'success') => {
    setScanStatus('scanning');
    setAction(type);

    setTimeout(() => {
      setScanStatus(status);
      if (status === 'success') {
        setVisitorInfo({
          ...mockVisitorData,
          checkInTime: type === 'entry' ? new Date().toLocaleTimeString() : '14:30:00',
          checkOutTime: type === 'exit' ? new Date().toLocaleTimeString() : null
        });
      } else {
        setVisitorInfo(null);
      }
    }, 1500);
  };

  const resetScanner = () => {
    setScanStatus('idle');
    setVisitorInfo(null);
    setAction(null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Interface */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">QR Code Scanner</h2>
            <p className="text-gray-500">Scan visitor pass for entry or exit</p>
          </div>

          {/* Scanner Display */}
          <div className="relative aspect-square bg-gray-900 rounded-2xl overflow-hidden mb-6">
            {scanStatus === 'idle' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <QrCode className="w-24 h-24 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Position QR code in frame</p>
                </div>
              </div>
            )}

            {scanStatus === 'scanning' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-64 h-64 border-4 border-blue-500 rounded-2xl animate-pulse" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera className="w-16 h-16 text-blue-500 animate-bounce" />
                  </div>
                </div>
              </div>
            )}

            {scanStatus === 'success' && (
              <div className="absolute inset-0 bg-green-600 flex items-center justify-center">
                <div className="text-center text-white">
                  <CheckCircle className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-2xl font-bold">Verified!</p>
                  <p className="text-green-100">{action === 'entry' ? 'Entry Approved' : 'Exit Recorded'}</p>
                </div>
              </div>
            )}

            {scanStatus === 'error' && (
              <div className="absolute inset-0 bg-red-600 flex items-center justify-center">
                <div className="text-center text-white">
                  <XCircle className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-2xl font-bold">Invalid Pass</p>
                  <p className="text-red-100">Please contact security</p>
                </div>
              </div>
            )}

            {scanStatus === 'expired' && (
              <div className="absolute inset-0 bg-orange-600 flex items-center justify-center">
                <div className="text-center text-white">
                  <AlertTriangle className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-2xl font-bold">Pass Expired</p>
                  <p className="text-orange-100">Not valid for today</p>
                </div>
              </div>
            )}

            {/* Scanning Animation Overlay */}
            {scanStatus === 'scanning' && (
              <div className="absolute inset-x-0 top-1/2 h-1 bg-blue-500 animate-scan" />
            )}
          </div>

          {/* Action Buttons */}
          {scanStatus === 'idle' && (
            <div className="space-y-3">
              <button
                onClick={() => simulateScan('entry', 'success')}
                className="w-full px-6 py-4 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Simulate Entry Scan (Success)
              </button>
              <button
                onClick={() => simulateScan('exit', 'success')}
                className="w-full px-6 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Simulate Exit Scan (Success)
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => simulateScan('entry', 'error')}
                  className="px-4 py-3 bg-red-100 text-red-700 text-sm font-medium rounded-lg hover:bg-red-200 transition-colors"
                >
                  Invalid Scan
                </button>
                <button
                  onClick={() => simulateScan('entry', 'expired')}
                  className="px-4 py-3 bg-orange-100 text-orange-700 text-sm font-medium rounded-lg hover:bg-orange-200 transition-colors"
                >
                  Expired Pass
                </button>
              </div>
            </div>
          )}

          {scanStatus !== 'idle' && (
            <button
              onClick={resetScanner}
              className="w-full px-6 py-4 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors"
            >
              Scan Another Pass
            </button>
          )}
        </div>

        {/* Visitor Information Panel */}
        <div className="space-y-6">
          {/* Current Status */}
          <div className={`rounded-xl shadow-sm border p-6 ${
            scanStatus === 'success' ? 'bg-green-50 border-green-200' :
            scanStatus === 'error' ? 'bg-red-50 border-red-200' :
            scanStatus === 'expired' ? 'bg-orange-50 border-orange-200' :
            'bg-white border-gray-100'
          }`}>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Scan Status</h3>
            {scanStatus === 'idle' && (
              <div className="text-center py-8">
                <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">Ready to scan</p>
              </div>
            )}
            {scanStatus === 'scanning' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-gray-700 font-medium">Scanning QR code...</p>
              </div>
            )}
            {scanStatus === 'success' && visitorInfo && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-green-700">
                  <CheckCircle className="w-6 h-6" />
                  <span className="font-medium text-lg">
                    {action === 'entry' ? 'Entry Approved' : 'Exit Recorded'}
                  </span>
                </div>
                <div className="text-sm text-green-600">
                  Time: {action === 'entry' ? visitorInfo.checkInTime : visitorInfo.checkOutTime}
                </div>
              </div>
            )}
            {scanStatus === 'error' && (
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-red-700">
                  <XCircle className="w-6 h-6" />
                  <span className="font-medium">Invalid QR Code</span>
                </div>
                <p className="text-sm text-red-600">This pass could not be verified. Please contact the front desk.</p>
              </div>
            )}
            {scanStatus === 'expired' && (
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-orange-700">
                  <AlertTriangle className="w-6 h-6" />
                  <span className="font-medium">Pass Expired</span>
                </div>
                <p className="text-sm text-orange-600">This pass is not valid for today's date. Visitor must register again.</p>
              </div>
            )}
          </div>

          {/* Visitor Details */}
          {visitorInfo && scanStatus === 'success' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Visitor Details</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Visitor Name</div>
                    <div className="font-medium text-gray-900">{visitorInfo.name}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <QrCode className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Pass ID</div>
                    <div className="font-medium text-gray-900">{visitorInfo.id}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Department / Meeting With</div>
                    <div className="font-medium text-gray-900">{visitorInfo.department} - {visitorInfo.personToMeet}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Purpose</div>
                    <div className="font-medium text-gray-900">{visitorInfo.purpose}</div>
                  </div>
                </div>
                {visitorInfo.checkInTime && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Check-in Time</div>
                      <div className="font-medium text-gray-900">{visitorInfo.checkInTime}</div>
                    </div>
                  </div>
                )}
                {visitorInfo.checkOutTime && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-600 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-500">Check-out Time</div>
                      <div className="font-medium text-gray-900">{visitorInfo.checkOutTime}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
            <h4 className="font-medium text-blue-900 mb-3">Scanner Instructions</h4>
            <ul className="space-y-2 text-sm text-blue-700">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>Ask visitor to present their QR code pass</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>Position the QR code in the scanning frame</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>Verify visitor ID matches the scanned information</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <span>Grant access on successful verification</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
