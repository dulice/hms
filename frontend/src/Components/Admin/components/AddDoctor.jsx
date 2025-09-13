import React, { useState } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  Stack,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Chip,
  MenuItem,
} from "@mui/material";

import { createTheme } from "@mui/material/styles";
import toast from "react-hot-toast";
import { tokens } from "../theme";

const options = [
  { label: "10AM-12PM", value: "10PM-12PM" },
  { label: "12.30PM-2.30PM", value: "12.30PM-2.30PM" },
  { label: "3PM-5PM", value: "3PM-5PM" },
];

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const theme = createTheme(); // Create a theme
const colors = tokens(theme.palette.mode);

const AddDoctorForm = ({ fetchdata }) => {
  const [name, setName] = useState("");
  const [expertise, setExpertise] = useState([""]);
  const [image, setImage] = useState("");

  const [selectdate, setSelectDate] = useState([]);
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [desc, setDesc] = useState("");
  const [ammount, seAmmount] = useState("");

  const handleChangeDate = (event) => {
    const {
      target: { value },
    } = event;
    setSelectDate(typeof value === "string" ? value.split(",") : value);
  };

  const handleExpertiseChange = (index, value) => {
    const updatedExpertise = [...expertise];
    updatedExpertise[index] = value;
    setExpertise(updatedExpertise);
  };

  const handleAddExpertise = () => {
    setExpertise([...expertise, ""]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const doctorData = {
        name,
        expertise,
        image,
        date: selectdate,
        contact,
        email,
        password,
        desc,
        ammount,
      };
      console.log(doctorData);
      const response = await axios.post(
        "http://localhost:8080/doctor",
        doctorData,
        {
          headers: {
            authorization: localStorage.getItem("jwt"),
          },
        }
      );
      if (response) {
        setName("");
        setExpertise([""]);
        setImage("");
        setSelectDate([]);
        setContact("");
        setEmail("");
        setPassword("");
        setDesc("");
        seAmmount("");
        toast.success("Doctor Added Successfully");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Box sx={{ maxWidth: 500, margin: "0 auto 2rem", px: 2 }}>
      <Card>
        <CardContent>
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
            }}
            gutterBottom>
            Add Doctor
          </Typography>
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                fullWidth
              />
              <TextField
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
              />

              <TextField
                label="Phone Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
                fullWidth
              />

              <TextField
                label="UserId"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
              />

              <FormControl>
                <InputLabel id="demo-multiple-chip-label">
                  Choose Date
                </InputLabel>
                <Select
                  labelId="demo-multiple-chip-label"
                  id="demo-multiple-chip"
                  multiple
                  value={selectdate}
                  onChange={handleChangeDate}
                  input={
                    <OutlinedInput id="select-multiple-chip" label="Chip" />
                  }
                  renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}>
                  {options.map((name) => (
                    <MenuItem key={name} value={name.value}>
                      {name.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="Total Amount"
                value={ammount}
                onChange={(e) => seAmmount(e.target.value)}
                required
                fullWidth
              />

              <TextField
                label="Description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                required
                fullWidth
              />

              <Typography variant="subtitle1" gutterBottom>
                Expertise:
              </Typography>
              {expertise.map((value, index) => (
                <TextField
                  key={index}
                  label="Expertise"
                  value={value}
                  onChange={(e) => handleExpertiseChange(index, e.target.value)}
                  required
                  fullWidth
                  className="mb-4"
                />
              ))}
              <Box>
                <Button variant="contained" onClick={handleAddExpertise}>
                  Add More
                </Button>
              </Box>

              <TextField
                label="Image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
                fullWidth
              />

              <Button type="submit" variant="contained" color="primary">
                Submit
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddDoctorForm;
