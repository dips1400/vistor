import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Calendar,
  Clock,
  User,
  Building2,
  CheckCircle,
  XCircle,
  FileText
} from 'lucide-react';

type VisitorRecord = {
  id: string;
  name: string;
  mobile: string;
  email: string;
  idProof: string;
  department: string;
  personToMeet: string;
  purpose: string;
  checkIn: string;
  checkOut: string | null;
  date: string;
  status: 'completed' | 'active' | 'cancelled';
};

const mockRecords: VisitorRecord[] = [
  {
    id: 'VIS-1234',
    name: 'John Doe',
    mobile: '+63 912 345 6789',
    email: 'john.doe@email.com',
    idProof: 'National ID - 1234-5678-9012',
    department: 'Administration',
    personToMeet: 'Jane Smith',
    purpose: 'Business Permit Application',
    checkIn: '09:30 AM',
    checkOut: '11:45 AM',
    date: '2026-05-26',
    status: 'completed'
  },
  {
    id: 'VIS-1235',
    name: 'Sarah Smith',
    mobile: '+63 923 456 7890',
    email: 'sarah.smith@email.com',
    idProof: 'Driver\'s License - DL-987654',
    department: 'Finance',
    personToMeet: 'Robert Johnson',
    purpose: 'Tax Payment and Clearance',
    checkIn: '10:15 AM',
    checkOut: null,
    date: '2026-05-26',
    status: 'active'
  },
  {
    id: 'VIS-1236',
    name: 'Mike Johnson',
    mobile: '+63 934 567 8901',
    email: 'mike.j@email.com',
    idProof: 'Passport - P1234567',
    department: 'Public Works',
    personToMeet: 'Emily Davis',
    purpose: 'Building Permit Consultation',
    checkIn: '08:45 AM',
    checkOut: '10:30 AM',
    date: '2026-05-26',
    status: 'completed'
  },
  {
    id: 'VIS-1237',
    name: 'Emily Davis',
    mobile: '+63 945 678 9012',
    email: 'emily.davis@email.com',
    idProof: 'SSS ID - 33-1234567-8',
    department: 'Health Services',
    personToMeet: 'Dr. Anderson',
    purpose: 'Health Certificate Renewal',
    checkIn: '11:20 AM',
    checkOut: '12:05 PM',
    date: '2026-05-26',
    status: 'completed'
  },
  {
    id: 'VIS-1238',
    name: 'Robert Wilson',
    mobile: '+63 956 789 0123',
    email: 'r.wilson@email.com',
    idProof: 'UMID - 1234-5678901-2',
    department: 'Legal',
    personToMeet: 'Attorney Martinez',
    purpose: 'Legal Consultation',
    checkIn: '02:30 PM',
    checkOut: '04:15 PM',
    date: '2026-05-25',
    status: 'completed'
  },
  {
    id: 'VIS-1239',
    name: 'Anna Taylor',
    mobile: '+63 967 890 1234',
    email: 'anna.t@email.com',
    idProof: 'National ID - 9876-5432-1098',
    department: 'Planning & Development',
    personToMeet: 'City Planner Brown',
    purpose: 'Zoning Inquiry',
    checkIn: '01:00 PM',
    checkOut: '02:45 PM',
    date: '2026-05-25',
    status: 'completed'
  },
];

export default function History() {
  const [records, setRecords] = useState(mockRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'active'>('all');
  const [filterDate, setFilterDate] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<VisitorRecord | null>(null);

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    const matchesDate = !filterDate || record.date === filterDate;
    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleExport = () => {
    alert('Exporting visitor records to Excel...');
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Visitors</p>
              <h3 className="text-3xl font-bold text-gray-900">{records.length}</h3>
            </div>
            <User className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Currently Inside</p>
              <h3 className="text-3xl font-bold text-green-600">
                {records.filter(r => r.status === 'active').length}
              </h3>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Completed Today</p>
              <h3 className="text-3xl font-bold text-blue-600">
                {records.filter(r => r.status === 'completed' && r.date === '2026-05-26').length}
              </h3>
            </div>
            <XCircle className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Avg Visit Time</p>
              <h3 className="text-3xl font-bold text-gray-900">1.8h</h3>
            </div>
            <Clock className="w-8 h-8 text-gray-600" />
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, ID, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Records Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Visitor ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Purpose
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check In
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check Out
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{record.id}</div>
                    <div className="text-sm text-gray-500">{record.date}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{record.name}</div>
                    <div className="text-sm text-gray-500">{record.mobile}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{record.department}</div>
                    <div className="text-sm text-gray-500">{record.personToMeet}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate">
                      {record.purpose}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.checkIn}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.checkOut || <span className="text-gray-400">-</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      record.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : record.status === 'completed'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {record.status === 'active' && <CheckCircle className="w-3 h-3" />}
                      {record.status === 'completed' && <XCircle className="w-3 h-3" />}
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredRecords.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No records found</p>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">Visitor Details</h3>
                  <p className="text-blue-100">{selectedRecord.id}</p>
                </div>
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="p-2 hover:bg-blue-600 rounded-lg transition-colors"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Personal Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Name:</span>
                    <p className="font-medium text-gray-900">{selectedRecord.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Mobile:</span>
                    <p className="font-medium text-gray-900">{selectedRecord.mobile}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Email:</span>
                    <p className="font-medium text-gray-900">{selectedRecord.email}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">ID Proof:</span>
                    <p className="font-medium text-gray-900">{selectedRecord.idProof}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-medium text-gray-900 mb-3">Visit Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Department:</span>
                    <p className="font-medium text-gray-900">{selectedRecord.department}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Person to Meet:</span>
                    <p className="font-medium text-gray-900">{selectedRecord.personToMeet}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Purpose:</span>
                    <p className="font-medium text-gray-900">{selectedRecord.purpose}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-medium text-gray-900 mb-3">Visit Timeline</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Check In</p>
                      <p className="text-sm text-gray-500">{selectedRecord.date} at {selectedRecord.checkIn}</p>
                    </div>
                  </div>
                  {selectedRecord.checkOut && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <XCircle className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Check Out</p>
                        <p className="text-sm text-gray-500">{selectedRecord.date} at {selectedRecord.checkOut}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
