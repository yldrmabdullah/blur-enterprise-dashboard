import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { requestSampleRequest } from './requests/sample-requests';
import Enterprises from './routes/Enterprises';

function App() {
    const [sampleResponse, setSampleResponse] = useState('');

    useEffect(() => {
        requestSampleRequest({ message: "Ping" })
            .then((data) => {
                setSampleResponse(data.user_message);
            })
            .catch((error) => {
                console.error(error.status, error.message);
            })
    }, [])

    return (
        <Router>
            <Routes>
                <Route path="/" element={
                    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                        {/* Header */}
                        <header className="bg-white shadow-sm border-b border-gray-200">
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <div className="flex justify-between items-center py-6">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h1 className="text-2xl font-bold text-gray-900">Enterprise Manager</h1>
                                            <p className="text-sm text-gray-600">Professional Business Management System</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <span className="text-sm text-gray-500">v1.0.0</span>
                                    </div>
                                </div>
                            </div>
                        </header>

                        {/* Main Content */}
                        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                            {/* Hero Section */}
                            <div className="text-center mb-16">
                                <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                    <span className="block">Modern</span>
                                    <span className="block text-blue-600">Enterprise Management</span>
                                </h2>
                                <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                                    Streamline your business operations with our comprehensive enterprise management solution. 
                                    Manage companies, track finances, and maintain compliance with ease.
                                </p>
                            </div>

                            {/* Features Grid */}
                            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
                                <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Company Management</h3>
                                    <p className="text-gray-600">Create, update, and manage company profiles with comprehensive information tracking.</p>
                                </div>

                                <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Financial Tracking</h3>
                                    <p className="text-gray-600">Monitor company balances and financial status with real-time updates and reporting.</p>
                                </div>

                                <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Compliance & Verification</h3>
                                    <p className="text-gray-600">Ensure regulatory compliance with tax information and verification systems.</p>
                                </div>
                            </div>

                            {/* CTA Section */}
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-center">
                                <h3 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h3>
                                <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                                    Access our comprehensive enterprise management dashboard to start managing your business operations efficiently.
                                </p>
                                <Link 
                                    to="/enterprises" 
                                    className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-blue-600 bg-white hover:bg-gray-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                    </svg>
                                    Access Dashboard
                                </Link>
                            </div>

                            {/* API Status */}
                            {sampleResponse && (
                                <div className="mt-8 text-center">
                                    <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full">
                                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        API Status: <strong className="ml-1">{sampleResponse}</strong>
                                    </div>
                                </div>
                            )}
                        </main>

                        {/* Footer */}
                        <footer className="bg-gray-50 border-t border-gray-200 mt-20">
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                                <div className="text-center text-gray-500 text-sm">
                                    <p>&copy; 2024 Enterprise Manager. Built with React & .NET</p>
                                </div>
                            </div>
                        </footer>
                    </div>
                } />
                
                <Route path="/enterprises" element={<Enterprises />} />
            </Routes>
        </Router>
    )
}

export default App
