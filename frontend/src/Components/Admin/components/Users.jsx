import { DataGrid } from "@mui/x-data-grid";
import { Box, Typography } from "@mui/material";
import axios from "axios";
import moment from "moment";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Users() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8080/users", {
        headers: {
          "Content-Type": "application/json",
          authorization: localStorage.getItem("jwt"),
        },
      });

      setAppointments(response.data.users);
    } catch (error) {
      console.log(error);
    }
  };

  const handleInvoiceChange = (row, value) => {
    const updatedAppointments = appointments.map((appointment) => {
      if (appointment._id === row._id) {
        return {
          ...appointment,
          invoice: value,
        };
      }
      return appointment;
    });
    setAppointments(updatedAppointments);
  };

  const handleSave = async (appointment) => {
    try {
      // Save the appointment details
      const response = await axios.patch(
        "http://localhost:8080/appointments",
        {
          _id: appointment._id,
          status: "checked",
          invoice: appointment.invoice,
        },
        {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        }
      );
      console.log(response);

      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDateChange = async (params, newDate) => {
    try {
      const tokens = localStorage.getItem("jwt");
      const response = await axios.post(
        "http://localhost:8080/date",
        {
          _id: params._id,
          date: newDate,
        },
        {
          headers: {
            authorization: tokens,
          },
        }
      );
      if (response.status === 200) {
        console.log("Date updated successfully");
        // Update the date in the local state
        const updatedAppointments = appointments.map((appointment) => {
          if (appointment._id === params._id) {
            return {
              ...appointment,
              date: newDate,
            };
          }
          return appointment;
        });
        setAppointments(updatedAppointments);
      } else {
        console.log("Failed to update date");
      }
    } catch (error) {
      console.error("Error updating date:", error);
    }
  };

  const columns = [
    // { field: "_id", headerName: "ID", width: 200 },
    {
      field: "user",
      headerName: "User Name",
      width: 200,
      renderCell: (params) => {
        const userName = params.row.username;
        return userName;
      },
    },
    { field: "email", headerName: "Email", width: 200 },
    { field: "phone", headerName: "phone", width: 200 },
    { field: "location", headerName: "Location", width: 200 },
    {
      field: "date",
      headerName: "Register Date",
      width: 200,
      renderCell: (params) => moment(params.row.date).format("YYYY-MM-DD"),
    },
  ];

  return (
    <Box sx={{ height: "400px", width: "100%", px: 2 }}>
      <Typography variant="h4" sx={{ textAlign: "center", pb: 2 }}>
        Users Lists
      </Typography>
      <DataGrid
        rows={appointments}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[10, 25, 50]}
        getRowId={(row) => row._id}
      />
    </Box>
  );
}
