import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Free to use — No credit card required
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
          Take Control of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
            Your Finances
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
          Track your spending, set budgets, and reach your financial goals — all
          in one simple, beautiful app.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/register"
            className="w-full sm:w-auto px-8 py-3 text-base font-medium text-white bg-gray-900 dark:bg-white dark:text-gray-900 rounded-full hover:bg-gray-800 dark:hover:bg-gray-100 transition-all hover:scale-105"
          >
            Get Started — It's Free
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-3 text-base font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            I already have an account →
          </Link>
        </div>

        {/* Hero Image/Preview */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-gray-900 to-transparent z-10 pointer-events-none h-32 bottom-0 top-auto"></div>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden">
            <div className="bg-gray-200 dark:bg-gray-700 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  app.financetracker.com
                </span>
              </div>
            </div>
            <div className="p-6 bg-gray-50 dark:bg-gray-900">
              {/* Mock Dashboard */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Income
                  </p>
                  <p className="text-lg font-bold text-green-600">$4,250</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Expenses
                  </p>
                  <p className="text-lg font-bold text-red-500">$2,847</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Balance
                  </p>
                  <p className="text-lg font-bold text-blue-600">$1,403</p>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 h-32 flex items-center justify-center">
                <div className="flex gap-2 items-end">
                  <div className="w-8 h-16 bg-blue-200 dark:bg-blue-800 rounded"></div>
                  <div className="w-8 h-24 bg-blue-300 dark:bg-blue-700 rounded"></div>
                  <div className="w-8 h-20 bg-blue-400 dark:bg-blue-600 rounded"></div>
                  <div className="w-8 h-28 bg-blue-500 rounded"></div>
                  <div className="w-8 h-12 bg-blue-200 dark:bg-blue-800 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
