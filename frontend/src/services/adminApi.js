
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function adminRequest(endpoint, options = {}) {
  const token = sessionStorage.getItem('adminToken')

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => ({}))

  if (response.status === 401) {
    sessionStorage.removeItem('adminToken')
    window.location.assign('/admin/login')
    throw new Error('Your session has expired. Please log in again.')
  }

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong.')
  }

  return data
}

// ADMIN LOGIN
export async function adminLogin(email, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to log in.')
  }

  sessionStorage.setItem('adminToken', data.token)
  return data.admin
}

// VERIFY ADMIN SESSION
export async function verifyAdminSession() {
  const token = sessionStorage.getItem('adminToken')

  if (!token) {
    throw new Error('No administrator session found.')
  }

  const response = await fetch(`${API_URL}/api/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const data = await response.json()

  if (!response.ok) {
    sessionStorage.removeItem('adminToken')
    throw new Error(data.message || 'Your session has expired.')
  }

  return data.admin
}

// LOGOUT
export function adminLogout() {
  sessionStorage.removeItem('adminToken')
}

// DASHBOARD STATISTICS
export function getDashboardStats() {
  return adminRequest('/api/admin/dashboard/stats')
}

// QUOTATION REQUESTS
export function getQuoteRequests({ page = 1, limit = 10, search = '', status = '' } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  })

  if (search) params.set('search', search)
  if (status) params.set('status', status)

  return adminRequest(`/api/admin/quotes?${params.toString()}`)
}

export function getQuoteRequest(id) {
  return adminRequest(`/api/admin/quotes/${id}`)
}

export function updateQuoteStatus(id, status) {
  return adminRequest(`/api/admin/quotes/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

export function deleteQuoteRequest(id) {
  return adminRequest(`/api/admin/quotes/${id}`, {
    method: 'DELETE',
  })
}

// CONTACT MESSAGES
export function getContactMessages({ page = 1, limit = 10, search = '', status = '' } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  })

  if (search) params.set('search', search)
  if (status) params.set('status', status)

  return adminRequest(`/api/admin/messages?${params.toString()}`)
}

export function updateMessageStatus(id, status) {
  return adminRequest(`/api/admin/messages/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

export function deleteContactMessage(id) {
  return adminRequest(`/api/admin/messages/${id}`, {
    method: 'DELETE',
  })
}
