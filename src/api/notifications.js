const API_BASE_URL = import.meta.env.VITE_NOTIFICATION_API_URL || "https://campus-hiring.affordmedical.com";
const ACCESS_TOKEN = import.meta.env.VITE_NOTIFICATION_ACCESS_TOKEN || "your-access-token";

function buildHeaders() {
  return {
    "Content-Type": "application/json",
    ...(ACCESS_TOKEN && { Authorization: `Bearer ${ACCESS_TOKEN}` }),
  };
}

async function logRequest(status, details) {
  if (typeof window !== "undefined" && window.__AFFORD_LOG__) {
    window.__AFFORD_LOG__(status, details);
  }
}

function toFriendlyError(error) {
  if (error?.name === "TypeError") {
    return "Unable to connect to the notification service. Please try again later.";
  }

  return error?.message || "Unable to load notifications right now.";
}

export async function fetchNotifications() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/notifications`, {
      method: "GET",
      headers: buildHeaders(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      await logRequest("error", { message: errorText || "Failed to fetch notifications" });
      throw new Error("Unable to load notifications right now.");
    }

    const data = await response.json();
    const notifications = Array.isArray(data?.notifications)
      ? data.notifications
      : Array.isArray(data)
        ? data
        : [];

    const latestNotifications = [...notifications]
      .sort((a, b) => new Date(b.timestamp || b.createdAt || b.created_at || 0) - new Date(a.timestamp || a.createdAt || a.created_at || 0))
      .slice(0, 15);

    await logRequest("success", { count: latestNotifications.length });

    return { notifications: latestNotifications };
  } catch (error) {
    await logRequest("error", { message: error?.message || "Network error" });
    throw new Error(toFriendlyError(error));
  }
}
