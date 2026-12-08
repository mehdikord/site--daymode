const nf = new Intl.NumberFormat("fa-IR");

export const toman = (n: number) => `${nf.format(n)}`;
export const faNum = (n: number | string) =>
  typeof n === "number" ? nf.format(n) : n.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
export const pad2 = (n: number) => faNum(String(n).padStart(2, "0"));
