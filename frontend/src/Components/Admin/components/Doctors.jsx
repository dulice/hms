import * as React from "react";
import Box from "@mui/material/Box";
import { DataGrid, GridOverlay } from "@mui/x-data-grid";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Button, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";
import { blue } from "@mui/material/colors";

const columns = [
  { field: "id", headerName: "Sr No.", width: 80 },
  { field: "name", headerName: "Name", width: 200 },
  { field: "email", headerName: "Email", width: 200 },
  { field: "contact", headerName: "Contact Number", width: 200 },

  {
    field: "expertise",
    headerName: "Expertise",
    width: 300,
    renderCell: (params) => {
      const expertise = params.value || [];
      return expertise.join(", ");
    },
  },
  {
    field: "date",
    headerName: "Available Date",
    width: 250,
    renderCell: (params) => {
      const date = params.value || [];
      return date.join(", ");
    },
  },

  {
    field: "actions",
    headerName: "Actions",
    width: 200,
    renderCell: (params) => {
      const handleDelete = async () => {
        const token = localStorage.getItem("jwt");

        try {
          await axios.delete(`http://localhost:8080/doctor/${params.row._id}`, {
            headers: {
              "Content-Type": "application/json",
              authorization: token,
            },
          });
          window.location.reload(true);
        } catch (error) {
          console.log(error.message);
        }
      };

      return (
        <Button variant="contained" color="error" onClick={handleDelete}>
          Delete
        </Button>
      );
    },
  },

  // {
  //   field: "seeMore",
  //   headerName: "More Info",
  //   width: 70,
  //   renderCell: (params) => {
  //     const handleDetails = async () => {
  //     //  navigate(`/doctordetails/${params.row._id}`)

  //     console.log(params.row._id)

  //     };

  //     return <button onClick={handleDetails}>See More</button>;
  //   },
  // },
];

export default function DataGridDemo() {
  const [data, setData] = React.useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8080/public/doctor", {
        headers: {
          "Content-Type": "application/json",
          authorization: localStorage.getItem("jwt"),
        },
      });
      console.log(response.data.doctors);
      const rowsWithId = response.data.doctors.map((row, index) => ({
        id: index + 1,
        ...row,
      }));
      setData(rowsWithId);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const CustomNoRowsOverlay = () => {
    return (
      <GridOverlay>
        <div>loading....</div>
      </GridOverlay>
    );
  };
  return (
    <>
      <Box sx={{ height: "400px", maxWidth: "100%", px: 2 }}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "center",
            alignItems: "center",
            mb: 2,
          }}>
          <Typography variant="h4">Doctor List</Typography>
          <Avatar
            sx={{ bgcolor: blue[600], cursor: "pointer" }}
            onClick={() => navigate("/AddDoctor")}>
            <Add />
          </Avatar>
        </Box>
        <DataGrid
          rows={data}
          columns={columns}
          components={{
            NoRowsOverlay: CustomNoRowsOverlay,
          }}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          pageSizeOptions={[5, 10, 15]}
          disableRowSelectionOnClick
        />
      </Box>
    </>
  );
}
