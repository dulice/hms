import React, { useState } from "react";
import {
  Typography,
  Container,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  Stack,
} from "@mui/material";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AmbulanceBooking = () => {
  const navigate = useNavigate();
  const [bookingInfo, setBookingInfo] = useState({
    name: "",
    phoneNumber: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    emergencyType: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingInfo({ ...bookingInfo, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(bookingInfo);
    try {
      const response = await axios.post(
        "http://localhost:8080/patient/ambulance",
        bookingInfo
      );
      console.log(response);
      if (response.status === 200) {
        toast.success(response.data.message);
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Card sx={{ my: 2 }}>
        <form>
          <CardContent>
            <Typography variant="h4" align="center" gutterBottom>
              Book an Ambulance
            </Typography>
            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Name"
                variant="outlined"
                name="name"
                value={bookingInfo.name}
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                label="Phone Number"
                variant="outlined"
                name="phoneNumber"
                value={bookingInfo.phoneNumber}
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                placeholder="Address"
                variant="outlined"
                name="address"
                value={bookingInfo.address}
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                placeholder="city"
                variant="outlined"
                name="city"
                value={bookingInfo.city}
                onChange={handleChange}
                required
              />

              <TextField
                fullWidth
                placeholder="state"
                variant="outlined"
                name="state"
                value={bookingInfo.state}
                onChange={handleChange}
                required
              />
              <TextField
                fullWidth
                placeholder="Zip Code"
                variant="outlined"
                name="zip"
                value={bookingInfo.zip}
                onChange={handleChange}
                required
              />

              <FormControl fullWidth variant="outlined">
                <InputLabel htmlFor="emergencyType">Emergency Type</InputLabel>
                <Select
                  label="Emergency Type"
                  name="emergencyType"
                  value={bookingInfo.emergencyType}
                  onChange={handleChange}
                  required>
                  <MenuItem value="">Select an emergency type</MenuItem>
                  <MenuItem value="Accident">Accident</MenuItem>
                  <MenuItem value="Medical Emergency">
                    Medical Emergency
                  </MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </CardContent>
          <CardActions>
            <Button
              type="submit"
              variant="contained"
              color="warning"
              onClick={handleSubmit}
              fullWidth>
              Book Ambulance
            </Button>
          </CardActions>
        </form>
      </Card>
    </Container>
  );
};

export default AmbulanceBooking;
