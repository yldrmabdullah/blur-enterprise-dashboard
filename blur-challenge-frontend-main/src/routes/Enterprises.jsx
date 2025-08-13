import { useState, useEffect } from 'react';
import { getEnterprises, createEnterprise, toggleEnterpriseStatus, deleteEnterprise } from '../requests/enterprise-requests';
import CreateEnterpriseModal from '../components/CreateEnterpriseModal';
import EnterpriseDetailModal from '../components/EnterpriseDetailModal';

function Enterprises() {
    const [enterprises, setEnterprises] = useState([]);
    const [filteredEnterprises, setFilteredEnterprises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedEnterprise, setSelectedEnterprise] = useState(null);
    
    // Search and filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [verificationFilter, setVerificationFilter] = useState('all');
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState('desc');

    useEffect(() => {
        loadEnterprises();
    }, []);

    useEffect(() => {
        filterAndSortEnterprises();
    }, [enterprises, searchTerm, statusFilter, verificationFilter, sortBy, sortOrder]);

    const loadEnterprises = async () => {
        try {
            setLoading(true);
            const data = await getEnterprises();
            setEnterprises(data);
        } catch (error) {
            console.error('Şirketler yüklenirken hata:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterAndSortEnterprises = () => {
        let filtered = [...enterprises];

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(enterprise =>
                enterprise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                enterprise.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                enterprise.phone.includes(searchTerm) ||
                enterprise.taxNumber.includes(searchTerm)
            );
        }

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter(enterprise =>
                statusFilter === 'active' ? !enterprise.disabled : enterprise.disabled
            );
        }

        // Verification filter
        if (verificationFilter !== 'all') {
            filtered = filtered.filter(enterprise =>
                verificationFilter === 'verified' ? enterprise.verified : !enterprise.verified
            );
        }

        // Sorting
        filtered.sort((a, b) => {
            let aValue = a[sortBy];
            let bValue = b[sortBy];

            if (sortBy === 'balance') {
                aValue = parseFloat(aValue);
                bValue = parseFloat(bValue);
            }

            if (sortOrder === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });

        setFilteredEnterprises(filtered);
    };

    const handleCreateEnterprise = async (enterpriseData) => {
        try {
            await createEnterprise(enterpriseData);
            setShowCreateModal(false);
            loadEnterprises();
        } catch (error) {
            console.error('Şirket oluşturulurken hata:', error);
        }
    };

    const handleToggleStatus = async (id) => {
        try {
            await toggleEnterpriseStatus(id);
            loadEnterprises();
        } catch (error) {
            console.error('Şirket durumu değiştirilirken hata:', error);
        }
    };

    const handleDeleteEnterprise = async (id) => {
        try {
            await deleteEnterprise(id);
            setShowDetailModal(false);
            loadEnterprises();
        } catch (error) {
            console.error('Şirket silinirken hata:', error);
        }
    };

    const openDetailModal = (enterprise) => {
        setSelectedEnterprise(enterprise);
        setShowDetailModal(true);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('tr-TR', {
            hour: '2-digit',
            minute: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getTotalBalance = () => {
        return filteredEnterprises.reduce((total, enterprise) => total + parseFloat(enterprise.balance), 0);
    };

    const getActiveCount = () => {
        return filteredEnterprises.filter(enterprise => !enterprise.disabled).length;
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="loading loading-spinner loading-lg"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="mb-4 sm:mb-0">
                            <h1 className="text-3xl font-bold text-gray-900">Enterprise Management</h1>
                            <p className="text-gray-600">Manage and monitor your business portfolio</p>
                        </div>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="btn btn-primary btn-lg"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                            New Enterprise
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Total Enterprises</p>
                                <p className="text-2xl font-semibold text-gray-900">{filteredEnterprises.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Active Enterprises</p>
                                <p className="text-2xl font-semibold text-gray-900">{getActiveCount()}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Total Balance</p>
                                <p className="text-2xl font-semibold text-gray-900">
                                    {getTotalBalance().toLocaleString('tr-TR', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })} ₺
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="bg-white rounded-lg shadow p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Search */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                            <input
                                type="text"
                                placeholder="Search enterprises..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Status Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="select select-bordered w-full"
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        {/* Verification Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Verification</label>
                            <select
                                value={verificationFilter}
                                onChange={(e) => setVerificationFilter(e.target.value)}
                                className="select select-bordered w-full"
                            >
                                <option value="all">All</option>
                                <option value="verified">Verified</option>
                                <option value="unverified">Unverified</option>
                            </select>
                        </div>

                        {/* Sort */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="select select-bordered w-full"
                            >
                                <option value="createdAt">Creation Date</option>
                                <option value="title">Company Name</option>
                                <option value="balance">Balance</option>
                                <option value="email">Email</option>
                            </select>
                        </div>
                    </div>

                    {/* Sort Order */}
                    <div className="mt-4 flex justify-end">
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-700">Sort Order:</span>
                            <button
                                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                                className="btn btn-sm btn-outline"
                            >
                                {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Enterprises Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="table table-zebra w-full">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Company Information
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Balance
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Created Date
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Verification
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredEnterprises.map((enterprise) => (
                                    <tr
                                        key={enterprise.id}
                                        onClick={() => openDetailModal(enterprise)}
                                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {enterprise.title}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {enterprise.email}
                                            </div>
                                            <div className="text-xs text-gray-400">
                                                Tax: {enterprise.taxNumber}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-medium text-gray-900">
                                                {enterprise.balance.toLocaleString('tr-TR', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                })} ₺
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {formatDate(enterprise.createdAt)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                enterprise.verified
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {enterprise.verified ? 'Verified' : 'Unverified'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                !enterprise.disabled
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {!enterprise.disabled ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {filteredEnterprises.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-500 text-lg">No enterprises found</div>
                        <div className="text-gray-400 text-sm mt-2">
                            {searchTerm || statusFilter !== 'all' || verificationFilter !== 'all' 
                                ? 'Try adjusting your search criteria' 
                                : 'Create your first enterprise using the button above'
                            }
                        </div>
                    </div>
                )}

                {/* Modals */}
                <CreateEnterpriseModal
                    isOpen={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                    onSubmit={handleCreateEnterprise}
                />

                <EnterpriseDetailModal
                    isOpen={showDetailModal}
                    onClose={() => setShowDetailModal(false)}
                    enterprise={selectedEnterprise}
                    onToggleStatus={handleToggleStatus}
                    onDelete={handleDeleteEnterprise}
                />
            </div>
        </div>
    );
}

export default Enterprises; 