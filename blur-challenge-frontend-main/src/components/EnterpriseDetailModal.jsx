import { useState } from 'react';

function EnterpriseDetailModal({ isOpen, onClose, enterprise, onToggleStatus, onDelete }) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [isToggling, setIsToggling] = useState(false);

    if (!isOpen || !enterprise) return null;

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

    const handleToggleStatus = async () => {
        setIsToggling(true);
        try {
            await onToggleStatus(enterprise.id);
        } finally {
            setIsToggling(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Bu şirketi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
            return;
        }

        setIsDeleting(true);
        try {
            await onDelete(enterprise.id);
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
                <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-medium text-gray-900">Şirket Detayları</h3>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="px-6 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Sol Kolon */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Şirket Adı</label>
                                <p className="text-lg font-semibold text-gray-900">{enterprise.title}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Telefon</label>
                                <p className="text-gray-900">{enterprise.phone}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Email</label>
                                <p className="text-gray-900">{enterprise.email}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Bakiye</label>
                                <p className="text-2xl font-bold text-green-600">
                                    {enterprise.balance.toLocaleString('tr-TR', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })} ₺
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Oluşturulma Tarihi</label>
                                <p className="text-gray-900">{formatDate(enterprise.createdAt)}</p>
                            </div>
                        </div>

                        {/* Sağ Kolon */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Vergi Numarası</label>
                                <p className="text-gray-900">{enterprise.taxNumber}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Vergi Dairesi</label>
                                <p className="text-gray-900">{enterprise.taxProvince} / {enterprise.taxDistrict}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900 mb-1">Adres</label>
                                <p className="text-gray-900 whitespace-pre-wrap">{enterprise.address}</p>
                            </div>

                            <div className="flex space-x-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-900 mb-1">Doğrulandı</label>
                                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                                        enterprise.verified
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {enterprise.verified ? 'Evet' : 'Hayır'}
                                    </span>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-900 mb-1">Durum</label>
                                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                                        !enterprise.disabled
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {!enterprise.disabled ? 'Aktif' : 'Pasif'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Aksiyon Butonları */}
                    <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
                        <button
                            onClick={handleToggleStatus}
                            disabled={isToggling}
                            className={`btn ${enterprise.disabled ? 'btn-success' : 'btn-warning'}`}
                        >
                            {isToggling ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    İşleniyor...
                                </>
                            ) : (
                                <>
                                    {enterprise.disabled ? (
                                        <>
                                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            Aktifleştir
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L5.636 5.636"></path>
                                            </svg>
                                            Devre Dışı Bırak
                                        </>
                                    )}
                                </>
                            )}
                        </button>

                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="btn btn-error"
                        >
                            {isDeleting ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Siliniyor...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                    </svg>
                                    Şirketi Sil
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EnterpriseDetailModal; 