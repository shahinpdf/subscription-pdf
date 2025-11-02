// api/src/pdf/index.ts

// اگر کتابخانه‌ای که استفاده می‌کنی تایپ RotationTypes را اکسپورت نمی‌کند، خودمان تعریف می‌کنیم:
type RotationTypes = 'degrees' | 'radians';

// هرجا لازم بود از این تایپ استفاده کنیم:
export const rotate = { type: 'degrees' as RotationTypes, angle: 30 };

// ... سایر کدهای مربوط به ساخت/ویرایش PDF تو
// مثلا:
// export function makeSomething() {
//   // از rotate استفاده می‌کنی
// }
