export const getUserInitials = (
  firstName: string,
  lastName: string
) => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export const formatConversationTime = (date?: string | null) => {
  if (!date) return "";

  const messageDate = new Date(date);

  if (Number.isNaN(messageDate.getTime())) return "";

  const now = new Date();

  const isToday =
    messageDate.toDateString() === now.toDateString();

  if (isToday) {
    return messageDate.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  const isSameYear =
    messageDate.getFullYear() === now.getFullYear();

  return messageDate.toLocaleDateString(
    "en-GB",
    isSameYear
      ? { day: "numeric", month: "short" }
      : { day: "numeric", month: "short", year: "numeric" }
  );
};