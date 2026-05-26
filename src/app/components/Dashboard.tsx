import {
  Users,
  UserCheck,
  UserX,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  QrCode,
  Activity
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const stats = [
  {
    label: 'Total Visitors Today',
    value: '156',
    change: '+12%',
    icon: Users,
    color: 'blue',
    trend: 'up'
  },
  {
    label: 'Active Inside',
    value: '42',
    change: '-3',
    icon: UserCheck,
    color: 'green',
    trend: 'down'
  },
  {
    label: 'Checked Out',
    value: '114',
    change: '+15',
    icon: UserX,
    color: 'gray',
    trend: 'up'
  },
  {
    label: 'Pending Approvals',
    value: '8',
    change: '+2',
    icon: Clock,
    color: 'orange',
    trend: 'up'
  },
];

const visitorData = [
  { time: '09:00', visitors: 12 },
  { time: '10:00', visitors: 28 },
  { time: '11:00', visitors: 35 },
  { time: '12:00', visitors: 22 },
  { time: '13:00', visitors: 18 },
  { time: '14:00', visitors: 31 },
  { time: '15:00', visitors: 25 },
  { time: '16:00', visitors: 19 },
];

const departmentData = [
  { name: 'Administration', value: 45, color: '#3B82F6' },
  { name: 'Finance', value: 28, color: '#10B981' },
  { name: 'Public Works', value: 32, color: '#F59E0B' },
  { name: 'Health Services', value: 25, color: '#EF4444' },
  { name: 'Legal', value: 26, color: '#8B5CF6' },
];

const recentVisitors = [
  { id: 'VIS-1234', name: 'John Doe', purpose: 'Business Permit', dept: 'Administration', time: '14:23', status: 'Inside' },
  { id: 'VIS-1235', name: 'Sarah Smith', purpose: 'Tax Payment', dept: 'Finance', time: '14:18', status: 'Inside' },
  { id: 'VIS-1236', name: 'Mike Johnson', purpose: 'Building Permit', dept: 'Public Works', time: '14:05', status: 'Checked Out' },
  { id: 'VIS-1237', name: 'Emily Davis', purpose: 'Health Certificate', dept: 'Health Services', time: '13:58', status: 'Inside' },
  { id: 'VIS-1238', name: 'Robert Wilson', purpose: 'Legal Consultation', dept: 'Legal', time: '13:45', status: 'Checked Out' },
];

const pendingApprovals = [
  { id: 'VIS-1240', name: 'Anna Taylor', purpose: 'Meeting with Mayor', dept: 'Administration', time: '2 min ago' },
  { id: 'VIS-1241', name: 'James Brown', purpose: 'Document Submission', dept: 'Finance', time: '5 min ago' },
  { id: 'VIS-1242', name: 'Lisa Martinez', purpose: 'Project Proposal', dept: 'Public Works', time: '8 min ago' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colors = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            gray: 'bg-gray-100 text-gray-600',
            orange: 'bg-orange-100 text-orange-600',
          };
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className={`w-4 h-4 ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} />
                    <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500">vs yesterday</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${colors[stat.color as keyof typeof colors]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visitor Traffic Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Visitor Traffic</h3>
              <p className="text-sm text-gray-500">Hourly breakdown for today</p>
            </div>
            <Activity className="w-5 h-5 text-blue-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={visitorData}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area type="monotone" dataKey="visitors" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">By Department</h3>
              <p className="text-sm text-gray-500">Today's distribution</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {departmentData.map((dept) => (
              <div key={dept.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                  <span className="text-gray-600">{dept.name}</span>
                </div>
                <span className="font-medium text-gray-900">{dept.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Pending Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Visitors */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Recent Visitor Activity</h3>
                <p className="text-sm text-gray-500">Latest check-ins and check-outs</p>
              </div>
              <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                View All
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Visitor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentVisitors.map((visitor) => (
                  <tr key={visitor.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">{visitor.name}</div>
                        <div className="text-sm text-gray-500">{visitor.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{visitor.purpose}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{visitor.dept}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{visitor.time}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        visitor.status === 'Inside'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {visitor.status === 'Inside' ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <UserX className="w-3 h-3" />
                        )}
                        {visitor.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Pending Approvals</h3>
                <p className="text-sm text-gray-500">Requires host confirmation</p>
              </div>
              <div className="bg-orange-100 text-orange-600 px-2.5 py-1 rounded-full text-xs font-medium">
                {pendingApprovals.length}
              </div>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {pendingApprovals.map((approval) => (
              <div key={approval.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{approval.name}</h4>
                    <p className="text-sm text-gray-500">{approval.id}</p>
                  </div>
                  <span className="text-xs text-gray-400">{approval.time}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{approval.purpose}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-gray-500">{approval.dept}</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
                    Approve
                  </button>
                  <button className="flex-1 px-3 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors">
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Quick Actions</h3>
            <p className="text-blue-100">Streamline your visitor management workflow</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors shadow-lg">
              <Users className="w-5 h-5" />
              Register Visitor
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-400 transition-colors">
              <QrCode className="w-5 h-5" />
              Scan QR Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
