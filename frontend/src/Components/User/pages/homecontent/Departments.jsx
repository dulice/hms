import * as React from "react";
import { Avatar, Box, Card, CardContent, Typography } from "@mui/material";
import { blue, grey } from "@mui/material/colors";

export default function Departments({ Item }) {
  return (
    <Card
      sx={{
        minWidth: 100,
        minHeight: 100,
        borderRadius: "1rem",
        backgroundColor: blue[600],
        color: "white",
      }}>
      <CardContent>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar sx={{ bgcolor: "white", color: blue[600] }}>
            <Item.icon />
          </Avatar>
          <Box>
            <Typography variant="subtitle1">{Item.name}</Typography>
            <Typography variant="caption" color={grey[400]}>
              {Item.description}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
