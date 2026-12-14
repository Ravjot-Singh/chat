export const formatTime = (date) =>
    new Date(date).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

export const isSameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();


export const formatDayLabel = (date) => {
    const day = new Date(date);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (isSameDay(day, today)) return "Today";
    if (isSameDay(day, yesterday)) return "Yesterday";
    return day.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};
