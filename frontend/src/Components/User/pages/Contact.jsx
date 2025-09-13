import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Email, Phone, LocationOn } from "@mui/icons-material";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Stack } from "@mui/system";
import { grey } from "@mui/material/colors";

const ContactUsPage = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name,
      email,
      message,
      contact,
    };
    const response = await axios.post(
      "http://localhost:8080/patient/patientmessage",
      data
    );
    if (response.status === 200) {
      toast.success(response.data.message);
      navigate("/");
    } else {
      toast.error(response.data.message);
    }
  };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");

  return (
    <Box py={4} sx={{ backgroundColor: "#ced3db" }}>
      <Container maxWidth="lg">
        <Grid container spacing={2}>
          {/* detail */}
          <Grid
            size={{ xs: 12, md: 6 }}
            className="contactCard"
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              p: 2,
            }}>
            <Typography sx={{ margin: "40px", color: grey[300] }} variant="h3">
              Contact Us
            </Typography>
            <Card sx={{ margin: "40px", borderRadius: "1rem" }}>
              <CardContent>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <Email color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="support@gmail.com" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Phone color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Phone: 1800 00983883" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LocationOn color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Yangon, Myanmar" />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* form  */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h5" gutterBottom>
              Send Us A Message
            </Typography>
            <Stack spacing={2} component="form" onSubmit={handleSubmit}>
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <TextField
                label="Email"
                variant="outlined"
                fullWidth
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                label="Contact Number"
                variant="outlined"
                fullWidth
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
              <TextField
                label="Message"
                variant="outlined"
                multiline
                rows={4}
                fullWidth
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button variant="contained" color="primary" type="submit">
                Submit
              </Button>
            </Stack>
          </Grid>
        </Grid>
        <Box mt={4}>
          <Typography variant="h5" gutterBottom>
            Map
          </Typography>
          <Box height={400} mb={6}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d15287.678629993621!2d96.28840798003384!3d16.680903400318343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x30c1f13cfa07b8d5%3A0x8dcf8a9ab7b9cf6e!2sThanlyin%20Technological%20University%20(TTU)%2C%20Banbwegon!3m2!1d16.6891298!2d96.30465869999999!4m5!1s0x30c1f0e25d099cb3%3A0x5c8f050171ac23a2!2sThilawa%20Industrial%20Zone!3m2!1d16.6722723!2d96.2933711!5e0!3m2!1sen!2smm!4v1743482510878!5m2!1sen!2smm"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"></iframe>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactUsPage;
