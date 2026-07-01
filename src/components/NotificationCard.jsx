import { Card, CardContent, Stack, Typography } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

function formatTimestamp(value) {
  if (!value) {
    return "Just now";
  }

  const parsed = Date.parse(value);

  if (Number.isNaN(parsed)) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(parsed));
}

export function NotificationCard({ notification }) {
  const timestampLabel = formatTimestamp(
    notification.timestamp || notification.createdAt || notification.created_at
  );

  return (
    <Card variant="outlined" sx={{ borderRadius: 2, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Typography variant="subtitle1" fontWeight={700}>
            {notification.type || "General"}
          </Typography>
          <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
            <AccessTimeIcon sx={{ fontSize: 16 }} />
            <Typography variant="caption">{timestampLabel}</Typography>
          </Stack>
        </Stack>

        <Typography variant="body1" sx={{ mt: 1.25, lineHeight: 1.6 }}>
          {notification.message || notification.body || "No message provided."}
        </Typography>
      </CardContent>
    </Card>
  );
}
