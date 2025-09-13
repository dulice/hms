import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
  Box,
  Stack,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import toast from "react-hot-toast";
import { Check, Edit } from "@mui/icons-material";
import { green } from "@mui/material/colors";

function Report() {
  const navigate = useNavigate();

  const [isEditingDate, setIsEditingDate] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const { id } = useParams();
  console.log(id);
  const [data, setDatas] = useState();
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [medicines, setmedicines] = useState([""]);
  const [Medicine, setMedicine] = useState("");
  const [about, setAbout] = useState([]);
  const [date, setDate] = useState(new Date());

  console.log(data);

  const fetchdata = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/single/${id}`, {
        headers: {
          "Content-Type": "application/json",
          authorization: localStorage.getItem("jwt"),
        },
      });

      setDatas(response.data.appointment);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchdata();
  }, [isEditingDate]);

  const handlesave = async () => {
    setIsEditingDate(!isEditingDate);
    if (isEditingDate) {
    }
    try {
      const response = await axios.patch(
        `http://localhost:8080/update-date`,
        { _id: id, date: selectedDate },
        {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        }
      );
      console.log(response.date);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddMedicineChange = (index, value) => {
    const meds = [...medicines];
    meds[index] = value;
    setmedicines(meds);
  };

  const handleAddDisease = () => {
    setmedicines([...medicines, ""]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.patch(
        `http://localhost:8080/update-medicine`,
        { _id: id, medicines, about, status: "checked" },
        {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        }
      );

      if (response.status === 200) {
        toast.success("Generate report successfully");
        navigate("/");
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error(error);
    }

    // Handle form submission, e.g., send the data to the server
    // You can access all the form fields' values in this function
  };

  return (
    <>
      <Grid container spacing={2} maxWidth="md" sx={{ margin: "auto", p: 4 }}>
        <Grid size={{ xs: 12, md: 5 }} sx={{ pt: 4 }}>
          <Typography variant="h3">Patient Information </Typography>
          <table>
            <tr>
              <td>
                <Typography variant="h4">Name: </Typography>
              </td>
              <td>
                <Typography variant="h4">{data?.user?.username}</Typography>
              </td>
            </tr>

            <tr>
              <td>
                <Typography variant="h6">Email: </Typography>
              </td>
              <td>
                <Typography variant="h6"> {data?.user?.email}</Typography>
              </td>
            </tr>
            <tr>
              <td>
                <Typography variant="h6">Phone: </Typography>
              </td>
              <td>
                <Typography variant="h6">{data?.user?.phone}</Typography>
              </td>
            </tr>

            <tr>
              <td>
                <Typography variant="h6">Disease:</Typography>
              </td>
              <td>
                <Typography variant="h6">{data?.disease}</Typography>
              </td>
            </tr>

            <tr>
              <td>
                <Typography variant="h6">Appointment Date:</Typography>
              </td>
              <td>
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  {isEditingDate ? (
                    <DatePicker
                      open
                      value={moment(data?.date).format("DD/MM/YYYY")}
                      onChange={(newDate) => setSelectedDate(newDate)}
                      // renderInput={(params) => <TextField {...params} fullWidth />}
                      minDate={new Date()}
                      // You can customize the DatePicker appearance and behavior as needed
                    />
                  ) : (
                    <Typography variant="h6">
                      {moment(data?.date).format("DD/MM/YYYY")}
                    </Typography>
                  )}
                  <Avatar sx={{ bgcolor: green[500] }} onClick={handlesave}>
                    {isEditingDate ? <Check /> : <Edit />}
                  </Avatar>
                </Box>
              </td>
            </tr>

            <tr>
              <td>
                <Typography variant="h6">Age:</Typography>
              </td>
              <td>
                <Typography variant="h6">{data?.user?.age}</Typography>
              </td>
            </tr>

            <tr>
              <td>
                <Typography variant="h6">Patient Address:</Typography>
              </td>
              <td>
                <Typography variant="h6">{data?.user?.location}</Typography>
              </td>
            </tr>
          </table>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                  <Typography
                    variant="h4"
                    sx={{
                      textAlign: "center",
                    }}>
                    Report Generator
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="h6">Patient Name</Typography>
                      <TextField
                        fullWidth
                        variant="outlined"
                        value={data?.user?.username}
                        onChange={(e) => setPatientName(e.target.value)}
                        disabled
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="h6">Doctor Name</Typography>
                      <TextField
                        fullWidth
                        variant="outlined"
                        value={data?.doctor?.name}
                        onChange={(e) => setDoctorName(e.target.value)}
                        disabled
                      />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Typography variant="h6">Medicine Information</Typography>
                      {medicines.map((value, idx) => (
                        <TextField
                          key={idx}
                          fullWidth
                          label="Paracetamol"
                          variant="outlined"
                          value={value}
                          onChange={(e) =>
                            handleAddMedicineChange(idx, e.target.value)
                          }
                        />
                      ))}
                      <Button
                        variant="contained"
                        color="success"
                        onClick={handleAddDisease}>
                        Add Medicine
                      </Button>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Typography variant="h6">Disease Information</Typography>
                      <TextField
                        fullWidth
                        label="Disease"
                        variant="outlined"
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                      />

                      {/* {diseaseArray.map((about, index) => (
              <div key={index}>{about}</div>
            ))} */}
                    </Grid>
                  </Grid>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth>
                    Generate Report
                  </Button>
                </Stack>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}

export default Report;
