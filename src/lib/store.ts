export type Store = 'ios' | 'android' | 'huawei';

// Huawei phones report Android too, so they are checked first.
export const detectStore = (): Store | null => {
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && 'ontouchend' in document)) return 'ios';
  if (/HuaweiBrowser|HMSCore|HONOR/i.test(ua) || ua.includes('; HMS')) return 'huawei';
  if (/Android/i.test(ua)) return 'android';
  return null;
};
