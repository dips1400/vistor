import { useState } from 'react';
import {
  Settings,
  Users,
  Building2,
  Shield,
  UserX,
  Plus,
  Edit,
  Trash2,
  Search,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

type Department = {
  id: string;
  name: string;
  head: string;
  staffCount: number;
  active: boolean;
};

type SecurityStaff = {
  id: string;
  name: string;
  role: string;
  station: string;
  status: 'active' | 'inactive';
};

type BlacklistEntry = {
  id: string;
  name: string;
  reason: string;
  addedDate: string;
  addedBy: string;
};

const mockDepartments: Department[] = [
  { id: 'DEP-001', name: 'Administration', head: 'Jane Smith', staffCount: 25, active: true },
  { id: 'DEP-002', name: 'Finance', head: 'Robert Johnson', staffCount: 18, active: true },
  { id: 'DEP-003', name: 'Public Works', head: 'Emily Davis', staffCount: 32, active: true },
  { id: 'DEP-004', name: 'Health Services', head: 'Dr. Anderson', staffCount: 22, active: true },
  { id: 'DEP-005', name: 'Legal', head: 'Attorney Martinez', staffCount: 12, active: true },
];

const mockSecurity: SecurityStaff[] = [
  { id: 'SEC-001', name: 'Officer John Cruz', role: 'Security Guard', station: 'Main Gate', status: 'active' },
  { id: 'SEC-002', name: 'Officer Maria Santos', role: 'Security Guard', station: 'East Gate', status: 'active' },
  { id: 'SEC-003', name: 'Supervisor Tom Reyes', role: 'Security Supervisor', station: 'Control Room', status: 'active' },
  { id: 'SEC-004', name: 'Officer Lisa Gonzales', role: 'Security Guard', station: 'West Gate', status: 'inactive' },
];

const mockBlacklist: BlacklistEntry[] = [
  {
    id: 'BL-001',
    name: 'Suspicious Person A',
    reason: 'Multiple security violations',
    addedDate: '2026-05-20',
    addedBy: 'Security Admin'
  },
  {
    id: 'BL-002',
    name: 'John Banned',
    reason: 'Unauthorized access attempt',
    addedDate: '2026-05-15',
    addedBy: 'Security Supervisor'
  },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'departments' | 'security' | 'blacklist' | 'settings'>('departments');
  const [departments] = useState(mockDepartments);
  const [security] = useState(mockSecurity);
  const [blacklist, setBlacklist] = useState(mockBlacklist);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Admin Management</h2>
            <p className="text-blue-100">System configuration and security settings</p>
          </div>
          <Settings className="w-12 h-12 opacity-50" />
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex gap-4 p-2">
            <button
              onClick={() => setActiveTab('departments')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'departments'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Building2 className="w-5 h-5" />
              Departments
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'security'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Shield className="w-5 h-5" />
              Security Staff
            </button>
            <button
              onClick={() => setActiveTab('blacklist')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'blacklist'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <UserX className="w-5 h-5" />
              Blacklist
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'settings'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Settings className="w-5 h-5" />
              System Settings
            </button>
          </nav>
        </div>

        <div className="p-6">
          {/* Departments Tab */}
          {activeTab === 'departments' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 max-w-md relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search departments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="w-5 h-5" />
                  Add Department
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Head</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Staff Count</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {departments.map((dept) => (
                      <tr key={dept.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{dept.name}</div>
                          <div className="text-sm text-gray-500">{dept.id}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{dept.head}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{dept.staffCount} members</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                            dept.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {dept.active ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                            {dept.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Security Staff Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 max-w-md relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search security staff..."
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="w-5 h-5" />
                  Add Staff
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {security.map((staff) => (
                  <div key={staff.id} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          staff.status === 'active' ? 'bg-green-100' : 'bg-gray-200'
                        }`}>
                          <Shield className={`w-6 h-6 ${
                            staff.status === 'active' ? 'text-green-600' : 'text-gray-500'
                          }`} />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{staff.name}</h4>
                          <p className="text-sm text-gray-500">{staff.id}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        staff.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {staff.status}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Role:</span>
                        <span className="font-medium text-gray-900">{staff.role}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Station:</span>
                        <span className="font-medium text-gray-900">{staff.station}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                        Edit
                      </button>
                      <button className="px-3 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Blacklist Tab */}
          {activeTab === 'blacklist' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 max-w-md relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search blacklist..."
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors">
                  <Plus className="w-5 h-5" />
                  Add to Blacklist
                </button>
              </div>

              <div className="space-y-3">
                {blacklist.map((entry) => (
                  <div key={entry.id} className="bg-red-50 border border-red-200 rounded-xl p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <UserX className="w-5 h-5 text-red-600" />
                          <h4 className="font-bold text-gray-900">{entry.name}</h4>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          <span className="font-medium">Reason:</span> {entry.reason}
                        </p>
                        <div className="flex gap-6 text-sm text-gray-500">
                          <div>
                            <span className="font-medium">Added:</span> {entry.addedDate}
                          </div>
                          <div>
                            <span className="font-medium">By:</span> {entry.addedBy}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => setBlacklist(blacklist.filter(b => b.id !== entry.id))}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}

                {blacklist.length === 0 && (
                  <div className="text-center py-12">
                    <UserX className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No entries in blacklist</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* System Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">General Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">Auto-approve visitors</h4>
                      <p className="text-sm text-gray-500">Automatically approve pre-registered visitors</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">Email notifications</h4>
                      <p className="text-sm text-gray-500">Send email notifications to hosts</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">SMS notifications</h4>
                      <p className="text-sm text-gray-500">Send SMS alerts for visitor arrivals</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">Require photo verification</h4>
                      <p className="text-sm text-gray-500">Mandatory photo upload for all visitors</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pass validity duration (hours)
                    </label>
                    <input
                      type="number"
                      defaultValue="8"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum visitors per day
                    </label>
                    <input
                      type="number"
                      defaultValue="500"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6">
                <button className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
