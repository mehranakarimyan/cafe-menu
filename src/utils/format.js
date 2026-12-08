// قالب‌بندی اعداد و قیمت‌ها با ارقام فارسی

const numberFormat = new Intl.NumberFormat("fa-IR");
const yearFormat = new Intl.NumberFormat("fa-IR", { useGrouping: false });

// قیمت‌ها در src/data/menu.js به تومان (عدد کامل، بدون جداکننده) نوشته می‌شوند
export const currencyLabel = "تومان";

export const formatNumber = (value) => numberFormat.format(value);
export const formatYear = (year) => yearFormat.format(year);
export const formatPrice = (value) => `${numberFormat.format(value)} ${currencyLabel}`;
