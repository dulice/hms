import React, { useState } from "react";
import {
  TextField,
  Button,
  Grid,
  Typography,
  Divider,
  FixedSizeList,
  List,
  ListItem,
  ListItemText,
  Stack,
  Container,
  Card,
  CardHeader,
  CardContent,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Box } from "@mui/system";
import axios from "axios";
import toast from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./Form.css";

const AppointmentForm = () => {
  const [doctor, setDoctor] = useState();

  // const tomorrow = new Date();
  // tomorrow.setDate(tomorrow.getDate() + 1);

  const { id } = useParams();
  const Navigate = useNavigate();

  const token = localStorage.getItem("jwt");

  const doctorDetails = async (id) => {
    try {
      const { data } = await axios.get(
        `http://localhost:8080/public/doctor/${id}`,
        {
          headers: {
            authorization: token,
          },
        }
      );

      setDoctor(data.data);
      console.log(doctor);
    } catch (error) {
      toast.error(error.message);
    }
  };

  React.useEffect(() => {
    doctorDetails(id);
  }, [id]);

  const [appointmentData, setAppointmentData] = useState({
    doctor: id,
    disease: "",
    date: "",
    // status:''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setAppointmentData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submithandler = async (event) => {
    event.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8080/patient/appointment",
        appointmentData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
            // Add more headers as needed
          },
        }
      );
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
      toast.danger(error.message);
    }
    // Reset the form
    setAppointmentData({
      disease: "",
      date: "",
      // status:''
    });
  };

  const handlejoin = () => {
    Navigate(`/room/${doctor?.roomid}`);
  };

  return (
    <>
      {doctor && (
        <>
          <Grid
            container
            maxWidth="md"
            spacing={4}
            sx={{
              margin: "auto",
              py: 4,
            }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  width: "100%",
                  height: "400px",
                }}>
                <img
                  src={doctor?.image}
                  alt={doctor?.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "1rem",
                  }}
                />
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }} sx={{ pt: 4 }}>
              <table>
                <tr>
                  <td>
                    <Typography variant="h4">Name: </Typography>
                  </td>
                  <td>
                    <Typography variant="h4">{doctor?.name}</Typography>
                  </td>
                </tr>

                <tr>
                  <td>
                    <Typography variant="h6">Details: </Typography>
                  </td>
                  <td>
                    <Typography variant="h6">{doctor?.desc}</Typography>
                  </td>
                </tr>

                <tr>
                  <td>
                    <Typography variant="h6">Email: </Typography>
                  </td>
                  <td>
                    <Typography variant="h6"> {doctor?.email}</Typography>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Typography variant="h6">Phone: </Typography>
                  </td>
                  <td>
                    <Typography variant="h6">{doctor?.contact}</Typography>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Typography variant="h6" sx={{ whiteSpace: "nowrap" }}>
                      Consulting Fee:
                    </Typography>
                  </td>
                  <td>
                    <Typography variant="h6">{doctor?.ammount} MMK</Typography>
                  </td>
                </tr>
              </table>
              <Divider />

              <Typography variant="h6" sx={{ paddingTop: "30px" }}>
                Expertise
              </Typography>
              <List
                sx={{
                  listStyleType: "disc",
                  pl: 2,
                  "& .MuiListItem-root": {
                    display: "list-item",
                  },
                }}>
                {doctor?.expertise.map((item) => {
                  return <ListItem>{item}</ListItem>;
                })}
              </List>

              {/* create a input filed for room id for video call  */}
              <Typography variant="h6">Available Time</Typography>
              <List
                sx={{
                  listStyleType: "disc",
                  pl: 2,
                  "& .MuiListItem-root": {
                    display: "list-item",
                  },
                }}>
                {doctor?.date?.map((item) => {
                  return <ListItem>{item}</ListItem>;
                })}
              </List>
              {/* BUTTON FOR VIDEO CALL */}
              {/* <Button
              textAlign="center"
              variant="contained"
              color="primary"
              onClick={
                handlejoin  

              }
             
            >
              Join
            </Button> */}
            </Grid>
          </Grid>

          <Container maxWidth="md" sx={{ margin: "auto" }}>
            <Card>
              <CardContent>
                <Stack spacing={2}>
                  <Typography variant="h4" sx={{ textAlign: "center" }}>
                    Appointment Now
                  </Typography>
                  <TextField
                    name="disease"
                    label="Disease"
                    value={appointmentData.disease}
                    onChange={handleChange}
                    fullWidth
                    required
                  />

                  <DatePicker
                    className="form-control"
                    selected={appointmentData.date}
                    onChange={(date) =>
                      setAppointmentData({ ...appointmentData, date: date })
                    }
                    placeholderText="Select a date"
                    minDate={new Date()}
                    required
                    fullWidth
                  />
                  {/* <Grid size={{ xs: 12 }}>
                    <TextField
                      name="status"
                      label="Status"
                      value={appointmentData.status}
                      onChange={handleChange}
                      fullWidth
                      required
                      />
                  </Grid> */}
                  <Button
                    textAlign="center"
                    type="submit"
                    variant="contained"
                    color="primary"
                    onClick={submithandler}>
                    Submit
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Container>
        </>
      )}
    </>
  );
};

export default AppointmentForm;
