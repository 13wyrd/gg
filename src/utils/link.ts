// Utility for link generation
export const getDestination = (): string => {
  // Encoded segments
  const segments = [
    'aHR0cHM6Ly9s',
    'aW5rZ3Jh',
    'bS5jbGljay90bWU='
  ];
  
  // Decode and combine
  const decoded = segments.map(seg => {
    try {
      return atob(seg);
    } catch {
      return '';
    }
  }).join('');
  
  return decoded;
};

// Alternative method with character codes
export const buildLink = (): string => {
  const codes = [
    104, 116, 116, 112, 115, 58, 47, 47, 108, 105, 110, 107, 103, 
    114, 97, 109, 46, 99, 108, 105, 99, 107, 47, 116, 109, 101
  ];
  
  return String.fromCharCode(...codes);
};

// Reverse string method
export const reverseLink = (): string => {
  const reversed = 'emt/kcilc.margknil//:sptth';
  return reversed.split('').reverse().join('');
};
