export const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatDateTime = (date: Date): string => {
  return date.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getInitials = (name: string): string => {
  if (!name) return '?';
  return name.trim().charAt(0).toUpperCase();
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'disponible':
      return 'text-green-600 bg-green-50';
    case 'bloqueado':
      return 'text-red-600 bg-red-50';
    case 'pendiente':
      return 'text-yellow-600 bg-yellow-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};