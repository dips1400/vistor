import { useState } from 'react';
import { Bell, Check, X, User, Building2, Clock, MessageSquare } from 'lucide-react';

type Notification = {
  id: string;
  type: 'approval' | 'checkin' | 'checkout' | 'alert';
  visitorName: string;
  visitorId: string;
  department: string;
  personToMeet: string;
  purpose: string;
  time: string;
  status: 'pending' | 'approved' | 'rejected';
  message?: string;
};

const mockNotifications: Notification[] = [
  {
    id: 'NOT-001',
    type: 'approval',
    visitorName: 'Anna Taylor',
    visitorId: 'VIS-1240',
    department: 'Administration',
    personToMeet: 'Mayor Rodriguez',
    purpose: 'Meeting with Mayor regarding community project',
    time: '2 min ago',
    status: 'pending'
  },
  {
    id: 'NOT-002',
    type: 'approval',
    visitorName: 'James Brown',
    visitorId: 'VIS-1241',
    department: 'Finance',
    personToMeet: 'Finance Director Smith',
    purpose: 'Document submission for tax clearance',
    time: '5 min ago',
    status: 'pending'
  },
  {
    id: 'NOT-003',
    type: 'checkin',
    visitorName: 'Lisa Martinez',
    visitorId: 'VIS-1235',
    department: 'Public Works',
    personToMeet: 'Engineer Davis',
    purpose: 'Building permit application',
    time: '8 min ago',
    status: 'approved'
  },
  {
    id: 'NOT-004',
    type: 'approval',
    visitorName: 'Robert Wilson',
    visitorId: 'VIS-1242',
    department: 'Legal',
    personToMeet: 'Legal Counsel Johnson',
    purpose: 'Legal consultation on property dispute',
    time: '12 min ago',
    status: 'pending'
  },
  {
    id: 'NOT-005',
    type: 'checkout',
    visitorName: 'Michael Chen',
    visitorId: 'VIS-1230',
    department: 'Health Services',
    personToMeet: 'Dr. Anderson',
    purpose: 'Health certificate renewal',
    time: '15 min ago',
    status: 'approved'
  },
  {
    id: 'NOT-006',
    type: 'alert',
    visitorName: 'System Alert',
    visitorId: 'SYS-001',
    department: 'Security',
    personToMeet: 'Security Team',
    purpose: 'Multiple failed QR scan attempts detected',
    time: '20 min ago',
    status: 'pending',
    message: 'Visitor VIS-1238 attempted 3 failed scans at Gate 2'
  },
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');

  const handleApprove = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, status: 'approved' as const } : n
    ));
  };

  const handleReject = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, status: 'rejected' as const } : n
    ));
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'all') return true;
    return n.status === filter;
  });

  const pendingCount = notifications.filter(n => n.status === 'pending').length;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Notifications</p>
              <h3 className="text-3xl font-bold text-gray-900">{notifications.length}</h3>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Bell className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Pending Approval</p>
              <h3 className="text-3xl font-bold text-orange-600">{pendingCount}</h3>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Approved Today</p>
              <h3 className="text-3xl font-bold text-green-600">
                {notifications.filter(n => n.status === 'approved').length}
              </h3>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Check className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Host Notifications</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'pending'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setFilter('approved')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'approved'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Approved ({notifications.filter(n => n.status === 'approved').length})
              </button>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="divide-y divide-gray-100">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-6 transition-colors ${
                notification.status === 'pending' ? 'bg-orange-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-3 rounded-lg flex-shrink-0 ${
                  notification.type === 'approval' ? 'bg-blue-100' :
                  notification.type === 'checkin' ? 'bg-green-100' :
                  notification.type === 'checkout' ? 'bg-gray-100' :
                  'bg-red-100'
                }`}>
                  {notification.type === 'approval' && <Bell className="w-6 h-6 text-blue-600" />}
                  {notification.type === 'checkin' && <Check className="w-6 h-6 text-green-600" />}
                  {notification.type === 'checkout' && <X className="w-6 h-6 text-gray-600" />}
                  {notification.type === 'alert' && <MessageSquare className="w-6 h-6 text-red-600" />}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{notification.visitorName}</h3>
                      <p className="text-sm text-gray-500">{notification.visitorId} • {notification.time}</p>
                    </div>
                    {notification.status === 'pending' && (
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">
                        Pending
                      </span>
                    )}
                    {notification.status === 'approved' && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        Approved
                      </span>
                    )}
                    {notification.status === 'rejected' && (
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                        Rejected
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Building2 className="w-4 h-4 text-blue-600" />
                      <span>{notification.department}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4 text-blue-600" />
                      <span>Meeting: {notification.personToMeet}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-4">
                    <span className="font-medium">Purpose:</span> {notification.purpose}
                  </p>

                  {notification.message && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-700">
                        <span className="font-medium">Alert:</span> {notification.message}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {notification.status === 'pending' && notification.type === 'approval' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleApprove(notification.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        Approve Visit
                      </button>
                      <button
                        onClick={() => handleReject(notification.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Reject
                      </button>
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
                        View Details
                      </button>
                    </div>
                  )}

                  {notification.status === 'approved' && (
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <Check className="w-4 h-4" />
                      <span className="font-medium">You approved this visit request</span>
                    </div>
                  )}

                  {notification.status === 'rejected' && (
                    <div className="flex items-center gap-2 text-sm text-red-600">
                      <X className="w-4 h-4" />
                      <span className="font-medium">You rejected this visit request</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="p-12 text-center">
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No notifications found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
