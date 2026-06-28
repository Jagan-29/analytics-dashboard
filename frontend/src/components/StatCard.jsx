const colorMap = {
  blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  green: 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  purple: 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  orange: 'bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  pink: 'bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
  teal: 'bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400',
  red: 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400',
};

const StatCard = ({ title, value, icon: Icon, color = 'blue', trend }) => {
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="text-2xl font-bold mt-1.5 text-slate-800 dark:text-slate-100">
            {value}
          </p>
          {trend !== undefined && (
            <p
              className={`text-xs font-medium mt-2 ${
                trend >= 0 ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% vs last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${colorMap[color]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
