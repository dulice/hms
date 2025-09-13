import React from "react";
import {
  Avatar,
  Box,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  styled,
  Typography,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import HealingTwoToneIcon from "@mui/icons-material/HealingTwoTone";
import CallIcon from "@mui/icons-material/Call";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";

import { blue, grey, pink } from "@mui/material/colors";
import { Link } from "react-router-dom";

const Root = styled("div")(({ theme }) => ({
  width: "100%",
  ...theme.typography.body2,
  "& > :not(style) + :not(style)": {
    marginTop: theme.spacing(2),
  },
}));

// copyright function for generate year automatically
function Copyright(props) {
  return (
    <Typography variant="body2" color="white" align="center" {...props}>
      {"Developed with 🖤 "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

const Footer = () => {
  return (
    <footer>
      <Box
        className="sticky-container"
        sx={{
          bgcolor: grey[700],
          color: grey[300],
          pt: 4,
          pb: 2,
          top: "auto",
        }}>
        <Container maxWidth="xl">
          <Grid
            container
            spacing={{ xs: 2, md: 3 }}
            columns={{ xs: 4, sm: 8, md: 12 }}>
            <Grid sx={{ m: "auto" }} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box>
                <Typography
                  variant="h6"
                  component="div"
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center"
                  sx={{ mr: 2, display: { xs: "flex", md: "flex" } }}>
                  {" "}
                  <Avatar sx={{ mr: 1, bgcolor: "white" }}>
                    <HealingTwoToneIcon color="primary" fontSize="large" />
                  </Avatar>
                  Health Care Hospital
                </Typography>
              </Box>
              <Divider sx={{ my: 1 }} />

              <Stack spacing={1}>
                <Stack
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center"
                  spacing={1}>
                  <Avatar sx={{ mt: 1, bgcolor: pink[500] }}>
                    <LocationOnIcon />
                  </Avatar>
                  <span>Yangon, Myanmar</span>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center"
                  spacing={1}>
                  <Avatar sx={{ mb: 1, mt: 1, bgcolor: pink[500] }}>
                    <EmailIcon />
                  </Avatar>
                  <a
                    className="text-style"
                    href="mailto:duliceellen600@gmail.com">
                    hmssupport@gmail.com
                  </a>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center"
                  spacing={1}>
                  <Avatar sx={{ mb: 1, bgcolor: pink[500] }}>
                    <CallIcon />
                  </Avatar>
                  <a className="text-style" href="tel:01680xxx86">
                    1800 00 22032
                  </a>
                </Stack>
              </Stack>
            </Grid>

            {/* ----------service part ---------------*/}
            <Grid size={{ xs: 12, sm: 4 }}>
              <Root>
                <Divider>
                  <Chip color="primary" label="Our Services" />
                </Divider>
              </Root>
              <Stack spacing={3}>
                <Link className="text-style" to="/doctor" color="inherit">
                  Find a Doctor
                </Link>
                <Link className="text-style" to="/services" color="inherit">
                  All services
                </Link>
                <Link className="text-style" to="/doctor" color="inherit">
                  Make An Appointment
                </Link>
                <Link className="text-style" to="/contact" color="inherit">
                  Contact Us
                </Link>
              </Stack>
            </Grid>

            {/* ----------social media part ------------*/}

            <Grid size={{ xs: 12, sm: 4 }}>
              <Root>
                <Divider>
                  <Chip color="primary" label="Find us on social media" />
                </Divider>
              </Root>
              <Stack spacing={1}>
                <Stack
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center"
                  spacing={1}>
                  <Avatar sx={{ mb: 1, mt: 1, bgcolor: blue[600] }}>
                    <FacebookIcon />
                  </Avatar>
                  <a
                    className="text-style"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer">
                    Facebook
                  </a>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center"
                  spacing={1}>
                  <Avatar sx={{ mb: 1, bgcolor: blue[600] }}>
                    <LinkedInIcon />
                  </Avatar>
                  <a
                    className="text-style"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </Stack>

                <Stack
                  direction="row"
                  justifyContent="flex-start"
                  alignItems="center"
                  spacing={1}>
                  <Avatar sx={{ mb: 1, bgcolor: grey[900] }}>
                    <GitHubIcon />
                  </Avatar>
                  <a
                    className="text-style"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer">
                    GitHub
                  </a>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
          <Divider sx={{ my: 2 }} />
          <Copyright />
        </Container>
      </Box>
    </footer>
  );
};

export default Footer;
