import {useId} from 'react';
/** id ที่ปลอดภัยสำหรับ url(#...) ใน SVG */
export const useUid = (prefix = 'u') => `${prefix}${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
