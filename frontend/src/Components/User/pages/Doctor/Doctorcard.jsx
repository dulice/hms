import * as React from "react";
import { Card, Chip, Stack } from "@mui/material";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/system";

const ClampText = styled(Typography)({
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 2,
  overflow: "hidden",
  color: "gray",
});

export default function DoctorCard({ item }) {
  const { expertise, name, image, _id } = item;
  const navigate = useNavigate();
  console.log(item);

  return (
    <Card>
      <CardMedia
        sx={{ backgroundSize: "cover", backgroundPosition: "center" }}
        height="200"
        image={image}
        title={name}
        component="img"
      />
      <CardContent>
        <Stack spacing={2}>
          <Typography gutterBottom variant="h6">
            {name}
          </Typography>
          <Stack direction="row" spacing={1}>
            {expertise.map((el) => (
              <Chip key={el} label={el} color="success" size="small" />
            ))}
          </Stack>

          <ClampText variant="body2" color="text.secondary">
            {item.desc}
          </ClampText>
        </Stack>
      </CardContent>
      <CardActions>
        <Button
          variant="contained"
          onClick={() => navigate(`/form/${item._id}`)}
          fullWidth>
          Book Appointment
        </Button>
      </CardActions>
    </Card>
  );
}
