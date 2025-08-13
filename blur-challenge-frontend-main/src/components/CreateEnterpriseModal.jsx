import { useState } from 'react';

function CreateEnterpriseModal({ isOpen, onClose, onSubmit }) {
    const [formData, setFormData] = useState({
        title: '',
        phone: '',
        email: '',
        balance: '',
        address: '',
        taxNumber: '',
        taxProvince: '',
        taxDistrict: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        // Şirket adı
        if (!formData.title.trim()) {
            newErrors.title = 'Şirket adı gereklidir';
        } else if (formData.title.length < 2) {
            newErrors.title = 'Şirket adı en az 2 karakter olmalıdır';
        }

        // Telefon
        if (!formData.phone.trim()) {
            newErrors.phone = 'Telefon numarası gereklidir';
        } else if (!/^90[0-9]{10}$/.test(formData.phone)) {
            newErrors.phone = 'Telefon numarası 90 ile başlamalı ve 12 haneli olmalıdır';
        }

        // Email
        if (!formData.email.trim()) {
            newErrors.email = 'Email adresi gereklidir';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Geçerli bir email adresi giriniz';
        }

        // Bakiye
        if (!formData.balance.trim()) {
            newErrors.balance = 'Bakiye gereklidir';
        } else if (isNaN(formData.balance) || parseFloat(formData.balance) < 0) {
            newErrors.balance = 'Geçerli bir bakiye giriniz';
        }

        // Adres
        if (!formData.address.trim()) {
            newErrors.address = 'Adres gereklidir';
        }

        // Vergi numarası
        if (!formData.taxNumber.trim()) {
            newErrors.taxNumber = 'Vergi numarası gereklidir';
        } else if (!/^[0-9]{10}$/.test(formData.taxNumber)) {
            newErrors.taxNumber = 'Vergi numarası 10 haneli olmalıdır';
        }

        // İl
        if (!formData.taxProvince.trim()) {
            newErrors.taxProvince = 'İl gereklidir';
        }

        // İlçe
        if (!formData.taxDistrict.trim()) {
            newErrors.taxDistrict = 'İlçe gereklidir';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        try {
            const enterpriseData = {
                ...formData,
                balance: parseFloat(formData.balance)
            };
            
            await onSubmit(enterpriseData);
            handleClose();
        } catch (error) {
            console.error('Form gönderilirken hata:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        setFormData({
            title: '',
            phone: '',
            email: '',
            balance: '',
            address: '',
            taxNumber: '',
            taxProvince: '',
            taxDistrict: ''
        });
        setErrors({});
        onClose();
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Hata mesajını temizle
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
                <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-medium text-gray-900">Yeni Şirket Oluştur</h3>
                        <button
                            onClick={handleClose}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="px-6 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Şirket Adı */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                Şirket Adı *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                className={`input input-bordered w-full text-gray-900 placeholder-gray-500 ${errors.title ? 'input-error' : ''}`}
                                placeholder="Şirket adını giriniz"
                            />
                            {errors.title && (
                                <div className="text-error text-sm mt-1">{errors.title}</div>
                            )}
                        </div>

                        {/* Telefon */}
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                Telefon *
                            </label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className={`input input-bordered w-full text-gray-900 placeholder-gray-500 ${errors.phone ? 'input-error' : ''}`}
                                placeholder="90XXXXXXXXXX"
                            />
                            {errors.phone && (
                                <div className="text-error text-sm mt-1">{errors.phone}</div>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                Email *
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={`input input-bordered w-full text-gray-900 placeholder-gray-500 ${errors.email ? 'input-error' : ''}`}
                                placeholder="email@domain.com"
                            />
                            {errors.email && (
                                <div className="text-error text-sm mt-1">{errors.email}</div>
                            )}
                        </div>

                        {/* Bakiye */}
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                Bakiye (₺) *
                            </label>
                            <input
                                type="number"
                                name="balance"
                                value={formData.balance}
                                onChange={handleInputChange}
                                step="0.01"
                                min="0"
                                className={`input input-bordered w-full text-gray-900 placeholder-gray-500 ${errors.balance ? 'input-error' : ''}`}
                                placeholder="0.00"
                            />
                            {errors.balance && (
                                <div className="text-error text-sm mt-1">{errors.balance}</div>
                            )}
                        </div>

                        {/* Vergi Numarası */}
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                Vergi Numarası *
                            </label>
                            <input
                                type="text"
                                name="taxNumber"
                                value={formData.taxNumber}
                                onChange={handleInputChange}
                                className={`input input-bordered w-full text-gray-900 placeholder-gray-500 ${errors.taxNumber ? 'input-error' : ''}`}
                                placeholder="1234567890"
                            />
                            {errors.taxNumber && (
                                <div className="text-error text-sm mt-1">{errors.taxNumber}</div>
                            )}
                        </div>

                        {/* İl */}
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                İl *
                            </label>
                            <input
                                type="text"
                                name="taxProvince"
                                value={formData.taxProvince}
                                onChange={handleInputChange}
                                className={`input input-bordered w-full text-gray-900 placeholder-gray-500 ${errors.taxProvince ? 'input-error' : ''}`}
                                placeholder="İstanbul"
                            />
                            {errors.taxProvince && (
                                <div className="text-error text-sm mt-1">{errors.taxProvince}</div>
                            )}
                        </div>

                        {/* İlçe */}
                        <div>
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                İlçe *
                            </label>
                            <input
                                type="text"
                                name="taxDistrict"
                                value={formData.taxDistrict}
                                onChange={handleInputChange}
                                className={`input input-bordered w-full text-gray-900 placeholder-gray-500 ${errors.taxDistrict ? 'input-error' : ''}`}
                                placeholder="Kadıköy"
                            />
                            {errors.taxDistrict && (
                                <div className="text-error text-sm mt-1">{errors.taxDistrict}</div>
                            )}
                        </div>

                        {/* Adres */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-900 mb-1">
                                Adres *
                            </label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                rows="3"
                                className={`textarea textarea-bordered w-full text-gray-900 placeholder-gray-500 ${errors.address ? 'textarea-error' : ''}`}
                                placeholder="Şirket adresini giriniz"
                            />
                            {errors.address && (
                                <div className="text-error text-sm mt-1">{errors.address}</div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="btn btn-ghost"
                            disabled={isSubmitting}
                        >
                            İptal
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Oluşturuluyor...
                                </>
                            ) : (
                                'Onay'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateEnterpriseModal; 