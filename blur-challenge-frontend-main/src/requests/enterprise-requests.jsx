import { simpleAPICall } from "../utils/requesting";

const API_BASE_URL = "http://localhost:5153/api/enterprises";

// Tüm şirketleri getir
export const getEnterprises = async () => {
    return simpleAPICall({
        endpoint: API_BASE_URL,
        method: "GET"
    });
};

// ID'ye göre şirket getir
export const getEnterprise = async (id) => {
    return simpleAPICall({
        endpoint: `${API_BASE_URL}/${id}`,
        method: "GET"
    });
};

// Yeni şirket oluştur
export const createEnterprise = async (enterpriseData) => {
    return simpleAPICall({
        endpoint: API_BASE_URL,
        method: "POST",
        body: JSON.stringify(enterpriseData),
        options: {
            headers: {
                'Content-Type': 'application/json'
            }
        }
    });
};

// Şirket güncelle
export const updateEnterprise = async (id, enterpriseData) => {
    return simpleAPICall({
        endpoint: `${API_BASE_URL}/${id}`,
        method: "PUT",
        body: JSON.stringify(enterpriseData),
        options: {
            headers: {
                'Content-Type': 'application/json'
            }
        }
    });
};

// Şirket durumunu değiştir (aktif/pasif)
export const toggleEnterpriseStatus = async (id) => {
    return simpleAPICall({
        endpoint: `${API_BASE_URL}/${id}/toggle-status`,
        method: "PATCH"
    });
};

// Şirket sil
export const deleteEnterprise = async (id) => {
    return simpleAPICall({
        endpoint: `${API_BASE_URL}/${id}`,
        method: "DELETE"
    });
}; 