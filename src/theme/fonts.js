export const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
};

export function fontForWeight(weight) {
  const value = String(weight || '400');
  if (value === '700' || value === '800' || value === 'bold') {
    return fonts.bold;
  }
  if (value === '600') {
    return fonts.semiBold;
  }
  if (value === '500') {
    return fonts.medium;
  }
  return fonts.regular;
}
