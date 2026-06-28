import { useState, useEffect } from 'react';
import {
  Users,
  UserCheck,
  DollarSign,
  ShoppingBag,
  Package,
  Eye,
  TrendingUp,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import toast from 'react-hot-toast';
import StatCard from '../components/StatCard';
import { dashboardAPI, analyticsAPI, ordersAPI } from '../services/api';
import StatusBadge from '../components/StatusBadge';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [visitorsData, setVisitorsData] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, revenueRes, ordersAnalyticsRes, ordersRes] = await Promise.all([
          dashboardAPI.getStats(),
          analyticsAPI.getRevenue(),
          analyticsAPI.getOrders(),
          ordersAPI.getAll({ limit: 5, page: 1 }),
        ]);
        setStats(statsRes.data.stats);
        setRevenueData(revenueRes.data.data);
        setVisitorsData(ordersAnalyticsRes.data.data.visitors);
        setRecentOrders(ordersRes.data.data);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Welcome back, here's what's happening today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={stats.totalUsers} icon={Users} color="blue" trend={4.2} />
        <StatCard title="Active Users" value={stats.activeUsers} icon={UserCheck} color="green" trend={2.1} />
        <StatCard title="Revenue" value={`$${stats.revenue.toLocaleString()}`} icon={DollarSign} color="purple" trend={8.5} />
        <StatCard title="Orders" value={stats.orders} icon={ShoppingBag} color="orange" trend={-1.3} />
        <StatCard title="Products" value={stats.products} icon={Package} color="teal" />
        <StatCard title="Visitors" value={stats.visitors.toLocaleString()} icon={Eye} color="pink" trend={5.7} />
        <StatCard title="Conversion Rate" value={`${stats.conversionRate}%`} icon={TrendingUp} color="red" trend={1.1} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">
            Revenue Overview
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-100 dark:text-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">
            Visitors Trend
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={visitorsData}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="text-slate-100 dark:text-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Area type="monotone" dataKey="visitors" stroke="#8b5cf6" fill="url(#colorVisitors)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">
          Monthly Sales
        </h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" className="text-slate-100 dark:text-slate-700" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">
            Recent Orders
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700">
                <th className="py-2 pr-4 font-medium">Order ID</th>
                <th className="py-2 pr-4 font-medium">Customer</th>
                <th className="py-2 pr-4 font-medium">Product</th>
                <th className="py-2 pr-4 font-medium">Amount</th>
                <th className="py-2 pr-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order._id} className="border-b border-slate-50 dark:border-slate-700/50">
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 font-mono text-xs">
                    {order._id.slice(-8).toUpperCase()}
                  </td>
                  <td className="py-3 pr-4 text-slate-700 dark:text-slate-200">{order.customer}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{order.product}</td>
                  <td className="py-3 pr-4 text-slate-700 dark:text-slate-200">${order.amount.toFixed(2)}</td>
                  <td className="py-3 pr-4"><StatusBadge status={order.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
