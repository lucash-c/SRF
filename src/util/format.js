import { format } from "date-fns";

export const formatDate = (date, pattern) => {
  if (!date) return "";
  return format(new Date(date), (pattern || "dd/MM/yyyy"))
}

export const formatDateTime = (date) => {
  if (!date) return "";
  return format(new Date(date), "dd/MM/yyyy HH:mm:ss")
}

export const formatCurrency = (amount, decimalCount = 2, decimal = ",", thousands = ".") => {
  try {
    decimalCount = Math.abs(decimalCount);
    decimalCount = isNaN(decimalCount) ? 2 : decimalCount;
    const negativeSign = amount < 0 ? "-" : "";
    let i = parseInt((amount = Math.abs(Number(amount) || 0).toFixed(decimalCount))).toString();
    let j = i.length > 3 ? i.length % 3 : 0;
    return (
      negativeSign +
      (j ? i.substr(0, j) + thousands : "") +
      i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + thousands) +
      (decimalCount
        ? decimal +
        Math.abs(amount - i)
          .toFixed(decimalCount)
          .slice(2)
        : "")
    );
  } catch (e) {
    console.log(e);
  }
};

export const formatCnpjCpf = (value) => {
  if (!value) return "";
  const cnpjCpf = value.replace(/\D/g, "");
  if (cnpjCpf.length === 11)
    return cnpjCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, "$1.$2.$3-$4");
  return cnpjCpf.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/g, "$1.$2.$3/$4-$5");
};
