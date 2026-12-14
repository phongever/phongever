import dayjs from "./lib/dayjs";

export const formatDate = (date: Date): string => {
  return dayjs.tz(date).format("DD-MM-YYYY");
};
