import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../../assets/h1_hero.png";
import { blue, grey } from "@mui/material/colors";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "calc(100vh - 80px)",
      }}>
      <Grid container maxWidth="lg" sx={{ margin: "auto", pt: "100px", px: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Stack spacing={2} sx={{ fontWeight: "900" }}>
            <Typography
              sx={{
                fontSize: "35px",
                fontWeight: "bold",
                color: blue[800],
              }}>
              Compassionate Care, Advanced Medicine, Trusted Experts
            </Typography>
            <Typography variant="subtitle1" color={grey[700]}>
              Your health is our priority. From emergency services to
              specialized treatments, our dedicated team provides world-class
              care tailored to your needs. Experience excellence in healthcare
              today.
            </Typography>
            <Box>
              <Button variant="contained" onClick={() => navigate("/doctor")}>
                Make An Appointment
              </Button>
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Hero;
