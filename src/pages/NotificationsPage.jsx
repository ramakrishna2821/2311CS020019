import { useMemo } from "react";
import { Alert, Box, CircularProgress, Stack, Typography } from "@mui/material";

import { NotificationCard } from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";

export function NotificationsPage() {
  const { notifications, loading, error } = useNotifications();

  const latestNotifications = useMemo(() => notifications.slice(0, 15), [notifications]);

  return (
    <Box sx={{ maxWidth: 760, mx: "auto", px: 2, py: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={3}>
        Notifications
      </Typography>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">{error}</Alert>
      )}

      {!loading && !error && latestNotifications.length === 0 && (
        <Alert severity="info">No notifications available right now.</Alert>
      )}

      {!loading && !error && latestNotifications.length > 0 && (
        <Stack spacing={1.5}>
          {latestNotifications.map((notification) => (
            <NotificationCard key={notification.id || notification._id || notification.message} notification={notification} />
          ))}
        </Stack>
      )}
    </Box>
  );
}
