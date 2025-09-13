import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Avatar,
  Grid,
  Chip,
  Box,
  Divider,
  List,
  ListItem,
} from "@mui/material";
import axios from "axios";

const DoctorProfile = () => {
  const [doctor, setDoctor] = useState({});

  const fetchDoctor = async () => {
    try {
      const response = await axios.get("http://localhost:8080/doctor-single", {
        headers: {
          authorization: localStorage.getItem("jwt"),
        },
      });

      if (response) {
        setDoctor(response.data.data);
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchDoctor();
  }, []);

  const avatarStyle = {
    width: "200px",
    height: "200px",
  };

  const containerStyle = {
    paddingTop: "20px",
    paddingBottom: "20px",
  };

  const chipStyle = {
    marginRight: "8px",
    fontSize: "16px",
  };

  return (
    <Grid
      container
      maxWidth="md"
      spacing={4}
      sx={{
        margin: "auto",
        p: 4,
      }}>
      <Grid
        size={{ xs: 12, md: 5 }}
        sx={{ display: "flex", justifyContent: "center" }}>
        <Avatar src={doctor?.image} alt={doctor?.name} style={avatarStyle} />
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
              <Typography variant="h6">Consulting Fee:</Typography>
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
          {doctor?.expertise?.map((item) => (
            <ListItem key={item}>{item}</ListItem>
          ))}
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
            return <ListItem key={item._id}>{item}</ListItem>;
          })}
        </List>
      </Grid>
    </Grid>
  );
};

export default DoctorProfile;
