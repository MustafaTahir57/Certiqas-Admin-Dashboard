import dayjs from "dayjs";

export function formatDate(dateString, format = "DD MMM YYYY, hh:mm A") {
  if (!dateString) return "";
  return dayjs(dateString).format(format);
}
